import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import ConfirmDialog from "../common/ConfirmDialog";
import { useExpenseActions } from "@/src/features/expenses/useExpenseActions";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import EditExpenseDialog from "@/src/features/expenses/EditExpenseDialog";
import { useEffect, useState } from "react";
import { ExpenseRecord } from "@/src/types/receipt-types";
import { createClient } from "@/src/lib/supabase/client";

interface RelatedActionProps {
  expenseId: string;
}

function RelatedActionx({ expenseId }: RelatedActionProps) {
  const { handleDelete } = useExpenseActions();
  const router = useRouter();
  const supabase = createClient();

  const [expense, setExpense] = useState<ExpenseRecord | null>(null);
  const [loading, setLoading] = useState(true);

  const getExpense = async () => {
    const { data, error } = await supabase
      .from("expenses")
      .select("*, categories(name, color), expense_items(*)")
      .eq("id", expenseId)
      .single();

    if (error) {
      toast.error("Failed to load expense");
      return;
    }

    setExpense(data);
    setLoading(false);
  };

  useEffect(() => {
    getExpense();
  }, [expenseId]);

  return (
    <Card className="border-gray-200 shadow-sm">
      <CardContent className="p-6">
        <h3 className="font-semibold text-gray-900 mb-6 text-lg">
          Quick Actions
        </h3>

        <div className="space-y-3">
          {/* ⛔ Jangan render dialog kalau datanya belum ada */}
          {expense && (
            <EditExpenseDialog
              expense={expense}
              onUpdated={getExpense}
              trigger={
                <Button
                  variant="outline"
                  className="w-full justify-start gap-3 text-sm h-11 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                    <span className="text-blue-600 text-lg">📝</span>
                  </div>
                  <span className="font-medium">Edit Details</span>
                </Button>
              }
            />
          )}

          <ConfirmDialog
            title="Delete Expense?"
            description="Are you sure you want to delete this expense? This action cannot be undone."
            onConfirm={() =>
              handleDelete(expenseId, () => {
                toast.info("success delete");
                router.push("/expenses");
              })
            }
            trigger={
              <Button
                variant="outline"
                className="w-full justify-start gap-3 text-sm h-11 hover:bg-red-50 hover:text-red-600 hover:border-red-200">
                <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                  <span className="text-red-600 text-lg">🗑️</span>
                </div>
                <span className="font-medium">Delete Expense</span>
              </Button>
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}

export default RelatedActionx;
