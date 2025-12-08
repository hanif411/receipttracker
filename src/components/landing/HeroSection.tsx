import { Button } from "@/src/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="text-center py-5 md:py-10 overflow-hidden bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-6">
          Kelola Uang Lebih <span className="text-primary">Cerdas</span>, Bukan
          Lebih Keras.
        </h1>

        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          ReceiptAI menggunakan AI untuk otomatis *scan* struk, *track*
          pengeluaran, dan menyusun *budget* tanpa input manual.
        </p>

        <div className="flex justify-center space-x-4 mb-16">
          <Link href="/register" passHref>
            <Button size="lg" className="px-10 py-7">
              Mulai Gratis <span className="ml-2">→</span>
            </Button>
          </Link>
        </div>
      </div>

      <div className="px-4 container mx-auto">
        <div className="relative w-full mx-auto max-w-6xl ">
          <div className="bg-white p-6 md:p-12 rounded-2xl  border border-gray-100">
            <div className="w-full h-auto md:h-[500px] bg-primary justify-center rounded-lg flex flex-col relative overflow-hidden">
              <div className="p-10 md:p-20 text-left max-w-xl flex flex-col justify-center z-10">
                <h1 className="text-3xl md:text-5xl text-white mb-6">
                  Catat semua pengeluaran anda
                </h1>
                <span className="text-lg md:text-xl text-white opacity-90">
                  Cukup foto struk ai akan memasukkan pengeluaranmu
                </span>
              </div>
              <div className="absolute right-0 bottom-0 w-1/2 h-full md:w-[45%] md:h-[90%] pointer-events-none">
                <Image
                  src="https://moneylover.me/img/MOCKUP@4x.png"
                  alt="App Mockup"
                  fill
                  className="object-contain hidden md:flex"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
