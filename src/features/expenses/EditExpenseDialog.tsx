// components/expenses/EditExpenseDialog.tsx - FIXED LAYOUT
"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { createClient } from "@/src/lib/supabase/client";
import { toast } from "sonner";
import { Store, Calendar, Tag, Plus, Trash2 } from "lucide-react";
import { formatRupiah } from "@/src/utils/formatRupiah";
import { Spinner } from "@/src/components/ui/spinner";

type EditExpenseDialogProps = {
  trigger: React.ReactNode;
  expense: any;
  onUpdated: () => void;
};

type ExpenseItem = {
  id?: number;
  name: string;
  quantity: number;
  price: number;
};

export default function EditExpenseDialog({
  trigger,
  expense,
  onUpdated,
}: EditExpenseDialogProps) {
  const supabase = createClient();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingItems, setIsLoadingItems] = useState(false);

  const [formData, setFormData] = useState({
    merchant_name: expense.merchant_name || "",
    date: expense.date || "",
    category_id: expense.category_id || "",
    notes: expense.notes || "",
    items: [] as ExpenseItem[],
  });

  const [categories, setCategories] = useState<any[]>([]);

  // Fetch categories
  const fetchCategories = async () => {
    const { data } = await supabase.from("categories").select("id, name");
    setCategories(data || []);
  };

  // Fetch expense items
  const fetchExpenseItems = async () => {
    if (!expense?.id) return;

    setIsLoadingItems(true);
    try {
      const { data: itemsData } = await supabase
        .from("expense_items")
        .select("*")
        .eq("expense_id", expense.id);

      if (itemsData && itemsData.length > 0) {
        setFormData((prev) => ({
          ...prev,
          items: itemsData.map((item) => ({
            id: item.id,
            name: item.name || "",
            quantity: item.quantity || 1,
            price: item.price || 0,
          })),
        }));
      } else {
        // Jika tidak ada items, buat satu item kosong
        setFormData((prev) => ({
          ...prev,
          items: [{ name: "", quantity: 1, price: expense.total_amount || 0 }],
        }));
      }
    } catch (error) {
      console.error("Error fetching expense items:", error);
      setFormData((prev) => ({
        ...prev,
        items: [{ name: "", quantity: 1, price: expense.total_amount || 0 }],
      }));
    } finally {
      setIsLoadingItems(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchCategories();

      // Set form data from expense
      setFormData({
        merchant_name: expense.merchant_name || "",
        date: expense.date || "",
        category_id: expense.category_id || "",
        notes: expense.notes || "",
        items: [],
      });
      fetchExpenseItems();
    }
  }, [isOpen]);

  const updateItem = (
    index: number,
    field: keyof ExpenseItem,
    value: string | number
  ) => {
    const newItems = [...formData.items];
    newItems[index] = {
      ...newItems[index],
      [field]:
        field === "quantity" || field === "price" ? Number(value) : value,
    };
    setFormData({ ...formData, items: newItems });
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { name: "", quantity: 1, price: 0 }],
    });
  };

  const removeItem = (index: number) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    setFormData({ ...formData, items: newItems });
  };

  // Calculate total from items
  const calculateTotal = () => {
    return formData.items.reduce(
      (acc, item) => acc + item.quantity * item.price,
      0
    );
  };

  const updateExpense = async () => {
    setIsLoading(true);

    try {
      const totalAmount = calculateTotal();

      // Update expense
      const { error: expenseError } = await supabase
        .from("expenses")
        .update({
          merchant_name: formData.merchant_name,
          category_id: formData.category_id,
          total_amount: totalAmount,
          date: formData.date,
          notes: formData.notes,
        })
        .eq("id", expense.id);

      if (expenseError) throw new Error(expenseError.message);

      // Delete existing expense items
      const { error: deleteError } = await supabase
        .from("expense_items")
        .delete()
        .eq("expense_id", expense.id);

      if (deleteError) throw new Error(deleteError.message);

      // Insert new expense items
      if (formData.items.length > 0) {
        const itemsToInsert = formData.items.map((item) => ({
          expense_id: expense.id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
        }));

        const { error: itemsError } = await supabase
          .from("expense_items")
          .insert(itemsToInsert);

        if (itemsError) throw new Error(itemsError.message);
      }

      toast.success("Expense updated successfully!");
      setIsOpen(false);
      onUpdated();
    } catch (error) {
      console.error("Error updating expense:", error);
      toast.error("Failed to update expense");
    } finally {
      setIsLoading(false);
    }
  };

  const totalAmount = calculateTotal();

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto p-0">
        <DialogHeader className="px-6 pt-6 pb-0">
          <DialogTitle className="text-2xl font-bold">Edit Expense</DialogTitle>
        </DialogHeader>

        <div className="grid">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-3">
                <Store className="h-4 w-4 text-gray-500" />
                <Label className="font-medium text-sm sm:text-base">
                  Merchant
                </Label>
              </div>
              <Input
                value={formData.merchant_name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    merchant_name: e.target.value,
                  })
                }
                placeholder="Merchant name"
                className="w-full"
              />
            </CardContent>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="h-4 w-4 text-gray-500" />
                <Label className="font-medium text-sm sm:text-base">Date</Label>
              </div>
              <Input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className="w-full"
              />
            </CardContent>

            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-3">
                <Tag className="h-4 w-4 text-gray-500" />
                <Label className="font-medium text-sm sm:text-base">
                  Category
                </Label>
              </div>

              <Select
                value={formData.category_id?.toString()}
                onValueChange={(value) =>
                  setFormData({ ...formData, category_id: value })
                }>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id.toString()}>
                      <div className="flex items-center gap-2">
                        <div
                          className={`h-3 w-3 rounded-full ${
                            cat.name === "Food"
                              ? "bg-blue-500"
                              : cat.name === "Health"
                              ? "bg-green-500"
                              : cat.name === "Shopping"
                              ? "bg-purple-500"
                              : cat.name === "Entertainment"
                              ? "bg-yellow-500"
                              : "bg-gray-500"
                          }`}
                        />
                        {cat.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>

            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <h3 className="text-lg font-medium">Items</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addItem}
                  className="w-full sm:w-auto">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Item
                </Button>
              </div>

              {isLoadingItems ? (
                <div className="flex justify-center py-8">
                  <Spinner className="h-8 w-8 animate-spin" />
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Desktop Table View */}
                  <div className="hidden md:block">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 font-medium text-sm">
                              Item
                            </th>
                            <th className="text-left py-3 font-medium text-sm w-20">
                              Qty
                            </th>
                            <th className="text-left py-3 font-medium text-sm w-32">
                              Price
                            </th>
                            <th className="text-left py-3 font-medium text-sm w-32">
                              Subtotal
                            </th>
                            <th className="text-left py-3 font-medium text-sm w-16"></th>
                          </tr>
                        </thead>
                        <tbody>
                          {formData.items.map((item, index) => (
                            <tr
                              key={index}
                              className="border-b hover:bg-gray-50">
                              <td className="py-3">
                                <Input
                                  value={item.name}
                                  onChange={(e) =>
                                    updateItem(index, "name", e.target.value)
                                  }
                                  placeholder="Item name"
                                  className="border-0 p-0 focus-visible:ring-0 w-full bg-transparent"
                                />
                              </td>
                              <td className="py-3">
                                <Input
                                  type="number"
                                  min="1"
                                  value={item.quantity}
                                  onChange={(e) =>
                                    updateItem(
                                      index,
                                      "quantity",
                                      e.target.value
                                    )
                                  }
                                  className="w-20"
                                />
                              </td>
                              <td className="py-3">
                                <div className="relative">
                                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">
                                    Rp
                                  </span>
                                  <Input
                                    type="number"
                                    step="100"
                                    value={item.price}
                                    onChange={(e) =>
                                      updateItem(index, "price", e.target.value)
                                    }
                                    className="pl-8 w-full"
                                    placeholder="0"
                                  />
                                </div>
                              </td>
                              <td className="py-3 font-medium">
                                {formatRupiah(item.quantity * item.price)}
                              </td>
                              <td className="py-3">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeItem(index)}
                                  className="h-8 w-8 p-0 text-red-500 hover:text-red-600">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {formData.items.length === 0 && (
                      <div className="text-center py-8 text-gray-500 border rounded-lg mt-4">
                        No items added. Click "Add Item" to add items.
                      </div>
                    )}
                  </div>

                  {/* Mobile Card View */}
                  <div className="md:hidden space-y-4">
                    {formData.items.map((item, index) => (
                      <div
                        key={index}
                        className="p-4 border rounded-lg space-y-4 bg-white">
                        {/* Header dengan nama dan delete */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex flex-row min-w-0">
                            <Input
                              value={item.name}
                              onChange={(e) =>
                                updateItem(index, "name", e.target.value)
                              }
                              placeholder="Item name"
                              className="w-full border-0 p-0 focus-visible:ring-0 font-medium text-base"
                            />
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeItem(index)}
                            className="h-8 w-8 p-0 flex-shrink-0 text-red-500 hover:text-red-600">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Quantity & Price Grid */}
                        <div className=" gap-3">
                          <div className="space-y-1">
                            <Label className="text-xs text-gray-500">
                              Quantity
                            </Label>
                            <Input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) =>
                                updateItem(index, "quantity", e.target.value)
                              }
                              className="w-full"
                            />
                          </div>

                          <div className="space-y-1">
                            <Label className="text-xs text-gray-500">
                              Price
                            </Label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">
                                Rp
                              </span>
                              <Input
                                type="number"
                                step="100"
                                value={item.price}
                                onChange={(e) =>
                                  updateItem(index, "price", e.target.value)
                                }
                                className="w-full pl-10"
                                placeholder="0"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Subtotal */}
                        <div className="flex justify-between items-center pt-3 border-t">
                          <div>
                            <p className="text-sm text-gray-500">Subtotal</p>
                            <p className="font-medium text-lg">
                              {formatRupiah(item.quantity * item.price)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}

                    {formData.items.length === 0 && (
                      <div className="text-center py-8 text-gray-500 border-2 border-dashed rounded-lg">
                        <p className="mb-2">No items added</p>
                        <Button variant="outline" size="sm" onClick={addItem}>
                          <Plus className="h-4 w-4 mr-2" />
                          Add Item
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </CardContent>

            <CardContent className="p-6">
              <h3 className="font-medium mb-4">Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Items</span>
                  <span className="font-medium">{formData.items.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">
                    {formatRupiah(totalAmount)}
                  </span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total</span>
                    <span className="text-blue-600">
                      {formatRupiah(totalAmount)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>

            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="outline"
                  className="flex-1 order-2 sm:order-1"
                  onClick={() => setIsOpen(false)}
                  disabled={isLoading}>
                  Cancel
                </Button>
                <Button
                  className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 order-1 sm:order-2"
                  onClick={updateExpense}
                  disabled={isLoading || isLoadingItems}>
                  {isLoading ? (
                    <>
                      <Spinner className="h-4 w-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
