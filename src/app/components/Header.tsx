import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-ink/10 bg-panel">
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-8">
        <Link href="/" className="flex h-11 items-center">
          <Image src="/assets/logo.svg" alt="Supreme Group home" width={160} height={42} className="h-8 w-auto sm:h-10" priority />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-2 sm:gap-4">
          <a href="#vehicles" className="hidden h-11 items-center px-3 font-medium text-soft hover:text-brand sm:flex">
            Vehicles
          </a>
          <a
            href="#contact"
            className="flex h-11 items-center rounded-full bg-brand px-5 font-medium text-white transition-colors hover:bg-brand-deep active:translate-y-px"
          >
            Contact us
          </a>
        </nav>
      </div>
    </header>
  );
}
