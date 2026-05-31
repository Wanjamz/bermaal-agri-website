import styles from "./ImpactCard.module.css";

interface ImpactCardProps {
  number: string;
  title: string;
  description: string;
}

export default function ImpactCard({ number, title, description }: ImpactCardProps) {
  return (
    <div className={`${styles.card} hover-lift`}>
      <div className={styles.numberBadge}>{number}</div>
      <h3 className="text-xl" style={{ marginBottom: "8px" }}>{title}</h3>
      <p className="text-base" style={{ color: "var(--color-muted)" }}>{description}</p>
    </div>
  );
}
