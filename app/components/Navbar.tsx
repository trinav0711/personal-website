import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="mx-auto max-w-3xl px-6 py-6">
      <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <Link href="/experience" className="hover:underline">
          Experience
        </Link>
        <Link href="/projects" className="hover:underline">
          Projects
        </Link>
        <Link href="/research" className="hover:underline">
          Research
        </Link>
        <Link href="/resume" className="hover:underline">
          Resume
        </Link>
      </div>
    </nav>
  );
}
