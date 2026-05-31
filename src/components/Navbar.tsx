"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <Image src="/logo.png" alt="Bermaal Logo" width={220} height={70} style={{ objectFit: "contain" }} priority />
        </Link>
        <div className={`${styles.navLinks} ${isOpen ? styles.open : ""}`}>
          <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
          <Link href="/services" onClick={() => setIsOpen(false)}>What We Do</Link>
          <Link href="/impact" onClick={() => setIsOpen(false)}>Our Impact</Link>
          <Link href="/get-involved" onClick={() => setIsOpen(false)}>Get Involved</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
        <div className={styles.actions}>
          <Link href="/get-involved" className="button-primary text-sm">Partner With Us</Link>
          <button className={styles.hamburger} onClick={() => setIsOpen(!isOpen)} aria-label="Toggle navigation">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              {isOpen ? (
                <path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z" />
              ) : (
                <path d="M3 18H21V16H3V18ZM3 13H21V11H3V13ZM3 6V8H21V6H3Z" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
