import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        <div className={styles.brand}>
          <h2 className="text-2xl" style={{color: "var(--color-white)"}}>Bermaal</h2>
          <p className="text-sm">Cultivating Somalia&apos;s Agricultural Future</p>
        </div>
        
        <div className={styles.links}>
          <h3 className="text-lg" style={{color: "var(--color-white)", marginBottom: "16px"}}>Quick Links</h3>
          <Link href="/about">About Us</Link>
          <Link href="/services">What We Do</Link>
          <Link href="/impact">Our Impact</Link>
          <Link href="/team">Our Team</Link>
          <Link href="/get-involved">Get Involved</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className={styles.contact}>
          <h3 className="text-lg" style={{color: "var(--color-white)", marginBottom: "16px"}}>Contact Us</h3>
          <p>📍 Bay and Bakool, Somalia</p>
          <p>📞 +252 770 440000 / 770 330000</p>
          <p>🌐 bermaalagribiz.com</p>
          <p>✉️ bermaalagribiz@gmail.com</p>
        </div>
      </div>
      <div className={styles.bottomBar}>
        <div className="container">
          <p className="text-xs">© 2026 Bermaal Seed & Agri-Business Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
