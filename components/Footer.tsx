import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/lib/site";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cols">
          <div className="footer-brand" style={at(0)}><p>Laadli Group</p><p>Where dreams come home</p></div>
          <div style={at(1)}><h3>Corporate Office</h3><p>Near Omaxe Eternity,</p><p>Vrindavan, Uttar Pradesh 281121</p></div>
          <div style={at(2)}><h3>Noida Office</h3><p>2B, Tapasya Corp Heights, Sector 126,</p><p>Noida, Uttar Pradesh 201313</p></div>
          <nav aria-label="Projects" style={at(3)}>
            <h3>Projects</h3>
            <a href="/laadli-govindvan/">Laadli Govindvan</a>
            <a href="/laadli-shyamavan/">Laadli Shyamavan</a>
            <a href="/laadli-radhavan/">Laadli Radhavan</a>
          </nav>
          <nav aria-label="Company" style={at(4)}>
            <h3>Company</h3>
            <a href="/about-us/">About Us</a>
            <a href="/careers/">Careers</a>
            <a href="/contact/">Contact</a>
          </nav>
        </div>
        <div className="footer-legal">
          <p>© 2026 {site.legalName}. Images are artistic renderings and plans are subject to change.</p>
          <nav aria-label="Legal"><Link href="/privacy-policy/">Privacy policy</Link><Link href="/terms-of-use/">Terms of use</Link><Link href="/disclaimer/">Disclaimer</Link></nav>
        </div>
      </div>
    </footer>
  );
}
