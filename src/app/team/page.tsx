import styles from "./team.module.css";

export const metadata = {
  title: "Our Team | Bermaal Seed & Agri-Business Ltd",
};

export default function TeamPage() {
  const team = [
    { name: "Mohamed Adan Ali", title: "Chairman" },
    { name: "Mohamed Sheik Hussune", title: "Vice Chairman" },
    { name: "Adan Ali Ibrahim", title: "Marketing & Sales" },
    { name: "Said Sheik Abdullahi", title: "Finance Officer" },
    { name: "Zakariye Hassan Ibrahim", title: "Product Seller" },
    { name: "Ibrahim Kerow Abdi", title: "Board Member" },
  ];

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1 className="text-hero" style={{ color: "var(--color-primary)", marginBottom: "24px" }}>Our Team</h1>
          <p className="text-2xl" style={{ color: "var(--color-muted)", maxWidth: "800px" }}>
            The people driving Somalia's agricultural transformation.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: "var(--color-sand)" }}>
        <div className="container">
          <div className={styles.grid}>
            {team.map((member, i) => (
              <div key={i} className={styles.card}>
                <div className={styles.avatarPlaceholder}></div>
                <h3 className="text-xl" style={{ marginBottom: "8px" }}>{member.name}</h3>
                <p className="text-base" style={{ color: "var(--color-primary-light)", fontWeight: "600" }}>{member.title}</p>
                <p className="text-sm" style={{ marginTop: "16px", color: "var(--color-muted)" }}>
                  Passionate agricultural professional dedicated to the growth of Bermaal's community initiatives.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
