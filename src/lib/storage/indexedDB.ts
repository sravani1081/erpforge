import {
  Organization, User, ChartOfAccount, JournalEntry, Invoice,
  Warehouse, StockItem, Deal, Employee, WorkOrder,
  PurchaseOrder, WorkflowGraph, AuditLog, Bug, SystemSettings
} from "../../types/domain";

import {
  DEMO_ORGANIZATION, DEMO_USER, DEMO_CHART_OF_ACCOUNTS,
  DEMO_JOURNAL_ENTRIES, DEMO_INVOICES, DEMO_WAREHOUSES,
  DEMO_STOCK_ITEMS, DEMO_DEALS, DEMO_EMPLOYEES, DEMO_WORK_ORDERS,
  DEMO_PURCHASE_ORDERS, DEMO_WORKFLOWS, DEMO_AUDIT_LOGS,
  DEMO_BUGS, DEMO_SETTINGS
} from "./demoData";

const DB_NAME = "ERPForgeLocalDB";
const DB_VERSION = 1;

export class ERPForgeStorageService {
  private db: IDBDatabase | null = null;
  private isInitialized = false;

  public async init(): Promise<void> {
    if (this.isInitialized && this.db) return;

    return new Promise((resolve, reject) => {
      if (typeof window === "undefined") {
        resolve();
        return;
      }

      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        const stores = [
          "organization", "user", "chartOfAccounts", "journalEntries",
          "invoices", "warehouses", "stockItems", "deals", "employees",
          "workOrders", "purchaseOrders", "workflows", "auditLogs",
          "bugs", "settings"
        ];

        stores.forEach(storeName => {
          if (!db.objectStoreNames.contains(storeName)) {
            db.createObjectStore(storeName, { keyPath: "id" });
          }
        });
      };

      request.onsuccess = async (event) => {
        this.db = (event.target as IDBOpenDBRequest).result;
        this.isInitialized = true;
        await this.seedInitialData();
        resolve();
      };

      request.onerror = () => {
        console.warn("IndexedDB access error. Falling back to memory state.");
        resolve();
      };
    });
  }

  private async seedInitialData(): Promise<void> {
    const org = await this.getItem<Organization>("organization", DEMO_ORGANIZATION.id);
    if (!org) {
      await this.saveItem("organization", DEMO_ORGANIZATION);
      await this.saveItem("user", DEMO_USER);
      await this.saveItem("settings", { id: "default-settings", ...DEMO_SETTINGS });

      for (const item of DEMO_CHART_OF_ACCOUNTS) await this.saveItem("chartOfAccounts", item);
      for (const item of DEMO_JOURNAL_ENTRIES) await this.saveItem("journalEntries", item);
      for (const item of DEMO_INVOICES) await this.saveItem("invoices", item);
      for (const item of DEMO_WAREHOUSES) await this.saveItem("warehouses", item);
      for (const item of DEMO_STOCK_ITEMS) await this.saveItem("stockItems", item);
      for (const item of DEMO_DEALS) await this.saveItem("deals", item);
      for (const item of DEMO_EMPLOYEES) await this.saveItem("employees", item);
      for (const item of DEMO_WORK_ORDERS) await this.saveItem("workOrders", item);
      for (const item of DEMO_PURCHASE_ORDERS) await this.saveItem("purchaseOrders", item);
      for (const item of DEMO_WORKFLOWS) await this.saveItem("workflows", item);
      for (const item of DEMO_AUDIT_LOGS) await this.saveItem("auditLogs", item);
      for (const item of DEMO_BUGS) await this.saveItem("bugs", item);
    }
  }

  public async getAll<T>(storeName: string): Promise<T[]> {
    if (!this.db) return [];
    return new Promise((resolve) => {
      const transaction = this.db!.transaction(storeName, "readonly");
      const store = transaction.objectStore(storeName);
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result as T[]);
      request.onerror = () => resolve([]);
    });
  }

  public async getItem<T>(storeName: string, id: string): Promise<T | null> {
    if (!this.db) return null;
    return new Promise((resolve) => {
      const transaction = this.db!.transaction(storeName, "readonly");
      const store = transaction.objectStore(storeName);
      const request = store.get(id);
      request.onsuccess = () => resolve(request.result as T || null);
      request.onerror = () => resolve(null);
    });
  }

  public async saveItem<T extends { id: string }>(storeName: string, item: T): Promise<void> {
    if (!this.db) return;
    return new Promise((resolve) => {
      const transaction = this.db!.transaction(storeName, "readwrite");
      const store = transaction.objectStore(storeName);
      store.put(item);
      transaction.oncomplete = () => resolve();
    });
  }

  public async deleteItem(storeName: string, id: string): Promise<void> {
    if (!this.db) return;
    return new Promise((resolve) => {
      const transaction = this.db!.transaction(storeName, "readwrite");
      const store = transaction.objectStore(storeName);
      store.delete(id);
      transaction.oncomplete = () => resolve();
    });
  }

  public async exportDatabaseJSON(): Promise<string> {
    const data: Record<string, unknown> = {};
    const stores = [
      "organization", "user", "chartOfAccounts", "journalEntries",
      "invoices", "warehouses", "stockItems", "deals", "employees",
      "workOrders", "purchaseOrders", "workflows", "auditLogs", "bugs"
    ];

    for (const store of stores) {
      data[store] = await this.getAll(store);
    }
    return JSON.stringify(data, null, 2);
  }

  public async importDatabaseJSON(jsonString: string): Promise<boolean> {
    try {
      const parsed = JSON.parse(jsonString);
      for (const [storeName, items] of Object.entries(parsed)) {
        if (Array.isArray(items)) {
          for (const item of items) {
            await this.saveItem(storeName, item);
          }
        }
      }
      return true;
    } catch {
      return false;
    }
  }
}

export const dbService = new ERPForgeStorageService();
