export const groupByMonth = (rows: any[]) => {
  const map: Record<string, number> = {};

  rows.forEach((r) => {
    const d = new Date(r.date);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
      2,
      "0"
    )}`;
    map[key] = (map[key] || 0) + Number(r.total_amount);
  });

  return Object.entries(map).map(([month, total]) => ({
    month,
    total,
  }));
};
