"use client";

import { User, LogOut, Menu, X, Home, DollarSign } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";
import { createClient } from "@/src/lib/supabase/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import ReceiptScanner from "../receipt/ReceiptScanner";

export default function DashboardHeader() {
  const supabase = createClient();
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string>("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [isScanOpen, setIsScanOpen] = useState(false);
  const [isManualOpen, setIsManualOpen] = useState(false);

  const handleDropdownSelect = (event: Event, mode: "scan" | "manual") => {
    event.preventDefault();
    if (mode === "scan") {
      setIsScanOpen(true);
    } else {
      setIsManualOpen(true);
    }
  };

  useEffect(() => {
    const getUserData = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user?.email) {
          setUserEmail(user.email);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    getUserData();
  }, [supabase.auth]);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Gagal logout", {
        description: error.message,
      });
      return;
    }

    toast.success("Success logout", {
      description: "See you next time",
    });
    router.push("/login");
    router.refresh();
    setIsMobileMenuOpen(false);
  };

  const getInitials = (email: string) => {
    return email.split("@")[0].substring(0, 2).toUpperCase();
  };

  const navigateTo = (path: string) => {
    router.push(path);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 max-w-7xl">
        {/* Left: Brand & Mobile Menu Button */}
        <div className="flex items-center gap-3">
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>

          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600" />
            <span className="text-lg font-bold text-gray-900 hidden sm:block">
              ExpenseTracker
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 ml-4">
            <Button
              variant={"ghost"}
              onClick={() => router.push("/dashboard")}
              className="text-gray-700 hover:text-blue-600">
              Dashboard
            </Button>
            <Button
              variant={"ghost"}
              onClick={() => router.push("/expenses")}
              className="text-gray-700 hover:text-blue-600">
              Pengeluaran
            </Button>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {/* + Pengeluaran Button - Always visible */}
          <div className="relative">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                  + Pengeluaran
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end">
                <ReceiptScanner mode="scan">
                  <DropdownMenuItem
                    className="cursor-pointer"
                    onSelect={(e) => handleDropdownSelect(e, "scan")}>
                    Scan Struk
                  </DropdownMenuItem>
                </ReceiptScanner>

                <ReceiptScanner mode="manual">
                  <DropdownMenuItem
                    className="cursor-pointer"
                    onSelect={(e) => handleDropdownSelect(e, "manual")}>
                    Input Manual
                  </DropdownMenuItem>
                </ReceiptScanner>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Desktop User Menu */}
          <div className="hidden md:block">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 flex items-center justify-center">
                    {userEmail ? (
                      <span className="text-white font-medium text-sm">
                        {getInitials(userEmail)}
                      </span>
                    ) : (
                      <User className="h-4 w-4 text-white" />
                    )}
                  </div>
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {userEmail || "Loading..."}
                    </p>
                    <p className="text-xs leading-none text-gray-500">
                      {userEmail ? userEmail.split("@")[0] : "User"}
                    </p>
                  </div>
                </DropdownMenuLabel>

                <DropdownMenuItem
                  className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50"
                  onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Mobile Menu (Slide In) */}
      <div
        className={`md:hidden fixed top-16 left-0 right-0 h-[calc(100vh-4rem)] bg-white z-50 shadow-lg transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}>
        <div className="flex flex-col h-full">
          {/* Mobile Navigation */}
          <div className="flex-1 p-4 space-y-2">
            <Button
              variant="ghost"
              className="w-full justify-start text-lg hover:bg-gray-100 py-4"
              onClick={() => navigateTo("/dashboard")}>
              <Home className="h-5 w-5 mr-3" />
              Dashboard
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start text-lg hover:bg-gray-100 py-4"
              onClick={() => navigateTo("/expenses")}>
              <DollarSign className="h-5 w-5 mr-3" />
              Pengeluaran
            </Button>
          </div>

          {/* Mobile User Section */}
          <div className="border-t p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 flex items-center justify-center">
                {userEmail ? (
                  <span className="text-white font-medium">
                    {getInitials(userEmail)}
                  </span>
                ) : (
                  <User className="h-5 w-5 text-white" />
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">
                  {userEmail || "Loading..."}
                </p>
                <p className="text-sm text-gray-500">
                  {userEmail ? userEmail.split("@")[0] : "User"}
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              className="w-full text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700 py-3"
              onClick={handleLogout}>
              <LogOut className="h-5 w-5 mr-3" />
              Log out
            </Button>
          </div>
        </div>
      </div>

      {/* Backdrop Overlay */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 top-16 bg-black/50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </header>
  );
}
