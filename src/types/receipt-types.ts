export interface ReceiptItem {
  name: string;
  quantity: number;
  price: number;
}

export interface ReceiptData {
  merchant_name: string;
  date: string;
  total_amount: number;
  categories: string;
  items: ReceiptItem[];
}

export interface ReceiptReviewFormProps {
  extractedData: ReceiptData;
  previewUrl: string | null;
  onSave: (data: any) => void;
  onBack: () => void;
}

export interface ExpenseRecord {
  id: string;
  merchant_name: string;
  total_amount: number;
  date: string;
  category_id: number;
  notes: string | null;
  categories: {
    name: string;
    color: string;
  } | null;
  expense_items: [
    {
      id: number;
      expense_id: string;
      name: string;
      price: number;
      quantity: number;
      total: number;
    }
  ];
}
