// components/receipt/ReceiptReviewForm.tsx - FIXED MOBILE VERSION
"use client";

import { useEffect, useState } from "react";
import {
  Edit2,
  Check,
  ChevronLeft,
  Calendar,
  Store,
  Tag,
  Trash2,
} from "lucide-react";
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
import { format } from "date-fns";
import { Spinner } from "../ui/spinner";
import { ReceiptItem, ReceiptReviewFormProps } from "@/src/types/receipt-types";
import { formatRupiah } from "@/src/utils/formatRupiah";

export default function ReceiptReviewForm({
  extractedData,
  previewUrl,
  onSave,
  onBack,
}: ReceiptReviewFormProps) {
  const [formData, setFormData] = useState({
    merchant_name: extractedData.merchant_name,
    date: extractedData.date,
    total_amount: Number(extractedData.total_amount),
    category: extractedData.categories,
    notes: "",
    items: extractedData.items.map((item) => ({ ...item })),
  });

  const [editingField, setEditingField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    "Food",
    "Transport",
    "Shopping",
    "Health",
    "Entertainment",
    "Bills",
    "Education",
    "Groceries",
    "Other",
  ];

  const updateItem = (
    index: number,
    field: keyof ReceiptItem,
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

  useEffect(() => {
    const total = formData.items.reduce(
      (acc, item) => acc + item.quantity * item.price,
      0
    );

    setFormData((prev) => ({
      ...prev,
      total_amount: total,
    }));
  }, [formData.items]);

  return (
    <div className="space-y-6">
      <div className="space-y-6">
        <div className="grid">
          <Card>
            <CardContent>
              <div className="flex items-center mb-1 justify-between">
                <Label className="flex items-center gap-2 font-medium">
                  <Store className="h-4 w-4" />
                  Merchant
                </Label>
              </div>

              <div className="space-y-2">
                <Input
                  value={formData.merchant_name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      merchant_name: e.target.value,
                    })
                  }
                  className="w-full"
                />
              </div>
            </CardContent>
            <CardContent>
              <div className="flex items-center justify-between mb-1">
                <Label className="flex items-center font-medium">
                  <Calendar className="h-4 w-4" />
                  Date
                </Label>
              </div>

              <div className="space-y-2">
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="w-full"
                />
              </div>
            </CardContent>
            <CardContent>
              <div className="flex items-center justify-between mb-1">
                <Label className="flex items-center gap-2 font-medium">
                  <Tag className="h-4 w-4" />
                  Category
                </Label>
              </div>

              <Select
                value={formData.category}
                onValueChange={(value) =>
                  setFormData({ ...formData, category: value })
                }>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      <div className="flex items-center gap-2">
                        <div
                          className={`h-3 w-3 rounded-full ${
                            cat === "Food"
                              ? "bg-blue-500"
                              : cat === "Health"
                              ? "bg-green-500"
                              : cat === "Shopping"
                              ? "bg-purple-500"
                              : cat === "Entertainment"
                              ? "bg-yellow-500"
                              : "bg-gray-500"
                          }`}
                        />
                        {cat}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
            <CardContent>
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-lg font-medium">Items</h3>
                <Button variant="outline" size="sm" onClick={addItem}>
                  + Add Item
                </Button>
              </div>

              <div className="space-y-2">
                {formData.items.map((item, index) => (
                  <div key={index} className="p-3 border rounded-lg space-y-3">
                    {/* Item Name */}
                    <Input
                      value={item.name}
                      onChange={(e) =>
                        updateItem(index, "name", e.target.value)
                      }
                      placeholder="Item name"
                      className="w-full"
                    />

                    {/* Quantity & Price - Mobile: stack, Desktop: flex */}
                    <div className="flex flex-col sm:flex-row gap-1">
                      {/* Quantity */}
                      <div className="flex-1">
                        <Label className="text-sm text-gray-500 mb-1 block">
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

                      {/* Price */}
                      <div className="flex-1">
                        <Label className="text-sm text-gray-500 mb-1 block">
                          Price
                        </Label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                            Rp
                          </span>
                          <Input
                            type="number"
                            step="100"
                            value={item.price}
                            onChange={(e) =>
                              updateItem(index, "price", e.target.value)
                            }
                            className="pl-10 w-full"
                            placeholder="0"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Subtotal & Remove Button */}
                    <div className="flex items-center justify-between pt-1 border-t">
                      <div>
                        <p className="text-sm text-gray-500">Subtotal</p>
                        <p className="font-medium">
                          {formatRupiah(item.quantity * item.price)}
                        </p>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(index)}
                        className="text-red-500 hover:text-red-600 hover:bg-red-50">
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only sm:not-sr-only sm:ml-2">
                          Remove
                        </span>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>

            <CardContent>
              <div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Items</span>
                  <span>{formData.items.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>{formatRupiah(formData.total_amount)}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>{formatRupiah(formData.total_amount)}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="space-y-6">
        <div className="lg:static sticky bottom-0 bg-white dark:bg-gray-900 lg:bg-transparent p-4 lg:p-0 border-t lg:border-t-0 lg:mt-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              className="flex-1 order-2 sm:order-1"
              onClick={onBack}>
              Cancel
            </Button>
            <Button
              className="flex-1 order-1 sm:order-2"
              onClick={() => {
                onSave(formData);
              }}
              disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Spinner className="h-4 w-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Expense"
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
