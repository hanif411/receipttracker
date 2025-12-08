"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Props = {
  data: {
    month: string;
    total: number;
  }[];
};

export default function ExpenseLineChart({ data }: Props) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm w-full">
      <h3 className="text-lg font-semibold mb-4">
        Grafik Pengeluaran per Bulan
      </h3>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%" className="">
          <LineChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="total"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
