import Link from "next/link";
import { Wordmark } from "./Brand";
import { Icon, WhatsAppGlyph } from "./Icon";
import { branches } from "@/lib/data";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Wordmark />
            <p className="muted body-measure" style={{ marginTop: 20, fontSize: 15 }}>
              Swimming for children aged 3 to 12. Three pools in Kuwait. Built for the water.
            </p>
          </div>
          <div>
            <h4>Academy</h4>
            <ul>
              <li><Link href="/#programs">Programs</Link></li>
              <li><Link href="/#seasons">Seasons</Link></li>
              <li><Link href="/#coaches">Coaches</Link></li>
              <li><Link href="/enroll">Enroll</Link></li>
            </ul>
          </div>
          <div>
            <h4>Branches</h4>
            <ul>
              {branches.map((b) => (
                <li key={b.name}>
                  <Link href="/#branches">{b.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+96500000000" dir="ltr">+965 0000 0000</a></li>
              <li>
                <a href="#" style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
                  <Icon name="instagram" size={18} /> Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <span>© 2026 Elite Swim Academy · Kuwait</span>
          <span>Safety first, technique second and joy always.</span>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a className="fab" href="#" aria-label="Message us on WhatsApp">
      <WhatsAppGlyph />
    </a>
  );
}
