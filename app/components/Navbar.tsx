import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="shell nav" style={{ border: 0, position: "relative" }}>
        <Link href="/" className="nav-brand">TB / Systems + AI</Link>
        <div className="nav-links">
          <Link href="/experience">Experience</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/research">Research</Link>
          <Link href="/resume">Resume</Link>
          <a className="nav-contact" href="mailto:tb3201@columbia.edu">Get in touch</a>
        </div>
      </div>
    </nav>
  );
}
