import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import ServiceCard from "@/components/ServiceCard";
import ImpactCard from "@/components/ImpactCard";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <Image src="/hero_bg.png" alt="Somali farmers in the field" fill style={{ objectFit: "cover" }} priority />
          <div className={styles.heroOverlay}></div>
        </div>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroText}>
            <h1 className="text-hero" style={{ color: "var(--color-white)" }}>Growing Somalia's Future, One Seed at a Time</h1>
            <p className="text-xl" style={{ color: "var(--color-sand)", marginTop: "24px", marginBottom: "40px" }}>
              Bermaal Seed & Agri-Business Ltd brings modern, climate-smart agriculture to the Bay and Bakool regions of Somalia — empowering farmers, strengthening food security, and building resilient communities.
            </p>
            <div className={styles.heroActions}>
              <Link href="/services" className="button-primary">Explore Our Work</Link>
              <Link href="/get-involved" className="button-outline">Get Involved</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Numbers Bar */}
      <section className={styles.impactNumbers}>
        <div className="container">
          <div className={styles.impactGrid}>
            <div className={styles.impactStat}>
              <div className={styles.statValue}>6</div>
              <div className={styles.statLabel}>Core Programs</div>
            </div>
            <div className={styles.impactStat}>
              <div className={styles.statValue}>Hundreds</div>
              <div className={styles.statLabel}>Farmers & Community Members Trained</div>
            </div>
            <div className={styles.impactStat}>
              <div className={styles.statValue}>Bay & Bakool</div>
              <div className={styles.statLabel}>Regions Served</div>
            </div>
            <div className={styles.impactStat}>
              <div className={styles.statValue}>2 Provinces</div>
              <div className={styles.statLabel}>Geographic Reach Across Somalia</div>
            </div>
          </div>
        </div>
      </section>

      <div className="leaf-arc"></div>

      {/* What We Do Preview */}
      <section className="section-padding" style={{ backgroundColor: "var(--color-white)" }}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.label}>WHAT WE DO</span>
            <h2>Climate-Smart Agriculture for a Resilient Somalia</h2>
            <p className="text-lg">We work across the full agricultural chain — from seed to sale — providing farmers, schools, and communities with the tools, knowledge, and support they need to grow.</p>
          </div>

          <div className={styles.servicesGrid}>
            <ServiceCard 
              image="/service_seeds.png"
              title="Seed Supply & Distribution" 
              description="High-quality, locally adapted seeds delivered to farmers across Bay and Bakool."
            />
            <ServiceCard 
              image="/service_education.png"
              title="Educational Programs" 
              description="Training workshops and field schools that build lasting agricultural knowledge."
            />
            <ServiceCard 
              image="/service_greenhouse.png"
              title="Greenhouse Kits" 
              description="Affordable, climate-resilient greenhouse systems for year-round food production."
            />
            <ServiceCard 
              image="/service_fertilizer.png"
              title="Fertilizers" 
              description="Organic and blended fertilizers that improve soil health without harming the environment."
            />
            <ServiceCard 
              image="/service_irrigation.png"
              title="Irrigation Solutions" 
              description="Efficient water management systems designed for Somalia's arid conditions."
            />
            <ServiceCard 
              image="/service_community.png"
              title="Community Outreach" 
              description="Grassroots engagement with farmers, schools, and local leaders."
            />
          </div>
          
          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <Link href="/services" className="button-secondary">See All Our Programs</Link>
          </div>
        </div>
      </section>

      {/* About Us Snapshot */}
      <section className="section-padding" style={{ backgroundColor: "var(--color-sand)" }}>
        <div className={`container ${styles.splitSection}`}>
          <div className={styles.splitContent}>
            <span className={styles.label}>ABOUT US</span>
            <h2>Rooted in Baidoa. Growing Across Somalia.</h2>
            <p className="text-lg" style={{ marginBottom: "32px" }}>
              We are a team of agricultural experts and community advocates based in Baidoa, Somalia. Our mission is to revolutionise agriculture in the region by promoting sustainable, innovative farming techniques that work for smallholder farmers. 
            </p>
            <p className="text-base" style={{ marginBottom: "40px", color: "var(--color-muted)" }}>
              We are more than a business — we are a community hub, collaborating with local farmers, schools, and partners to ensure no one is left behind.
            </p>
            <Link href="/about" className="button-primary">Learn Our Story</Link>
          </div>
          <div className={styles.splitImageContainer}>
            <div className={styles.imageWrapper}>
              <Image src="/about_image.png" alt="Bermaal team of experts" fill style={{ objectFit: "cover" }} />
            </div>
            <div className={styles.imageAccent}></div>
          </div>
        </div>
      </section>

      {/* Our Impact Teaser */}
      <section className="section-padding">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.label}>OUR IMPACT</span>
            <h2>Changing Lives Through Agriculture</h2>
            <p className="text-lg">Our work reaches far beyond the field. From improving crop yields to building economic resilience, every program we run is designed to create lasting, generational change across Southern Somalia.</p>
          </div>

          <div className={styles.impactGrid4}>
            <ImpactCard 
              number="01"
              title="Enhanced Agricultural Productivity"
              description="Better seeds and modern techniques mean more food and better incomes for local farming families."
            />
            <ImpactCard 
              number="02"
              title="Education & Empowerment"
              description="Hundreds of farmers and students have gained the skills to farm smarter and manage their land more sustainably."
            />
            <ImpactCard 
              number="03"
              title="Environmental Sustainability"
              description="From organic fertilizers to efficient irrigation, we protect Somalia's land for generations ahead."
            />
            <ImpactCard 
              number="04"
              title="Economic Development"
              description="Stronger farms mean stronger local economies and more stable communities."
            />
          </div>

          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <Link href="/impact" className="button-secondary">Read More About Our Impact</Link>
          </div>
        </div>
      </section>

      {/* Get Involved CTA Banner */}
      <section className={`${styles.ctaBanner} dot-pattern`}>
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className={styles.ctaContent}>
            <h2 style={{ color: "var(--color-white)" }}>Be Part of the Solution</h2>
            <p className="text-xl" style={{ color: "var(--color-sand)", marginTop: "16px", marginBottom: "40px" }}>
              Whether you're a donor, corporate partner, volunteer, or farmer — there's a place for you in the Bermaal community. Together, we're building a sustainable future for Somalia's agricultural heartland.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/get-involved" className="button-secondary">Partner With Us</Link>
              <Link href="/get-involved" className="button-outline">Donate</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
