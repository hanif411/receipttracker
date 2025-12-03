export const buildDateRange = (periodName: string) => {
  const today = new Date();
  if (periodName === "Today") {
    const d = today.toISOString().split("T")[0];
    return { gte: d, lte: d };
  }
  if (periodName === "This Month") {
    const start = new Date(today.getFullYear(), today.getMonth(), 1);
    const end = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    return {
      gte: start.toISOString().split("T")[0],
      lte: end.toISOString().split("T")[0],
    };
  }
  if (periodName === "Last Month") {
    const start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    const end = new Date(today.getFullYear(), today.getMonth(), 0);
    return {
      gte: start.toISOString().split("T")[0],
      lte: end.toISOString().split("T")[0],
    };
  }
  return null;
};
