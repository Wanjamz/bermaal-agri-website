import styles from "./impact.module.css";

export const metadata = {
  title: "Our Impact | Bermaal Seed & Agri-Business Ltd",
};

export default function ImpactPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1 className="text-hero" style={{ color: "var(--color-primary)", marginBottom: "24px" }}>Our Impact</h1>
          <p className="text-2xl" style={{ color: "var(--color-muted)", maxWidth: "800px" }}>
            Since our founding, Bermaal Seed & Agri-Business Group has worked to change the agricultural landscape of Baidoa and the wider Bay and Bakool region.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: "var(--color-sand)" }}>
        <div className="container">
          <div className={styles.impactList}>
            <div className={styles.impactItem}>
              <div className={styles.number}>01</div>
              <div className={styles.content}>
                <h2 className="text-3xl" style={{ marginBottom: "16px" }}>Enhanced Agricultural Productivity</h2>
                <p className="text-lg">Our high-quality seeds and modern agricultural techniques have significantly increased crop yields, making farming more viable and profitable for local farmers. Higher productivity means more food on the table and more income in farmers' pockets — directly improving livelihoods and contributing to regional food security.</p>
              </div>
            </div>
            
            <div className={styles.impactItem}>
              <div className={styles.number}>02</div>
              <div className={styles.content}>
                <h2 className="text-3xl" style={{ marginBottom: "16px" }}>Education & Empowerment</h2>
                <p className="text-lg">Through comprehensive training programs, we have educated hundreds of farmers, students, and community members on sustainable agricultural practices. These programs provide people with the knowledge and skills to implement modern farming techniques and manage their resources more efficiently.</p>
              </div>
            </div>

            <div className={styles.impactItem}>
              <div className={styles.number}>03</div>
              <div className={styles.content}>
                <h2 className="text-3xl" style={{ marginBottom: "16px" }}>Environmental Sustainability</h2>
                <p className="text-lg">Our programs are built around practices that minimise environmental impact. By promoting organic fertilizers and implementing efficient irrigation systems, we help farmers care for the land as they farm it — preserving Somalia's natural resources and promoting biodiversity for generations to come.</p>
              </div>
            </div>

            <div className={styles.impactItem}>
              <div className={styles.number}>04</div>
              <div className={styles.content}>
                <h2 className="text-3xl" style={{ marginBottom: "16px" }}>Economic Development</h2>
                <p className="text-lg">Stronger farms build stronger economies. By improving agricultural productivity and connecting farmers to better inputs and knowledge, Bermaal has contributed to the economic stability of the Bay and Bakool region.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
