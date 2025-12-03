"use client";
import ExpenseDetailHeader from "@/src/components/expense-detail/ExpenseDetailHeader";
import ExpenseInfo from "@/src/components/expense-detail/ExpenseInfo";
import ReceiptViewer from "@/src/components/expense-detail/ReceiptViewer";
import { Card, CardContent } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { ArrowLeft, Share2, Printer, Download } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import ExpenseInfoUser from "@/src/components/expense-detail/ExpenseInfoUser";
import RelatedActionx from "@/src/components/expense-detail/RelatedActionx";

export default function ExpenseDetailPage() {
  const { id } = useParams();
  if (!id) {
    throw new Error("tidak ada id");
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <ExpenseDetailHeader />

      <main className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Link href="/expenses">
              <Button
                variant="outline"
                size="sm"
                className="gap-2 border-gray-300">
                <ArrowLeft className="h-4 w-4" />
                Back to Expenses
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="gap-2 border-gray-300">
              <Share2 className="h-4 w-4" />
              Share
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 border-gray-300">
              <Printer className="h-4 w-4" />
              Print
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 border-gray-300">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content - 2/3 width */}
          <div className="lg:col-span-2 space-y-6">
            {/* Receipt/Info Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ReceiptViewer hasReceipt={true} expenseId={id as string} />

              <ExpenseInfo expenseId={id as string} />
            </div>
          </div>

          {/* Sidebar - 1/3 width */}
          <div className="space-y-6">
            {/* Expense Metadata */}
            <ExpenseInfoUser />
            {/* Related Actions */}
            <RelatedActionx expenseId={id as string} />
          </div>
        </div>
      </main>
    </div>
  );
}
