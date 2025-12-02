"use client";

import { useState } from "react";
import {
  Edit2,
  Check,
  ChevronLeft,
  Calendar,
  Store,
  Tag,
  DollarSign,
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back to Upload
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Merchant & Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <Label className="flex items-center gap-2 font-medium">
                    <Store className="h-4 w-4" />
                    Merchant
                  </Label>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      setEditingField(
                        editingField === "merchant" ? null : "merchant"
                      )
                    }>
                    <Edit2 className="h-4 w-4" />
                  </Button>
                </div>

                {editingField === "merchant" ? (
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
                    <Button
                      size="sm"
                      onClick={() => setEditingField(null)}
                      className="gap-2">
                      <Check className="h-4 w-4" />
                      Done
                    </Button>
                  </div>
                ) : (
                  <p className="text-lg font-medium">
                    {formData.merchant_name}
                  </p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <Label className="flex items-center gap-2 font-medium">
                    <Calendar className="h-4 w-4" />
                    Date
                  </Label>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      setEditingField(editingField === "date" ? null : "date")
                    }>
                    <Edit2 className="h-4 w-4" />
                  </Button>
                </div>

                {editingField === "date" ? (
                  <div className="space-y-2">
                    <Input
                      type="date"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                      className="w-full"
                    />
                    <Button
                      size="sm"
                      onClick={() => setEditingField(null)}
                      className="gap-2">
                      <Check className="h-4 w-4" />
                      Done
                    </Button>
                  </div>
                ) : (
                  <p className="text-lg font-medium">
                    {format(new Date(formData.date), "MMM dd, yyyy")}
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Category */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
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
          </Card>

          {/* Items List */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium">Items</h3>
                <Button variant="outline" size="sm" onClick={addItem}>
                  + Add Item
                </Button>
              </div>

              <div className="space-y-4">
                {formData.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-3 border rounded-lg">
                    <div className="flex-1">
                      <Input
                        value={item.name}
                        onChange={(e) =>
                          updateItem(index, "name", e.target.value)
                        }
                        placeholder="Item name"
                        className="mb-2"
                      />
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) =>
                            updateItem(index, "quantity", e.target.value)
                          }
                          placeholder="Qty"
                          className="w-20"
                        />
                        <div className="flex-1 flex items-center">
                          {/* <DollarSign className="h-4 w-4 text-gray-400 mr-2" /> */}
                          <Input
                            type="number"
                            step="0.01"
                            value={item.price}
                            onChange={(e) =>
                              updateItem(index, "price", e.target.value)
                            }
                            placeholder="Price"
                            className="flex-1"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="text-right min-w-24">
                      <p className="font-medium">
                        {formatRupiah(item.quantity * item.price)}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatRupiah(item.quantity * item.price)}
                      </p>
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeItem(index)}
                      className="text-red-500 hover:text-red-600">
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card>
            <CardContent className="pt-6">
              <Label className="font-medium mb-4 block">Additional Notes</Label>
              <Textarea
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                placeholder="Add any additional notes about this expense..."
                rows={3}
              />
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Summary & Preview */}
        <div className="space-y-6">
          {/* Receipt Preview */}
          {previewUrl && (
            <Card>
              <CardContent className="p-4">
                <h3 className="font-medium mb-3">Receipt Preview</h3>
                <img
                  src={previewUrl}
                  alt="Receipt"
                  className="w-full rounded border max-h-64 object-contain"
                />
              </CardContent>
            </Card>
          )}

          {/* Summary */}
          <Card>
            <CardContent className="">
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>{formatRupiah(formData.total_amount)}</span>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="sticky bottom-0 bg-white p-4 border-t">
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={onBack}>
                Cancel
              </Button>
              <Button
                className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600"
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
    </div>
  );
}
