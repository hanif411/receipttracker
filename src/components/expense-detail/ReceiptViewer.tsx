// components/expense-detail/ReceiptViewer.tsx
"use client";
import { Receipt, Camera, Download, RefreshCw, ZoomIn } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { useEffect, useState } from "react";
import { createClient } from "@/src/lib/supabase/client";
import { toast } from "sonner";
import { formatDate } from "@/src/utils/formatDate";

interface ReceiptViewerProps {
  hasReceipt: boolean;
  expenseId: string;
}

export default function ReceiptViewer({
  hasReceipt,
  expenseId,
}: ReceiptViewerProps) {
  const [receiptUrl, setReceiptUrl] = useState<string | null>(null);
  const [merchant_name, setMerchant_name] = useState<string | null>(null);
  const [date, setDate] = useState<string>();
  const [isLoading, setIsLoading] = useState(true);
  const [zoom, setZoom] = useState(1);

  const supabase = createClient();

  const getExpense = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("expenses")
        .select("*")
        .eq("id", expenseId);

      if (error) {
        toast.warning("No receipt found");
        return;
      }

      if (data && data[0]) {
        setReceiptUrl(data[0].receipt_url);
        setMerchant_name(data[0].merchant_name);
        setDate(data[0].date);
      }
    } catch (error) {
      toast.error("Failed to load receipt");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getExpense();
  }, [expenseId]);

  const handleDownload = () => {
    if (receiptUrl) {
      const link = document.createElement("a");
      link.href = receiptUrl;
      link.download = `receipt-${expenseId}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success("Receipt downloaded");
    }
  };

  return (
    <Card className="border-gray-200 shadow-sm h-full hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-6 h-full flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Receipt</h3>
            {merchant_name && (
              <p className="text-sm text-gray-500 mt-1">{merchant_name}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {hasReceipt && receiptUrl && (
              <>
                <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  Verified
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 hover:bg-gray-100"
                  onClick={() => setZoom((prev) => Math.min(prev + 0.1, 2))}>
                  <ZoomIn className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center animate-pulse">
                <Receipt className="h-8 w-8 text-gray-400" />
              </div>
              <p className="mt-4 text-gray-500">Loading receipt...</p>
            </div>
          ) : hasReceipt && receiptUrl ? (
            <>
              {/* Receipt Image Viewer */}
              <div className="relative w-full max-w-md overflow-hidden rounded-xl border-2 border-gray-100 bg-white shadow-sm">
                <div className="aspect-[4/5] relative">
                  <img
                    src={receiptUrl}
                    alt="Receipt scan"
                    className="w-full h-full object-contain transition-transform duration-200"
                    style={{ transform: `scale(${zoom})` }}
                  />

                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

                  {/* Merchant Info Overlay */}
                  <div className="absolute bottom-4 left-0 right-0 text-center">
                    <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <p className="font-semibold text-gray-900">
                        {merchant_name}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Zoom Controls */}
              {zoom > 1 && (
                <div className="mt-4 flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setZoom(1)}
                    className="text-xs">
                    Reset Zoom
                  </Button>
                  <span className="text-sm text-gray-500">
                    Zoom: {Math.round(zoom * 100)}%
                  </span>
                </div>
              )}
            </>
          ) : (
            /* No Receipt State */
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 flex items-center justify-center">
                <Receipt className="h-10 w-10 text-gray-400" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                No Receipt Attached
              </h4>
              <p className="text-gray-500 mb-6 max-w-md mx-auto">
                This expense was added manually without a receipt. You can scan
                or upload one.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button className="gap-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all">
                  <Camera className="h-4 w-4" />
                  Scan Receipt
                </Button>
                <Button variant="outline" className="gap-2">
                  Upload File
                </Button>
              </div>
            </div>
          )}
        </div>

        {hasReceipt && receiptUrl && (
          <div className="mt-6 pt-6 border-t border-gray-100">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <RefreshCw className="h-4 w-4 text-gray-400" />
                  <span>Uploaded: {formatDate(date as string)}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200"
                  onClick={handleDownload}>
                  <Download className="h-4 w-4" />
                  Download
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 hover:bg-gray-50">
                  Replace
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
