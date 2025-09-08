import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-black/[.06] dark:border-white/[.08] bg-muted/40">
      <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-4 text-sm">
        <div>
          <div className="font-semibold mb-2"><span className="text-brand-700">Bricks</span> Production</div>
          <p className="text-foreground/70">Strong Foundations, Lasting Trust.</p>
          <p className="mt-2 text-foreground/70">GST / Reg No. —</p>
        </div>
        <div>
          <div className="font-semibold mb-2">Quick Links</div>
          <ul className="space-y-2">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/services">Products & Services</Link></li>
            <li><Link href="/projects">Projects / Portfolio</Link></li>
            <li><Link href="/blog">Blog / News</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Contact</div>
          <p className="text-foreground/70">Factory Address Line 1<br/>City, State PIN</p>
          <p className="mt-2 text-foreground/70">Phone: +91-XXXXXXXXXX</p>
          <p className="text-foreground/70">Email: info@bricksproduction.com</p>
        </div>
        <div>
          <div className="font-semibold mb-2">Follow Us</div>
          <div className="flex gap-3 text-foreground/70 items-center">
            <a href="#" aria-label="WhatsApp" className="hover:text-foreground">WhatsApp</a>
            <span>•</span>
            <a href="#" aria-label="Facebook" className="hover:text-foreground">Facebook</a>
            <span>•</span>
            <a href="#" aria-label="LinkedIn" className="hover:text-foreground">LinkedIn</a>
          </div>
        </div>
      </div>
      <div className="py-4 text-center text-xs text-foreground/60">
        © {new Date().getFullYear()} Bricks Production. All rights reserved.
      </div>
    </footer>
  );
}


