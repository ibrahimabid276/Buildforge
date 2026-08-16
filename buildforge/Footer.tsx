import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--bf-border)] mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2">
          <div className="flex items-center mb-3">
            <Image
              src="/logo/buildforge-icon-dark.png"
              alt="BuildForge"
              width={216}
              height={220}
              className="bf-logo-dark-asset h-7 w-auto"
            />
            <Image
              src="/logo/buildforge-icon-light.png"
              alt="BuildForge"
              width={194}
              height={195}
              className="bf-logo-light-asset h-7 w-auto"
            />
            <span className="font-display font-semibold ml-2">BuildForge</span>
          </div>
          <p className="text-sm text-[var(--bf-muted)] max-w-xs">Build smarter. Game better. Compatibility-checked PC builds, gaming performance estimates, and hardware comparisons — grounded in real data.</p>
        </div>
        <div>
          <h3 className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-3">Tools</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/builder" className="text-[var(--bf-muted)] hover:text-[var(--bf-text)]">PC Builder</Link></li>
            <li><Link href="/check-pc" className="text-[var(--bf-muted)] hover:text-[var(--bf-text)]">Check My PC</Link></li>
            <li><Link href="/fps" className="text-[var(--bf-muted)] hover:text-[var(--bf-text)]">FPS Estimator</Link></li>
            <li><Link href="/bottleneck" className="text-[var(--bf-muted)] hover:text-[var(--bf-text)]">Bottleneck Analyzer</Link></li>
            <li><Link href="/upgrade" className="text-[var(--bf-muted)] hover:text-[var(--bf-text)]">Upgrade Advisor</Link></li>
            <li><Link href="/compare" className="text-[var(--bf-muted)] hover:text-[var(--bf-text)]">Compare Hardware</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-3">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="text-[var(--bf-muted)] hover:text-[var(--bf-text)]">About</Link></li>
            <li><Link href="/guides" className="text-[var(--bf-muted)] hover:text-[var(--bf-text)]">Guides</Link></li>
            <li><Link href="/methodology" className="text-[var(--bf-muted)] hover:text-[var(--bf-text)]">Methodology</Link></li>
            <li><Link href="/contact" className="text-[var(--bf-muted)] hover:text-[var(--bf-text)]">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-3">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/privacy" className="text-[var(--bf-muted)] hover:text-[var(--bf-text)]">Privacy Policy</Link></li>
            <li><Link href="/terms" className="text-[var(--bf-muted)] hover:text-[var(--bf-text)]">Terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--bf-border)] py-6 text-center text-xs text-[var(--bf-muted-2)]">
        © {new Date().getFullYear()} BuildForge. Performance figures are estimates. See our <Link href="/methodology" className="underline hover:text-[var(--bf-muted)]">methodology</Link>.
      </div>
    </footer>
  );
}
