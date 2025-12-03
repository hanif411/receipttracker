import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const generatePDF = (
  expenses: any[],
  category: string,
  period: string,
  sortBy: string
) => {
  const doc = new jsPDF();

  // TITLE
  doc.setFontSize(16);
  doc.text("Expense Report", 14, 15);

  // FILTER INFO
  doc.setFontSize(11);
  doc.text(`Category: ${category}`, 14, 25);
  doc.text(`Period: ${period}`, 14, 32);
  doc.text(`Sort By: ${sortBy}`, 14, 39);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 46);

  // TABLE DATA
  const tableData = expenses.map((e) => [
    e.date?.split("T")[0],
    e.merchant_name,
    e.categories?.name,
    e.total_amount?.toLocaleString(),
    e.notes || "-",
  ]);

  autoTable(doc, {
    startY: 55,
    head: [["Date", "Merchant", "Category", "Amount", "Notes"]],
    body: tableData,
  });

  doc.save("expenses-report.pdf");
};
