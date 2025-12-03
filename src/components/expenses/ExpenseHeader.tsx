// components/expenses/ExpenseHeader.tsx
import { ArrowLeft, Search, Calendar } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import Link from "next/link";

export default function ExpenseHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 max-w-7xl">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>

          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                ExpenseTracker
              </h1>
              <p className="text-sm text-gray-500">
                All your expenses in one place
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search expenses..."
                className="pl-10 w-64 bg-gray-50 border-gray-200"
              />
            </div>

            <Button variant="outline" className="gap-2 border-gray-300">
              <Calendar className="h-4 w-4" />
              This Month
            </Button>
          </div>

          <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
            + Add Expense
          </Button>
        </div>
      </div>
    </header>
  );
}
