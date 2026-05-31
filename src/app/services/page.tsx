import styles from "./services.module.css";
import ServiceCard from "@/components/ServiceCard";

export const metadata = {
  title: "What We Do | Bermaal Seed & Agri-Business Ltd",
};

export default function ServicesPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1 className="text-hero" style={{ color: "var(--color-primary)", marginBottom: "24px" }}>What We Do</h1>
          <p className="text-2xl" style={{ color: "var(--color-muted)", maxWidth: "800px" }}>
            Six programs. One mission: a better agricultural future for Somalia.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: "var(--color-sand)" }}>
        <div className="container">
          <div className={styles.grid}>
            <ServiceCard 
              image="/service_seeds.png"
              title="1. Seed Supply & Distribution" 
              description="We source and distribute high-quality, locally adapted seeds to farmers across Bay and Bakool. Our seed selection process prioritises varieties suited to Somalia's climate — drought-tolerant, high-yield, and appropriate for smallholder farming conditions. We ensure farmers have access to inputs that work, at prices they can afford."
            />
            <ServiceCard 
              image="/service_education.png"
              title="2. Educational Programs" 
              description="Knowledge is the most durable input we can provide. Our training programs cover sustainable farming techniques, soil management, water conservation, and business skills for farmers. We run field schools, community workshops, and partnerships with local institutions to build a new generation of skilled Somali farmers."
            />
            <ServiceCard 
              image="/service_greenhouse.png"
              title="3. Greenhouse Kits" 
              description="We supply and install affordable greenhouse systems designed for Somalia's climate. Greenhouses extend the growing season, protect crops from harsh weather, and allow farmers to grow high-value vegetables year-round. We provide training alongside every kit so farmers can get the most from their investment."
            />
            <ServiceCard 
              image="/service_fertilizer.png"
              title="4. Fertilizers" 
              description="Healthy soil produces healthy food. We supply a range of fertilizers — including organic options — that improve soil fertility without damaging the long-term health of the land. Our agronomists advise farmers on the right fertilizer strategy for their crops and conditions."
            />
            <ServiceCard 
              image="/service_irrigation.png"
              title="5. Irrigation Solutions" 
              description="Water is Somalia's most precious agricultural resource. We design and install efficient irrigation systems that help farmers make the most of every drop — from simple drip systems for smallholders to larger gravity-fed setups for community farms."
            />
            <ServiceCard 
              image="/service_community.png"
              title="6. Community Outreach" 
              description="Agriculture thrives when communities are strong. We work directly with local farmers, schools, women's groups, and community leaders to ensure our programs reach those who need them most. From community garden projects to awareness campaigns on climate-smart practices, we build the social infrastructure that makes agriculture sustainable."
            />
          </div>
        </div>
      </section>
    </>
  );
}
