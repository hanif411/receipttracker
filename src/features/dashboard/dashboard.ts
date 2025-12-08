import { createClient } from "@/src/lib/supabase/client";
import { DateRange } from "react-day-picker";

// Ubah fungsi untuk menerima DateRange object
export async function getDashboardStats(
  userId: string,
  dateRange?: DateRange // Menerima DateRange object dari frontend
) {
  const supabase = createClient();

  // -----------------------------
  // 0. Tentukan Tanggal Awal & Akhir
  // -----------------------------
  // Jika dateRange tersedia, gunakan; jika tidak, fallback ke Bulan Ini (default behaviour lama)
  const today = new Date();
  let start_date_str: string;
  let end_date_str: string;

  // Hitung jumlah hari dalam periode
  let daysInPeriod = 0;

  if (dateRange?.from && dateRange?.to) {
    // A. Gunakan tanggal dari DateRange Picker
    start_date_str = dateRange.from.toISOString().split("T")[0];
    end_date_str = dateRange.to.toISOString().split("T")[0];

    // Hitung jumlah hari (untuk Avg Daily)
    const diffTime = Math.abs(
      dateRange.to.getTime() - dateRange.from.getTime()
    );
    daysInPeriod = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 untuk inklusif
  } else {
    // B. Fallback ke Bulan Ini (Behaviour lama)
    const year = today.getFullYear();
    const month = today.getMonth(); // 0-based

    start_date_str = new Date(year, month, 1).toISOString().split("T")[0];
    end_date_str = new Date(year, month + 1, 0).toISOString().split("T")[0];
    daysInPeriod = new Date(year, month + 1, 0).getDate(); // Jumlah hari di bulan ini
  }

  // -----------------------------
  // 1. GET CATEGORY ANALYTICS (Menggunakan Tanggal Dinamis)
  // -----------------------------
  const { data: categoryData, error: categoryError } = await supabase.rpc(
    "get_category_analytics",
    {
      user_id_input: userId,
      start_date: start_date_str,
      end_date: end_date_str,
    }
  );

  if (categoryError) {
    console.error("RPC Error (category):", categoryError);
    return null;
  }

  const categories = categoryData ?? [];

  // -----------------------------
  // 2. TOTAL SPENT
  // -----------------------------
  const totalSpent = categories.reduce(
    (sum: number, c: any) => sum + Number(c.total_spent),
    0
  );

  // -----------------------------
  // 3. AVG DAILY (Menggunakan daysInPeriod yang sudah dihitung)
  // -----------------------------
  const avgDaily = daysInPeriod > 0 ? totalSpent / daysInPeriod : 0;

  // -----------------------------
  // 4. TOTAL TRANSACTIONS (Menggunakan Tanggal Dinamis)
  // -----------------------------
  const { count: totalTransactions, error: countError } = await supabase
    .from("expenses")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId)
    .gte("date", start_date_str)
    .lte("date", end_date_str);

  if (countError) {
    console.error("Count Error:", countError);
  }

  // -----------------------------
  // 5. FORMAT & 6. HIGHEST CATEGORY (Logic sama)
  // -----------------------------
  const formattedCategories = categories.map((c: any) => ({
    name: c.category_name,
    value: Number(c.total_spent),
    total_spent: Number(c.total_spent),
    color: c.category_color,
  }));

  const highestCategory =
    formattedCategories.sort(
      (a: any, b: any) => b.total_spent - a.total_spent
    )[0] ?? null;

  return {
    totalSpent,
    avgDaily,
    totalTransactions: totalTransactions ?? 0,
    categories: formattedCategories,
    highestCategory,
    // Kembalikan tanggal yang digunakan (opsional)
    start_date: start_date_str,
    end_date: end_date_str,
  };
}
