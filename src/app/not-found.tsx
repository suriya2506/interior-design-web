import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-24">
      <div className="max-w-md w-full text-center space-y-6 bg-[#FBFAF7] border border-[#D9D5CB] p-8 sm:p-12 rounded-xs shadow-card">
        <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
          404 &bull; Page Not Found
        </span>
        <h1 className="font-serif-editorial text-3xl sm:text-4xl text-[#292B27] font-medium leading-tight">
          This space has not been defined.
        </h1>
        <p className="text-sm text-[#74756E] leading-relaxed">
          The route you requested does not exist or has been relocated within our studio directory.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#242722] text-[#F4F1EA] text-xs font-medium rounded-xs hover:bg-[#191B17] transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Return to Homepage</span>
          </Link>
          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-transparent border border-[#D9D5CB] text-[#292B27] text-xs font-medium rounded-xs hover:bg-[#292B27]/5 transition-colors"
          >
            <span>Browse Services</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
