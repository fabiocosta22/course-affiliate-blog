import Link from "next/link";

const linkClass = "p-1 text-gray-900 hover:underline sm:p-4";

export default function Nav() {
  return (
    <nav className="mx-auto my-0 flex w-full max-w-4xl items-center justify-center p-8 md:my-8">
      <a href="#skip" className="sr-only focus:not-sr-only">
        Skip to content
      </a>

      <div>
        <Link href="/" className={linkClass}>
          Home
        </Link>
        <Link href="/categories" className={linkClass}>
          Topics
        </Link>
        <Link href="/ai" className={linkClass}>
          Free AI Guide
        </Link>
      </div>
    </nav>
  );
}
