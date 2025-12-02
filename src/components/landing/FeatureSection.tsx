// components/landing/FeatureSection.tsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/src/components/ui/card";
import { Scan, TrendingUp, DollarSign } from "lucide-react";

export function FeatureSection() {
  const features = [
    {
      icon: <Scan />,
      title: "Scan Struk Otomatis (AI OCR)",
      description:
        "Jepret foto struk, dan biarkan AI kami membaca, mengekstrak data, dan menyimpannya secara instan.",
    },
    {
      icon: <TrendingUp />,
      title: "Budgeting Real-Time",
      description:
        "Lihat pengeluaran Anda ter-update detik itu juga. Kontrol budget bulanan Anda tanpa perlu menunda input.",
    },
    {
      icon: <DollarSign />,
      title: "Kategorisasi Cerdas",
      description:
        "AI mengelompokkan pengeluaran Anda ke kategori yang tepat (makan, belanja, transport) secara otomatis.",
    },
  ];

  return (
    <section id="features" className="py-5 md:py-10 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">
          Fitur Unggulan Kami
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center p-6 border-2 ">
              <CardHeader>
                <div className="mx-auto w-12 h-12 flex items-center justify-center bg-indigo-50 text-primary rounded-full mb-4">
                  <span className="font-bold">{feature.icon}</span>
                </div>
                <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
