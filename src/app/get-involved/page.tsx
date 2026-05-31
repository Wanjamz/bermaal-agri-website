import Link from "next/link";
import styles from "./get-involved.module.css";

export const metadata = {
  title: "Get Involved | Bermaal Seed & Agri-Business Ltd",
};

export default function GetInvolvedPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1 className="text-hero" style={{ color: "var(--color-primary)", marginBottom: "24px" }}>Get Involved</h1>
          <p className="text-2xl" style={{ color: "var(--color-muted)", maxWidth: "800px" }}>
            Bermaal Seed and Agri-Business Group invites you to become an integral part of our mission to transform agriculture in Somalia.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: "var(--color-sand)" }}>
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.card}>
              <div className={styles.number}>01</div>
              <h2 className="text-2xl" style={{ marginBottom: "16px" }}>Volunteer</h2>
              <p className="text-lg" style={{ marginBottom: "24px", color: "var(--color-muted)" }}>
                Participate in our community garden projects or help facilitate educational workshops. A meaningful way to give back while gaining hands-on experience in sustainable agriculture in Somalia.
              </p>
              <Link href="/contact" className="button-outline" style={{ color: "var(--color-primary)", borderColor: "var(--color-primary)" }}>Apply to Volunteer</Link>
            </div>

            <div className={styles.card}>
              <div className={styles.number}>02</div>
              <h2 className="text-2xl" style={{ marginBottom: "16px" }}>Educational Workshops</h2>
              <p className="text-lg" style={{ marginBottom: "24px", color: "var(--color-muted)" }}>
                Enroll in our training programs designed for farmers, students, and anyone interested in sustainable farming practices. Practical, grounded in local conditions, and open to all.
              </p>
              <Link href="/contact" className="button-outline" style={{ color: "var(--color-primary)", borderColor: "var(--color-primary)" }}>View Upcoming Workshops</Link>
            </div>

            <div className={styles.card}>
              <div className={styles.number}>03</div>
              <h2 className="text-2xl" style={{ marginBottom: "16px" }}>Sponsorship & Partnerships</h2>
              <p className="text-lg" style={{ marginBottom: "24px", color: "var(--color-muted)" }}>
                Collaborate with us as a corporate partner or institutional sponsor. Your support helps expand our programs and reach more communities across Bay and Bakool.
              </p>
              <Link href="/contact" className="button-outline" style={{ color: "var(--color-primary)", borderColor: "var(--color-primary)" }}>Become a Partner</Link>
            </div>

            <div className={styles.card}>
              <div className={styles.number}>04</div>
              <h2 className="text-2xl" style={{ marginBottom: "16px" }}>Donate</h2>
              <p className="text-lg" style={{ marginBottom: "24px", color: "var(--color-muted)" }}>
                Donations fund new projects, purchase materials for community gardens, and provide scholarships for agricultural education.
              </p>
              <Link href="/contact" className="button-outline" style={{ color: "var(--color-primary)", borderColor: "var(--color-primary)" }}>Make a Donation</Link>
            </div>
          </div>
          
          <div style={{ textAlign: "center", marginTop: "64px" }}>
            <h3 className="text-3xl" style={{ color: "var(--color-primary)" }}>Together, let's create a sustainable future for generations to come.</h3>
          </div>
        </div>
      </section>
    </>
  );
}
