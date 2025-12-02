// components/layout/Footer.tsx
import Link from "next/link";

export function Footer() {
  const footerLinks = [
    {
      title: "Produk",
      links: [
        { name: "Fitur", href: "#features" },
        { name: "Harga (Nanti)", href: "#pricing" },
        { name: "Download App", href: "#download" },
      ],
    },
    {
      title: "Perusahaan",
      links: [
        { name: "Tentang Kami", href: "/about" },
        { name: "Karir", href: "/careers" },
        { name: "Blog", href: "/blog" },
      ],
    },
    {
      title: "Dukungan",
      links: [
        { name: "Pusat Bantuan", href: "/help" },
        { name: "Kontak Kami", href: "/contact" },
        { name: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Kebijakan Privasi", href: "/privacy" },
        { name: "Syarat & Ketentuan", href: "/terms" },
      ],
    },
  ];

  return (
    <footer className="bg-white border-t mt-12 pt-12 pb-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Kolom Atas: Logo & Links (Responsive Grid) */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5 md:gap-12 pb-10">
          {/* Kolom 1: Logo & Company Info */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-3xl font-bold text-primary">
              ReceiptAI
            </Link>
            <p className="text-sm text-gray-500 mt-3 max-w-xs">
              Membawa keuangan pribadi Anda ke era digital, bebas dari input
              manual.
            </p>
          </div>

          {/* Kolom 2, 3, 4, 5: Link Sections */}
          {footerLinks.map((section) => (
            <div key={section.title} className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-600 hover:text-primary transition text-sm">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <hr className="my-8 border-gray-200" />

        {/* Kolom Bawah: Copyright */}
        <div className="text-center md:flex md:justify-between md:items-center text-sm text-gray-500">
          <p className="mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} ReceiptAI. Hak Cipta Dilindungi.
          </p>

          {/* Social Icons Placeholder (Opsional) */}
          <div className="flex justify-center space-x-4">
            {/* 💡 Lo bisa tambahkan icon sosmed di sini (misal dari Lucide) */}
            {/* <Facebook className="w-5 h-5 hover:text-primary" /> */}
          </div>
        </div>
      </div>
    </footer>
  );
}
