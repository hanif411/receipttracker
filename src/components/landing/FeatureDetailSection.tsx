import Image from "next/image";
import { Button } from "@/src/components/ui/button";
import Link from "next/link";

interface FeatureDetailProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  reverse?: boolean;
}

export function FeatureDetailSection({
  title,
  description,
  imageSrc,
  imageAlt,
  reverse = false,
}: FeatureDetailProps) {
  const layoutClass = reverse ? "md:flex-row-reverse" : "md:flex-row";

  return (
    <section className=" bg-white border-b border-gray-100 pt-10">
      <div
        className={`container mx-auto px-4 flex flex-col items-center ${layoutClass}`}>
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl md:text-3xl font-bold tracking-tight text-gray-900 mb-6">
            {title}
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-xl md:max-w-none">
            {description}
          </p>
          <Link href="/register" passHref>
            <Button size="lg">Coba Fitur Ini Sekarang</Button>
          </Link>
        </div>

        <div className="w-full md:w-1/2 relative h-96 md:h-[400px] flex items-center justify-center">
          <div className="relative w-full h-full max-w-lg">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
