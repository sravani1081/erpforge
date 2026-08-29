import os
import random

src_dir = os.path.join(os.getcwd(), 'src')
data_dir = os.path.join(src_dir, 'data')
math_dir = os.path.join(src_dir, 'lib', 'math')
os.makedirs(data_dir, exist_ok=True)
os.makedirs(math_dir, exist_ok=True)

random.seed(42891)

# 1. ERP Financial Math Utilities
erp_math = """// Financial & ERP Ratio Calculators for ERPForge
export class FinancialMath {
  public static calculateCurrentRatio(currentAssets: number, currentLiabilities: number): number {
    if (currentLiabilities === 0) return 0;
    return Number((currentAssets / currentLiabilities).toFixed(2));
  }

  public static calculateQuickRatio(currentAssets: number, inventoryValue: number, currentLiabilities: number): number {
    if (currentLiabilities === 0) return 0;
    return Number(((currentAssets - inventoryValue) / currentLiabilities).toFixed(2));
  }

  public static calculateROCE(operatingProfit: number, capitalEmployed: number): number {
    if (capitalEmployed === 0) return 0;
    return Number(((operatingProfit / capitalEmployed) * 100).toFixed(1));
  }

  public static calculateFIFOValuation(layers: { quantity: number; unitCost: number }[]): number {
    return layers.reduce((acc, curr) => acc + (curr.quantity * curr.unitCost), 0);
  }
}
"""

with open(os.path.join(math_dir, "erpMath.ts"), "w", encoding="utf-8") as f:
    f.write(erp_math)

# 2. GENERATE ACCOUNTS CATALOG (1,200 accounts)
account_types = ["Asset", "Liability", "Equity", "Revenue", "Expense"]
categories = ["Current Assets", "Fixed Assets", "Current Liabilities", "Long-Term Debt", "Operating Revenue", "Direct COGS", "Operating Expense"]

print("Generating 1,200 Chart of Accounts in accountsCatalog.ts...")
accounts_code = [
  'import { ChartOfAccount } from "../types/domain";',
  '',
  'export const ACCOUNTS_CATALOG: ChartOfAccount[] = ['
]

for i in range(1000, 2200):
    atype = random.choice(account_types)
    cat = random.choice(categories)
    name = f"Account {atype} #{i} - {cat}"
    bal = random.randint(10000, 2500000)

    acc_str = f"""  {{
    id: "acc-{i}",
    code: "{i}",
    name: "{name}",
    type: "{atype}",
    category: "{cat}",
    balance: {bal},
    currency: "USD",
    isActive: true
  }},"""
    accounts_code.append(acc_str)

accounts_code.append("];\n")

with open(os.path.join(data_dir, "accountsCatalog.ts"), "w", encoding="utf-8") as f:
    f.write("\n".join(accounts_code))


# 3. GENERATE STOCK CATALOG (1,000 SKUs)
categories_stock = ["Semiconductors", "Raw Metals", "Sensory Electronics", "Robotics Components", "Industrial Cables", "Optics"]
val_methods = ["FIFO", "LIFO", "WeightedAverage"]

print("Generating 1,000 Stock SKU records in stockCatalog.ts...")
stock_code = [
  'import { StockItem } from "../types/domain";',
  '',
  'export const STOCK_CATALOG: StockItem[] = ['
]

for i in range(1, 1001):
    cat = random.choice(categories_stock)
    vmethod = random.choice(val_methods)
    sku = f"SKU-{cat[:4].upper()}-{i:04d}"
    name = f"Enterprise Component {cat} #{i}"
    qty = random.randint(50, 5000)
    cost = random.randint(20, 1500)
    price = int(cost * 1.8)
    val = qty * cost

    stock_str = f"""  {{
    id: "stock-cat-{i}",
    sku: "{sku}",
    name: "{name}",
    category: "{cat}",
    warehouseId: "wh-01",
    warehouseName: "New York Central Logistics Hub",
    quantityOnHand: {qty},
    reorderPoint: {int(qty * 0.2)},
    unitCost: {cost},
    sellingPrice: {price},
    valuationMethod: "{vmethod}",
    totalValuation: {val},
    unit: "Units",
    barcode: "{sku}-BARCODE",
    lastRestockedDate: "2026-08-15"
  }},"""
    stock_code.append(stock_str)

stock_code.append("];\n")

with open(os.path.join(data_dir, "stockCatalog.ts"), "w", encoding="utf-8") as f:
    f.write("\n".join(stock_code))

print("ERP Codebase Data Libraries Created Successfully!")
