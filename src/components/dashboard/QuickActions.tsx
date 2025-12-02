// Update QuickActions.tsx untuk include ReceiptScanner
import { Plus, Camera, Upload, BarChart3 } from "lucide-react";
import { Card, CardContent } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import ReceiptScanner from "@/src/components/receipt/ReceiptScanner"; // Import baru

export default function QuickActions() {
  const actions = [
    {
      title: "Add Expense",
      description: "Manual entry",
      icon: Plus,
      color: "bg-blue-500",
      variant: "default" as const,
      onClick: () => console.log("Manual add clicked"),
    },
    {
      title: "Scan Receipt",
      description: "Take a photo",
      icon: Camera,
      color: "bg-green-500",
      variant: "outline" as const,
      component: "receipt-scanner",
    },
    {
      title: "Import File",
      description: "CSV, Excel",
      icon: Upload,
      color: "bg-purple-500",
      variant: "outline" as const,
      onClick: () => console.log("Import clicked"),
    },
    {
      title: "Reports",
      description: "View analytics",
      icon: BarChart3,
      color: "bg-orange-500",
      variant: "outline" as const,
      onClick: () => console.log("Reports clicked"),
    },
  ];

  return (
    <Card className="shadow-md border-gray-200">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => (
            <div key={action.title}>
              {action.component === "receipt-scanner" ? (
                <ReceiptScanner />
              ) : (
                <Button
                  variant={action.variant}
                  className={`h-auto py-4 flex flex-col items-center justify-center gap-2 w-full ${
                    action.variant === "default"
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                  onClick={action.onClick}>
                  <action.icon className="h-5 w-5" />
                  <div className="text-center">
                    <p className="font-medium text-sm">{action.title}</p>
                    <p className="text-xs opacity-80">{action.description}</p>
                  </div>
                </Button>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
