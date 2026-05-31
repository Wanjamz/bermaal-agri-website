import Image from "next/image";
import Link from "next/link";
import styles from "./about.module.css";

export const metadata = {
  title: "About Us | Bermaal Seed & Agri-Business Ltd",
};

export default function AboutPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <span className={styles.label}>ABOUT US</span>
          <h1 className="text-4xl" style={{ color: "var(--color-primary)", marginBottom: "24px" }}>A Team United by a Vision</h1>
          <p className="text-xl" style={{ color: "var(--color-bark)", maxWidth: "800px" }}>
            Bermaal Seed & Agri-Business Ltd was founded by a group of agricultural experts and enthusiasts based in Baidoa, Somalia, with a shared passion for transforming how farming works in the region. We believe that when farmers thrive, communities thrive — and that sustainable agriculture is the foundation of Somalia's food security and economic future.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: "var(--color-sand)" }}>
        <div className="container">
          <div className={styles.grid2}>
            <div className={styles.card}>
              <h2 className="text-3xl" style={{ marginBottom: "16px" }}>Our Mission</h2>
              <p className="text-lg">
                To advance agricultural practices and community development in Somalia by providing smallholder farmers and rural communities with access to quality inputs, modern techniques, and the knowledge to use them effectively.
              </p>
            </div>
            <div className={styles.card}>
              <h2 className="text-3xl" style={{ marginBottom: "16px" }}>Our Vision</h2>
              <p className="text-lg">
                A Somalia where every farming family has the tools, skills, and support to grow food reliably, build economic security, and care for the land they depend on.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className={styles.split}>
            <div>
              <span className={styles.label}>COMMUNITY HUB</span>
              <h2 className="text-4xl" style={{ marginBottom: "24px" }}>More Than a Business</h2>
              <p className="text-lg" style={{ marginBottom: "24px", color: "var(--color-muted)" }}>
                We are a community hub. We collaborate closely with local farmers, schools, and other stakeholders to ensure that our initiatives are inclusive and beneficial to all.
              </p>
              <p className="text-lg" style={{ color: "var(--color-muted)" }}>
                Our efforts are particularly focused on empowering underserved communities and promoting equality within the agricultural sector.
              </p>
            </div>
            <div className={styles.imageContainer}>
              <Image src="/about_image.png" alt="Bermaal Community" fill style={{ objectFit: "cover", borderRadius: "var(--radius-card)" }} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
