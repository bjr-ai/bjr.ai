import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import styles from "./case-study.module.css";

const title = "Calendar Availability Case Study";
const description = "How I built a small Mac app that combines busy time from five calendars into one private Google calendar.";
const images = ["/case-studies/calendar-availability/preview.png"];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work/calendar-availability" },
  openGraph: {
    title, description, images,
    url: "https://www.bjr.ai/work/calendar-availability",
  },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function CalendarAvailabilityCaseStudy() {
  return (
    <>
      <Header />
      <main id="main" className={styles.study}>
        <section className={`section ${styles.hero}`} aria-labelledby="title">
          <div className="container">
            <Link className={`mono btn-text ${styles.back}`} href="/#work">← Back to Work</Link>
            <p className="eyebrow">Case study 002 · Personal project</p>
            <h1 id="title">One calendar for when I’m busy.</h1>
            <p className={styles.lede}>My appointments live across iCloud, Exchange, and Google. I wanted one place to see when I was busy and a way to keep appointment details private. I built Calendar Availability, a small Mac app that turns five calendars into one private Google calendar of Busy blocks.</p>
          </div>
        </section>

        <section className="section" aria-labelledby="busy-heading">
          <div className="container">
            <h2 id="busy-heading">What goes across</h2>
            <p className={styles.sectionCopy}>The app keeps the start, end, and availability of each appointment on the Mac, then merges overlapping busy time. When I approve a preview, Google gets a time range with the title <strong>Busy</strong>. The calendar I started with still holds the appointment details.</p>
            <figure className={styles.example}>
              <figcaption className="eyebrow">Fictional example</figcaption>
              <div className={styles.timeRow}>
                <div className={styles.timeLabel}><strong>iCloud</strong><span className="mono">9:30–10:15 a.m.</span></div>
                <div className={styles.timeTrack} aria-hidden="true"><span className={styles.timeBlock}></span></div>
              </div>
              <div className={styles.timeRow}>
                <div className={styles.timeLabel}><strong>Exchange</strong><span className="mono">10:00–11:00 a.m.</span></div>
                <div className={styles.timeTrack} aria-hidden="true"><span className={styles.timeBlock}></span></div>
              </div>
              <div className={`${styles.timeRow} ${styles.output}`}>
                <div className={styles.timeLabel}><strong>Busy in Google</strong><span className="mono">9:30–11:00 a.m.</span></div>
                <div className={styles.timeTrack} aria-hidden="true"><span className={styles.timeBlock}></span></div>
              </div>
            </figure>
          </div>
        </section>

        <section className="section" aria-labelledby="preview-heading">
          <div className="container">
            <h2 id="preview-heading">The preview earns its keep</h2>
            <p className={styles.sectionCopy}>The window shows what will be added, removed, or kept. I can check the times before I sync, and the app only removes Busy blocks it can verify it created.</p>
            <p className={styles.sectionCopy}>The first version hid <strong>Review Sync</strong> when there were zero changes. I went looking for the button after a successful sync. Now it stays visible and disabled, and the window says <strong>All caught up</strong>.</p>
            <figure className={styles.windowCapture}>
              <Image src="/case-studies/calendar-availability/preview.png" width="1420" height="1280" sizes="(max-width: 780px) 100vw, 700px"
                alt="Calendar Availability Mac window with fictional Busy blocks grouped by day, two additions, one removal, and one unchanged block." />
              <figcaption>The Mac app with fictional calendar data. <a className={styles.textLink} href="/case-studies/calendar-availability/caught-up.png">See the caught-up view</a>.</figcaption>
            </figure>
          </div>
        </section>

        <section className="section" aria-labelledby="proof-heading">
          <div className="container">
            <h2 id="proof-heading">What I checked</h2>
            <p className={styles.sectionCopy}>I built this with Codex in small steps. I started with fictional overlaps, read one day from my Mac, then tried one disposable Busy block on a private Google calendar. With the Mac app in place, I compared the blocks it had saved with what Google showed. I also added, moved, and removed a test appointment to see whether the old block cleared when it should.</p>
            <div className={styles.proof}>
              <div className={styles.proofItem}><span className={styles.proofValue}>5</span><span className={styles.proofLabel}>source calendars</span><span className={styles.proofNote}>Read across iCloud, Exchange, and Google.</span></div>
              <div className={styles.proofItem}><span className={styles.proofValue}>20</span><span className={styles.proofLabel}>Busy blocks matched</span><span className={styles.proofNote}>Every block matched in one live comparison with Google Calendar.</span></div>
              <div className={styles.proofItem}><span className={styles.proofValue}>0</span><span className={styles.proofLabel}>changes on repeat preview</span><span className={styles.proofNote}>The app found nothing to add or remove after syncing.</span></div>
            </div>
          </div>
        </section>

        <section id="demo" className="section" aria-labelledby="visitor-heading">
          <div className="container">
            <h2 id="visitor-heading">What a visitor could see</h2>
            <p className={styles.sectionCopy}>I’d like to be able to send someone a link and let them find a time that works. This demo shows what that could look like on a page, using fictional open hours.</p>
            <iframe className={styles.availabilityEmbed} src="/case-studies/calendar-availability/availability-demo.html" title="BJ’s availability demonstration"
              loading="lazy" sandbox="allow-scripts"></iframe>
          </div>
        </section>

        <section className="section" aria-labelledby="limits-heading">
          <div className="container">
            <h2 id="limits-heading">Where I left it</h2>
            <p className={styles.sectionCopy}>It’s a personal utility I run by hand on my Mac. The preview reflects what Apple Calendar has already synced to the machine. Busy times can reveal a routine, so the Google test calendar stays private.</p>
            <h3 className={`eyebrow ${styles.roadmapHeading}`} id="roadmap-heading">What I’d build next</h3>
            <ul className={styles.roadmap} role="list" aria-labelledby="roadmap-heading">
              <li><strong>Automatic sync</strong><span>I’m exploring whether a background job can read all five calendars and keep the Busy blocks current while my Mac sleeps.</span></li>
              <li><strong>Fresher availability</strong><span>The window now shows the last sync. I’d like it to flag when a calendar falls behind, especially before anyone relies on a shared view.</span></li>
              <li><strong>A link to find time</strong><span>A simple page people can use to request a time. Booking can come later, once I trust the availability behind it.</span></li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
