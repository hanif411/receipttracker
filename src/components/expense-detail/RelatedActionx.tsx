import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import ConfirmDialog from "../common/ConfirmDialog";
import { useExpenseActions } from "@/src/features/expenses/useExpenseActions";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface RelatedActionProps {
  expenseId: string;
}

function RelatedActionx({ expenseId }: RelatedActionProps) {
  const { handleDelete } = useExpenseActions();
  const router = useRouter();

  return (
    <div>
      <Card className="border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 mb-6 text-lg">
            Quick Actions
          </h3>
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start gap-3 text-sm h-11 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                <span className="text-blue-600 text-lg">📝</span>
              </div>
              <span className="font-medium">Edit Details</span>
            </Button>

            <ConfirmDialog
              title="Delete Expense?"
              description="Are you sure you want to delete this expense? This action cannot be undone."
              onConfirm={() =>
                handleDelete(Number(expenseId), () => {
                  toast.info("succes delete");
                  router.push("/expenses");
                })
              }
              trigger={
                <Button
                  variant="outline"
                  className="w-full justify-start gap-3 text-sm h-11 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all transition-all">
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
    </div>
  );
}

export default RelatedActionx;
