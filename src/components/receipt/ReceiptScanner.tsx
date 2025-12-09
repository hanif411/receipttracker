"use client";

import { useEffect, useState } from "react";
import { Camera, Upload, X, Check, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/components/ui/tabs";
import ReceiptReviewForm from "./ReceiptReviewForm";
import { toast } from "sonner";
import { createClient } from "@/src/lib/supabase/client";
import ReceiptCamera from "./ReceiptCamera";
import { useRouter } from "next/navigation";

export default function ReceiptScanner({
  children,
  mode = "scan",
}: {
  children?: React.ReactNode;
  mode?: "scan" | "manual";
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "manual" | "upload" | "camera" | "review"
  >(mode === "manual" ? "review" : "upload");
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedData, setExtractedData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [publicUrl, setPublicUrl] = useState<string | null>(null);

  const supabase = createClient();
  const router = useRouter();
  const handleFileUpload = async (file: File) => {
    if (!file) return toast.warning("Pilih file dulu bro");

    setSelectedFile(file);
    setIsProcessing(true);
    setError(null);
    setActiveTab("review");

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return toast.error("Login dulu");

    const ext = file.name.split(".").pop();
    const fileName = `${Date.now()}_${user.id}.${ext}`;
    const filePath = `receipts/${user.id}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("receipts")
      .upload(filePath, file);

    if (uploadError) {
      toast.error("Upload gagal");
      return setIsProcessing(false);
    }

    const { data: urlData } = supabase.storage
      .from("receipts")
      .getPublicUrl(filePath);

    const publicUrl = urlData.publicUrl;
    setPublicUrl(urlData.publicUrl);

    const res = await fetch("/api/parse-receipt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageUrl: publicUrl }),
    });

    if (!res.ok) {
      toast.error("Gagal parse struk");
      return setIsProcessing(false);
    }

    const parsed = await res.json();

    setActiveTab("review");

    try {
      setExtractedData(parsed);
    } catch (err) {
      setError("Failed to process receipt. Please try again.");
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSave = async (data: any) => {
    console.log("Saving receipt data:", data);

    const { merchant_name, date, total_amount, category, notes, items } = data;

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      toast.error("Login dulu bro");
      setIsProcessing(false);
      return;
    }

    setIsProcessing(true);

    const { data: categoryRow } = await supabase
      .from("categories")
      .select("id")
      .eq("name", category)
      .maybeSingle();

    let category_id = categoryRow?.id ?? null;

    const { data: expense, error: expenseError } = await supabase
      .from("expenses")
      .insert({
        user_id: user.id,
        merchant_name,
        date,
        total_amount,
        category_id,
        notes,
        receipt_url: publicUrl,
      })
      .select()
      .single();

    if (expenseError) {
      toast.error("Gagal menyimpan expense utama");
      console.error(expenseError);
      setIsProcessing(false);
      return;
    }

    const itemsToInsert = items.map((item: any) => ({
      expense_id: expense.id,
      name: item.name,
      quantity: item.quantity,
      price: item.price,
    }));

    const { error: itemsError } = await supabase
      .from("expense_items")
      .insert(itemsToInsert);

    if (itemsError) {
      toast.error("Gagal menyimpan item-item");
      console.error(itemsError);
      setIsProcessing(false);
      return;
    }

    toast.success("Expense berhasil disimpan!");
    setIsOpen(false);
    router.push(`/expenses/${expense.id}`);

    resetForm();
  };

  const resetForm = () => {
    setActiveTab("upload");
    setExtractedData(null);
    setPreviewUrl(null);
    setSelectedFile(null);
    setError(null);
    setIsProcessing(false);

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
  };
  useEffect(() => {
    if (isOpen) {
      setActiveTab(mode === "manual" ? "review" : "upload");
    }
    if (mode === "manual" && isOpen) {
      setActiveTab("review");
      setExtractedData({
        merchant_name: "",
        date: "",
        total_amount: "",
        category: "",
        notes: "",
        items: [],
      });
    }
  }, [mode, isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children ? (
          children
        ) : (
          <Button
            variant="outline"
            className="flex flex-col items-center w-full justify-center gap-2 h-auto py-4 border-gray-200 hover:bg-gray-50">
            <Camera className="h-5 w-5" />
            <div className="text-center">
              <p className="font-medium text-sm">Scan Receipt</p>
              <p className="text-xs text-gray-500">Take a photo</p>
            </div>
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className=" max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5" />
            Scan Receipt
          </DialogTitle>
        </DialogHeader>

        <Tabs
          value={activeTab}
          onValueChange={(v: any) => setActiveTab(v)}
          className="mt-4">
          <TabsList className="grid grid-cols-3">
            {mode === "scan" && (
              <>
                <TabsTrigger value="upload">Upload Photo</TabsTrigger>
                <TabsTrigger value="camera">Take Photo</TabsTrigger>
              </>
            )}
            <TabsTrigger value="review">Review</TabsTrigger>
          </TabsList>

          <TabsContent value="upload" className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
              <div className="flex flex-col items-center justify-center gap-4">
                <Upload className="h-12 w-12 text-gray-400" />
                <div>
                  <p className="font-medium">Drop receipt image here</p>
                  <p className="text-sm text-gray-500">or click to browse</p>
                </div>

                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(file);
                  }}
                />

                <Button
                  variant="outline"
                  onClick={() =>
                    document.getElementById("file-upload")?.click()
                  }>
                  Browse Files
                </Button>
              </div>
            </div>

            {previewUrl && !isProcessing && (
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium">Preview</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        URL.revokeObjectURL(previewUrl);
                        setPreviewUrl(null);
                        setSelectedFile(null);
                      }}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <img
                    src={previewUrl}
                    alt="Receipt preview"
                    className="w-full h-48 object-contain rounded border"
                  />
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Camera Tab */}
          <TabsContent value="camera" className="space-y-4">
            <ReceiptCamera onCapture={handleFileUpload} />
          </TabsContent>

          {/* Review Tab */}
          <TabsContent value="review">
            {isProcessing ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="h-12 w-12 animate-spin text-blue-500 mb-4" />
                <p className="text-lg font-medium">Processing Receipt...</p>
                <p className="text-gray-500 mt-2">
                  AI is extracting information from your receipt
                </p>

                <div className="mt-8 w-full max-w-md space-y-4">
                  <div className="flex justify-between text-sm">
                    <span>Reading text...</span>
                    <span className="text-green-600">✓</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full animate-pulse"
                      style={{ width: "40%" }}
                    />
                  </div>

                  <div className="flex justify-between text-sm">
                    <span>Identifying merchant...</span>
                    <span className="text-green-600">✓</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full animate-pulse"
                      style={{ width: "60%" }}
                    />
                  </div>

                  <div className="flex justify-between text-sm">
                    <span>Extracting items...</span>
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full animate-pulse"
                      style={{ width: "80%" }}
                    />
                  </div>

                  <div className="flex justify-between text-sm">
                    <span>Calculating totals...</span>
                    <span className="text-gray-400">○</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gray-300 h-2 rounded-full"
                      style={{ width: "20%" }}
                    />
                  </div>
                </div>
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
                <p className="text-lg font-medium text-red-600">
                  Processing Failed
                </p>
                <p className="text-gray-600 mt-2">{error}</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => setActiveTab("upload")}>
                  Try Again
                </Button>
              </div>
            ) : extractedData ? (
              <ReceiptReviewForm
                extractedData={extractedData}
                previewUrl={previewUrl}
                onSave={handleSave}
                onBack={() => setActiveTab("upload")}
              />
            ) : null}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
