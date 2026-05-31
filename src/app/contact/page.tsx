import styles from "./contact.module.css";

export const metadata = {
  title: "Contact Us | Bermaal Seed & Agri-Business Ltd",
};

export default function ContactPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1 className="text-hero" style={{ color: "var(--color-primary)", marginBottom: "24px" }}>Get in Touch</h1>
          <p className="text-2xl" style={{ color: "var(--color-muted)", maxWidth: "800px" }}>
            Whether you're a farmer, a partner, or someone who wants to support our work — we'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: "var(--color-sand)" }}>
        <div className={`container ${styles.split}`}>
          <div className={styles.contactDetails}>
            <h2 className="text-3xl" style={{ marginBottom: "32px" }}>Contact Information</h2>
            
            <div className={styles.detailItem}>
              <div className={styles.icon}>📍</div>
              <div>
                <p className="text-lg" style={{ fontWeight: "600" }}>Location</p>
                <p className="text-base" style={{ color: "var(--color-muted)" }}>Bay and Bakool Region, Baidoa, Somalia</p>
              </div>
            </div>

            <div className={styles.detailItem}>
              <div className={styles.icon}>📞</div>
              <div>
                <p className="text-lg" style={{ fontWeight: "600" }}>Phone</p>
                <p className="text-base" style={{ color: "var(--color-muted)" }}>+252 770 440000<br/>+252 770 330000</p>
              </div>
            </div>

            <div className={styles.detailItem}>
              <div className={styles.icon}>✉️</div>
              <div>
                <p className="text-lg" style={{ fontWeight: "600" }}>Email</p>
                <p className="text-base" style={{ color: "var(--color-muted)" }}>bermaalagribiz@gmail.com</p>
              </div>
            </div>

            <div className={styles.detailItem}>
              <div className={styles.icon}>🌐</div>
              <div>
                <p className="text-lg" style={{ fontWeight: "600" }}>Website</p>
                <p className="text-base" style={{ color: "var(--color-muted)" }}>bermaalagribiz.com</p>
              </div>
            </div>
          </div>

          <div className={styles.contactForm}>
            <form className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Full Name *</label>
                <input type="text" id="name" name="name" required />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address *</label>
                <input type="email" id="email" name="email" required />
              </div>

              <div className={styles.formGroupRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="org">Organisation</label>
                  <input type="text" id="org" name="org" />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="reason">Reason for Contact</label>
                <select id="reason" name="reason">
                  <option value="general">General Enquiry</option>
                  <option value="volunteer">Volunteering</option>
                  <option value="partner">Partnership</option>
                  <option value="donate">Donation</option>
                  <option value="workshop">Workshop Enquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Message *</label>
                <textarea id="message" name="message" rows={5} required></textarea>
              </div>

              <button type="submit" className="button-primary" style={{ width: "100%" }}>Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
