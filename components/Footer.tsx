import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cols">
          <div className="footer-brand"><p>Laadli Group</p><p>Where dreams come home</p></div>
          <div><h3>Corporate office</h3><p>Near Omaxe Eternity,</p><p>Vrindavan, Uttar Pradesh 281121</p></div>
          <div><h3>Noida office</h3><p>2B, Tapasya Corp Heights, Sector 126,</p><p>Noida, Uttar Pradesh 201313</p></div>
          <nav aria-label="Projects">
            <h3>Projects</h3>
            <a href="/laadli-govindvan/">Laadli Govindvan</a>
            <a href="/laadli-shyamavan/">Laadli Shyamavan</a>
            <a href="/laadli-radhavan/">Laadli Radhavan</a>
          </nav>
          <nav aria-label="Company">
            <h3>Company</h3>
            <a href="/about-us/">About us</a>
            <a href="/news-and-media/">News and media</a>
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
