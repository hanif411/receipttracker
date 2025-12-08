import { useState } from "react";
import { deleteExpense, updateExpense } from "./expenseService";
import { toast } from "sonner";

export function useExpenseActions() {
  const [loading, setLoading] = useState(false);

  const handleDelete = async (id: string, onSuccess?: () => void) => {
    setLoading(true);
    const { error } = await deleteExpense(id);
    setLoading(false);

    if (error) {
      console.error(error);
      toast.warning("Failed to delete expense.");
      return;
    }

    onSuccess?.();
  };

  const handleUpdate = async (
    id: number,
    payload: any,
    onSuccess?: () => void
  ) => {
    setLoading(true);
    const { data, error } = await updateExpense(id, payload);
    setLoading(false);

    if (error) {
      console.error(error);
      alert("Failed to update expense.");
      return null;
    }

    onSuccess?.();
    return data;
  };

  return { loading, handleDelete, handleUpdate };
}
