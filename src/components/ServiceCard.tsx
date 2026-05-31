import styles from "./ServiceCard.module.css";
import Image from "next/image";

interface ServiceCardProps {
  title: string;
  description: string;
  image?: string;
}

export default function ServiceCard({ title, description, image }: ServiceCardProps) {
  return (
    <div className={`${styles.card} hover-lift`}>
      {image && (
        <div className={styles.imageContainer}>
          <Image src={image} alt={title} fill style={{ objectFit: "cover" }} />
        </div>
      )}
      <div className={styles.content}>
        <h3 className="text-xl" style={{ marginBottom: "8px" }}>{title}</h3>
        <p className="text-base" style={{ color: "var(--color-muted)" }}>{description}</p>
      </div>
    </div>
  );
}
