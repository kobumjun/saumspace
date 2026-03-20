import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <Link
            href="/"
            className="font-serif text-xl font-medium text-white/80"
          >
            사주
          </Link>
          <p className="mt-2 text-sm text-white/40">
            당신의 운명을 해석합니다
          </p>
        </div>
        <div className="flex gap-8 text-sm text-white/40">
          <Link href="/product" className="transition-colors hover:text-white/70">
            사주 상담
          </Link>
          <Link href="/reserve" className="transition-colors hover:text-white/70">
            상담 신청
          </Link>
        </div>
      </div>
      <p className="mt-12 text-center text-xs text-white/30">
        © {new Date().getFullYear()} 사주. All rights reserved.
      </p>
    </footer>
  );
}
