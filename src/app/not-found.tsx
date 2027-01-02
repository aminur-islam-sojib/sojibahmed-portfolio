import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FOOTER_WORK_LINKS } from "@/data/portfolio";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className={styles.wrapper}>
        <section className={styles.inner} aria-labelledby="not-found-title">
          <h1 className={styles.code} aria-label="404">
            404<span className={styles.period}>.</span>
          </h1>

          <div className={styles.gifWrap}>
            <span className={`${styles.floatEmoji} ${styles.eLeft}`} aria-hidden="true">
              ☕
            </span>
            <span className={`${styles.floatEmoji} ${styles.eRight}`} aria-hidden="true">
              🐛
            </span>
            <div className={styles.gifCard}>
              <img
                src="/images/lost-cat.gif"
                alt="Confused developer cat typing at a laptop with a 404 meow error"
                className={styles.gif}
                width={360}
                height={240}
              />
            </div>
          </div>

          <h2 id="not-found-title" className={styles.headline}>
            Nothing here. 🐾
          </h2>

          <p className={styles.copy}>Even the cat couldn&apos;t find this page.</p>

          <div className={styles.actions}>
            <Link className="btn k" href="/">
              ← Home
            </Link>
            <Link className="btn o" href="/#work">
              Work
            </Link>
          </div>

          <nav className={styles.quickLinks} aria-label="Case studies">
            <div className={styles.linkList}>
              {FOOTER_WORK_LINKS.map((project) => (
                <Link
                  key={project.href}
                  href={project.href}
                  className={styles.quickLink}
                >
                  {project.label}
                </Link>
              ))}
            </div>
          </nav>
        </section>
      </main>
      <Footer />
    </>
  );
}
