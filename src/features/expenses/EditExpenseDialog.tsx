"use client";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { createClient } from "@/src/lib/supabase/client";
import { toast } from "sonner";
import { useEffect, useState } from "react";

type EditExpenseDialogProps = {
  trigger: React.ReactNode;
  expense: any;
  onUpdated: () => void;
};

export default function EditExpenseDialog({
  trigger,
  expense,
  onUpdated,
}: EditExpenseDialogProps) {
  const supabase = createClient();

  const [merchantName, setMerchantName] = useState(expense.merchant_name);
  const [categoryId, setCategoryId] = useState(expense.category_id);
  const [amount, setAmount] = useState(expense.total_amount);
  const [date, setDate] = useState(expense.date);

  const [categories, setCategories] = useState<any[]>([]);

  // fetch categories for dropdown
  const fetchCategories = async () => {
    const { data } = await supabase.from("categories").select("id, name");
    setCategories(data || []);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const updateExpense = async () => {
    const { error } = await supabase
      .from("expenses")
      .update({
        merchant_name: merchantName,
        category_id: categoryId,
        total_amount: Number(amount),
        date,
      })
      .eq("id", expense.id);

    if (error) {
      toast.error("Failed to update expense");
      return;
    }

    toast.success("Expense updated successfully!");
    onUpdated();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Expense</DialogTitle>
          <DialogDescription>
            Update expense information and click save.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          {/* Merchant Name */}
          <div>
            <Label>Merchant Name</Label>
            <Input
              value={merchantName}
              onChange={(e) => setMerchantName(e.target.value)}
            />
          </div>

          {/* Category */}
          <div>
            <Label>Category</Label>
            <select
              className="border border-gray-300 rounded-md p-2 w-full"
              value={categoryId}
              onChange={(e) => setCategoryId(Number(e.target.value))}>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Amount */}
          <div>
            <Label>Amount</Label>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          {/* Date */}
          <div>
            <Label>Date</Label>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button onClick={updateExpense} className="bg-blue-600 text-white">
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}