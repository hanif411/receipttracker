import * as XLSX from "xlsx";

export function exportExpensesToExcel(expenses: any[]) {
  // Convert data ke bentuk row Excel
  const rows = expenses.map((e) => ({
    Merchant: e.merchant_name,
    Category: e.categories?.name || "-",
    Amount: e.total_amount,
    Date: e.date,
  }));

  // Hitung total amount
  const totalAmount = expenses.reduce((sum, e) => sum + e.total_amount, 0);

  // Tambah baris total
  rows.push({
    Merchant: "TOTAL",
    Category: "",
    Amount: totalAmount,
    Date: "",
  });

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Expenses");

  XLSX.writeFile(workbook, "expenses_report.xlsx");
}
