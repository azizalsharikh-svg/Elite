import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer, WhatsAppFab } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { WaterLines } from "@/components/Brand";
import { branches, coaches, kwd, programs, seasons, stats } from "@/lib/data";

const marqueeWords = ["Three pools", "One standard", "Safety first", "Joy always"];

export default function Home() {
  return (
    <>
      <Nav />

      <main>
        {/* Hero: black band, very large uppercase type */}
        <section className="hero">
          <div className="hero-media photo photo-water" aria-hidden="true">
            <WaterLines rows={7} />
          </div>
          <div className="wrap">
            <span className="label">Swim Academy · Kuwait</span>
            <h1 className="display-hero hero-title">
              <span>Built</span>
              <span>for the</span>
              <span>water.</span>
            </h1>
            <div className="hero-foot">
              <p className="lede">
                Swimming for children aged 3 to 12. Small groups, real coaches. Their first lap starts here.
              </p>
              <div className="hero-ctas">
                <Link href="/enroll" className="btn btn-primary">
                  Enroll now <Icon name="arrow" />
                </Link>
                <Link href="/#seasons" className="btn">
                  View seasons
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Marquee: every second phrase outlined, ✦ between */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...marqueeWords, ...marqueeWords].map((w, i) => (
              <div key={i} style={{ display: "flex", gap: 40 }}>
                <span className={i % 2 ? "outline-text" : undefined}>{w}</span>
                <span className="glyph">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* Programs: off band, ruled list */}
        <section id="programs" className="band light">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="label">Programs</span>
                <h2 className="heading-section">
                  Four groups.
                  <br />
                  One ladder.
                </h2>
              </div>
              <p className="muted">
                Every child is placed by a short assessment swim. They move up when they are ready, not when the term ends.
              </p>
            </div>

            <ul className="ruled-list">
              {programs.map((p) => (
                <li key={p.id}>
                  <Link href={`/enroll?program=${p.id}`} className="program">
                    <span className="program-age">{p.ages}</span>
                    <h3>{p.name}</h3>
                    <p className="muted">{p.blurb}</p>
                    <span className="program-price">from {kwd(p.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Stats: black band, ruled grid */}
        <section className="band tight">
          <div className="wrap">
            <div className="stats">
              {stats.map((s) => (
                <div className="stat" key={s.label}>
                  <div className="display-stat">{s.value}</div>
                  <div className="label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Seasons */}
        <section id="seasons" className="band">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="label">Seasons</span>
                <h2 className="heading-section">Pick a season.</h2>
              </div>
              <p className="muted">Eight weeks in winter and spring, twelve in summer. Two lessons a week.</p>
            </div>

            <ul className="ruled-list">
              {seasons.map((s) => (
                <li key={s.id}>
                  <Link href={s.open ? `/enroll?season=${s.id}` : "#seasons"} className="season">
                    <h3 className={s.open ? undefined : "outline-text"}>{s.name}</h3>
                    <div>
                      <div className="num">{s.dates}</div>
                      <div className="muted" style={{ fontSize: 15 }}>
                        {s.weeks}
                      </div>
                    </div>
                    {s.open ? (
                      <Icon name="arrow" className="season-arrow" />
                    ) : (
                      <span className="tag">Opens soon</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* About: white band, offset photos */}
        <section className="band white">
          <div className="wrap about">
            <div className="about-photos" aria-hidden="true">
              <div className="photo photo-water">
                <WaterLines rows={5} />
              </div>
              <div className="photo photo-water photo-mono">
                <WaterLines rows={4} />
              </div>
            </div>
            <div>
              <span className="label" style={{ marginBottom: 20 }}>
                About
              </span>
              <h2 className="heading-section" style={{ marginBottom: 28 }}>
                More than
                <br />
                lessons.
              </h2>
              <p className="lede muted">
                Safety first, technique second and joy always. Four swimmers to a coach, so every child is seen on every
                length.
              </p>
            </div>
          </div>
        </section>

        {/* Coaches: black band; portraits start mono, turn colour on hover */}
        <section id="coaches" className="band">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="label">Coaches</span>
                <h2 className="heading-section">In the water with them.</h2>
              </div>
              <p className="muted">Every coach is certified, first-aid trained and in the pool, not on the deck.</p>
            </div>
            <div className="coaches">
              {coaches.map((c) => (
                <article className="coach" key={c.name}>
                  <div className="coach-photo photo photo-water photo-mono">
                    <WaterLines rows={4} />
                  </div>
                  <h3>{c.name}</h3>
                  <p className="muted">{c.role}</p>
                  <p className="label" style={{ marginTop: 12 }}>
                    {c.years}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Branches: off band, ruled list + map */}
        <section id="branches" className="band light">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="label">Branches</span>
                <h2 className="heading-section">Three pools.</h2>
              </div>
              <p className="muted">Indoor, heated to 30°. Open every day of the week.</p>
            </div>
            <div className="branches">
              <ul className="ruled-list">
                {branches.map((b) => (
                  <li key={b.name} className="branch">
                    <h3>{b.name}</h3>
                    <p className="muted">{b.address}</p>
                    <p className="muted num">{b.hours}</p>
                    <a className="link" href="#">
                      Get directions <Icon name="arrow" size={16} />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="map" aria-label="Map of branches">
                <svg
                  viewBox="0 0 400 380"
                  preserveAspectRatio="none"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
                  aria-hidden="true"
                >
                  <path
                    d="M330 -10 C 300 80, 340 140, 260 200 S 230 320, 290 400"
                    stroke="var(--pool)"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
                {branches.map((b) => (
                  <span key={b.name} className="map-pin" style={{ left: b.x, top: b.y, color: "var(--white)" }}>
                    {b.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA band */}
        <section className="band cta-band">
          <div className="wrap">
            <span className="label" style={{ marginBottom: 24 }}>
              Winter enrollment is open
            </span>
            <h2 className="display-band">
              Who&apos;s
              <br />
              <span className="outline-text">swimming?</span>
            </h2>
            <Link href="/enroll" className="btn btn-primary">
              Enroll now <Icon name="arrow" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  );
}
