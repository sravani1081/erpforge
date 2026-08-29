import test from "node:test";
import assert from "node:assert/strict";

import { DEMO_CHART_OF_ACCOUNTS, DEMO_JOURNAL_ENTRIES, DEMO_STOCK_ITEMS } from "../lib/storage/demoData.js";

test("General Ledger double-entry vouchers are 100% balanced", () => {
  for (const entry of DEMO_JOURNAL_ENTRIES) {
    const totalDebit = entry.lines.reduce((acc, curr) => acc + curr.debit, 0);
    const totalCredit = entry.lines.reduce((acc, curr) => acc + curr.credit, 0);
    assert.equal(totalDebit, totalCredit, `Journal Entry ${entry.entryNumber} debits must equal credits`);
  }
});

test("Inventory Stock Valuation matches quantity times unit cost", () => {
  for (const item of DEMO_STOCK_ITEMS) {
    const expectedValuation = item.quantityOnHand * item.unitCost;
    assert.equal(item.totalValuation, expectedValuation, `Valuation for ${item.sku} must match qty * cost`);
  }
});

test("Chart of Accounts assets contain positive balances", () => {
  const assetAccounts = DEMO_CHART_OF_ACCOUNTS.filter(a => a.type === "Asset");
  assert.ok(assetAccounts.length >= 4, "Should have at least 4 Asset accounts");
  for (const account of assetAccounts) {
    assert.ok(account.balance >= 0, `Account ${account.code} balance should be non-negative`);
  }
});
