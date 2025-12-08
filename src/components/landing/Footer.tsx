export function Footer() {
  return (
    <footer className="pb-8">
      <div className="flex justify-between w-full  gap-8 md:gap-12 pb-10 flex-col">
        <div className="col-span-2 md:col-span-1">
          <p className="text-sm text-gray-500 mt-3">
            <span className="text-3xl font-bold text-primary mr-5">
              ReceiptAI
            </span>
            Membawa keuangan pribadi Anda ke era digital, bebas dari input
            manual.
          </p>
        </div>
        <div className="text-center md:flex md:justify-between md:items-center text-sm text-gray-500">
          <p className="mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} ReceiptAI. Hak Cipta Dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
