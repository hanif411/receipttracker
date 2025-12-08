// src/components/common/DateRangePickerPopover.tsx (REVISI FINAL)
"use client";

import { useCallback, useEffect, useState } from "react";
import { DateRange } from "react-day-picker";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/src/components/ui/popover";
import { Button } from "@/src/components/ui/button";
import { CalendarIcon } from "lucide-react";
import DateRangePicker from "./DateRangePicker";

type Props = {
  value?: DateRange;
  onChange: (value: DateRange | undefined) => void;
};

export default function DateRangePickerPopover({ value, onChange }: Props) {
  const [open, setOpen] = useState(false); // State internal untuk draft/pilihan sementara
  const [draftValue, setDraftValue] = useState<DateRange | undefined>(value); // ✨ PERBAIKAN: Sinkronisasi TEPAT saat 'value' berubah ATAU Popover dibuka/ditutup. // Ini akan mereset draft ke nilai terakhir yang committed, memenuhi syarat reset pada reopen.

  useEffect(() => {
    setDraftValue(value);
  }, [value, open]);

  const label =
    value?.from && value?.to
      ? `${format(value.from, "dd MMM yyyy", { locale: id })} - ${format(
          value.to,
          "dd MMM yyyy",
          { locale: id }
        )}`
      : "Pilih tanggal";

  const handleDateChange = (v: DateRange | undefined) => {
    // 1. Update draft state (untuk tampilan di kalender)
    setDraftValue(v); // 2. Hanya panggil onChange dan tutup jika rentang sudah LENGKAP.

    if (v?.from && v?.to) {
      onChange(v); // Commit range lengkap ke parent state
    } // Jika hanya v.from terisi, Popover tetap terbuka, dan kita tidak panggil onChange. // Ini memenuhi syarat "TETAP TERBUKA saat Tgl 1 dipilih".
  };

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-fit justify-between bg-white text-left text-sm">
          <span>{label}</span>
          <CalendarIcon className="w-4 h-4 opacity-70" />
        </Button>
      </PopoverTrigger>
      <PopoverContent side="bottom" align="end" className="p-0">
        <DateRangePicker // Gunakan draftValue untuk tampilan Calendar/input
          value={draftValue}
          onChange={handleDateChange}
          onClose={handleClose}
        />
      </PopoverContent>
    </Popover>
  );
}
