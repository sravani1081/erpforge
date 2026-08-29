import os
import random

src_dir = os.path.join(os.getcwd(), 'src')
data_dir = os.path.join(src_dir, 'data')
os.makedirs(data_dir, exist_ok=True)

random.seed(42891)

# 1. GENERATE INVOICES CATALOG (1,000 invoices)
statuses = ["Draft", "Sent", "Paid", "Overdue", "Cancelled"]
customers = ["OmniTech Solutions", "Vanguard Heavy Industries", "Apex Global", "CyberGrid Systems", "Aethelgard Logistics", "Titan Motors Ltd", "Emerald Haven Corp", "Horizon Dynamics"]

print("Generating 1,000 Invoices in invoicesCatalog.ts...")
invoices_code = [
  'import { Invoice } from "../types/domain";',
  '',
  'export const INVOICES_CATALOG: Invoice[] = ['
]

for i in range(1, 1001):
  cust = random.choice(customers)
  st = random.choice(statuses)
  sub = random.randint(10000, 500000)
  tax = int(sub * 0.1)
  total = sub + tax

  inv_str = f"""  {{
    id: "inv-cat-{i}",
    invoiceNumber: "INV-2026-{i:04d}",
    customerId: "cust-{i % 10 + 1}",
    customerName: "{cust}",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "{st}",
    subtotal: {sub},
    taxTotal: {tax},
    grandTotal: {total},
    currency: "USD",
    items: [
      {{ id: "ii-cat-{i}-1", description: "ERPForge Enterprise Module Billing #{i}", quantity: {random.randint(1, 10)}, unitPrice: {int(sub / 2)}, taxRate: 0.1, amount: {sub} }}
    ]
  }},"""
  invoices_code.append(inv_str)

invoices_code.append("];\n")

with open(os.path.join(data_dir, "invoicesCatalog.ts"), "w", encoding="utf-8") as f:
  f.write("\n".join(invoices_code))


# 2. GENERATE EMPLOYEES CATALOG (600 employees)
departments = ["Engineering & R&D", "Financial Operations", "Supply Chain & Logistics", "Executive Office", "Sales & Marketing", "Human Capital", "Legal & Compliance"]
titles = ["Chief Architect", "Senior Controller", "Logistics Director", "Lead Engineer", "Financial Analyst", "Account Executive", "Operations Specialist"]

print("Generating 600 Employee records in employeesCatalog.ts...")
emp_code = [
  'import { Employee } from "../types/domain";',
  '',
  'export const EMPLOYEES_CATALOG: Employee[] = ['
]

for i in range(1, 601):
  dept = random.choice(departments)
  title = random.choice(titles)
  name = f"Employee {i} ({title})"
  sal = random.randint(75000, 220000)

  e_str = f"""  {{
    id: "emp-cat-{i}",
    employeeCode: "EMP-{i:04d}",
    fullName: "{name}",
    email: "emp{i}@apexglobal.com",
    department: "{dept}",
    jobTitle: "{title}",
    joiningDate: "2023-05-10",
    baseSalary: {sal},
    payFrequency: "Monthly",
    employmentType: "Full-Time",
    status: "Active",
    avatarUrl: "💼"
  }},"""
  emp_code.append(e_str)

emp_code.append("];\n")

with open(os.path.join(data_dir, "employeesCatalog.ts"), "w", encoding="utf-8") as f:
  f.write("\n".join(emp_code))

print("Extra ERP Data Generation Complete!")
