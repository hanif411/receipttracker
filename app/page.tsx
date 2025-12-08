// app/page.tsx (Server Component)
import Link from "next/link";
import { Button } from "@/src/components/ui/button";
import { HeroSection } from "@/src/components/landing/HeroSection";
import { FeatureSection } from "@/src/components/landing/FeatureSection";
import { FeatureDetailSection } from "@/src/components/landing/FeatureDetailSection";
import { Footer } from "@/src/components/landing/Footer";

export default function LandingPage() {
  return (
    <div className="w-full bg-white">
      <div className="min-h-screen flex flex-col justify-center items-center xl:mx-20">
        <header className="sticky top-0 z-10 w-full backdrop-blur-md border-b bg-white/80">
          <div className="container mx-auto px-4 flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-primary">ReceiptAI</div>
            <nav className="hidden md:flex space-x-6 text-gray-600">
              <Link href="#features">Fitur</Link>
              <Link href="#support">Support</Link>
            </nav>
            <div className="flex items-center space-x-2">
              <Link href="/login" passHref>
                <Button variant="ghost" className="text-primary">
                  Masuk
                </Button>
              </Link>
              <Link href="/register" passHref>
                <Button>Coba Gratis</Button>
              </Link>
            </div>
          </div>
        </header>

        <main>
          <HeroSection />
          <FeatureSection />
          <FeatureDetailSection
            title="Transaksi Cepat, Tanpa Ribet Ketik Manual."
            description="Hanya perlu foto struk belanja lo, dan ReceiptAI akan otomatis mengekstrak Tanggal, Toko, dan Total biaya ke dalam catatan transaksi lo. Data bersih, real-time, dan siap dianalisis."
            imageSrc="https://moneylover.me/img/details/Transaction@4x.png"
            imageAlt="App Screenshot Transaction Tracking"
            reverse={false}
          />
          <FeatureDetailSection
            title="Kelola Budget Anti Jebol Dengan AI."
            description="Atur budget bulanan per kategori. Dapatkan notifikasi proaktif jika lo mendekati batas pengeluaran. Dengan data struk yang otomatis masuk, budgeting lo akan lebih akurat dari sebelumnya."
            imageSrc="https://moneylover.me/img/details/budget@4x.png"
            imageAlt="App Screenshot Budgeting"
            reverse={true}
          />
          <FeatureDetailSection
            title="The whole picture in one place."
            description="One report to give a clear view on your spending patterns. Understand where your money comes and goes with easy-to-read graphs."
            imageSrc="https://moneylover.me/img/details/REPORT@4x.png"
            imageAlt="App Screenshot Budgeting"
            reverse={false}
          />
        </main>

        <Footer />
      </div>
    </div>
  );
}
