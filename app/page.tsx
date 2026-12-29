import Loader from "@/components/Loader";
import Story from "@/components/Story";
import KrishnaArch from "@/components/KrishnaArch";
import Words from "@/components/Words";
import Picture from "@/components/Picture";
import MasterPlan from "@/components/MasterPlan";
import BrajMap from "@/components/BrajMap";
import Amenities from "@/components/Amenities";
import VisitForm from "@/components/VisitForm";
import { projects, site, stats } from "@/lib/site";

export default function Home() {
  return (
    <main>
      <Loader />
      <Story />

      <section className="section about" id="story">
        <div className="container about-row">
          <KrishnaArch />
          <div className="about-text">
            <h2 data-scrub><Words>Some Places You Visit. Others Become a Part of Your Life.</Words></h2>
            <p className="lead" data-reveal>Laadli Group develops thoughtfully planned residential plotted townships and apartment projects, bringing together spiritual heritage, modern infrastructure and long-term value.</p>
            <dl className="numbers" data-reveal>
              {stats.map(([v, l]) => <div key={l}><dt>{l}</dt><dd data-count>{v}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className="section projects" id="projects">
        <div className="container">
          <div className="head-row">
            <h2 data-scrub><Words>Where Would You Like to Put Down Roots?</Words></h2>
            <p>View all projects</p>
          </div>
          <div className="scroll-cue" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12l7 7 7-7" /></svg></div>
          <div className="cards">
            {projects.map((p) => (
              <article className="card" key={p.name} data-scrub>
                <a className="card-pic-link" href={`/${p.name.toLowerCase().replace(" ", "-")}/`} aria-label={`Open ${p.name}`}><div className="arch card-pic"><Picture name={p.image} alt={p.alt} sizes="(max-width: 767px) 100vw, 405px" /></div></a>
                <div>
                  <h3>{p.name}</h3>
                  <p className="card-type">{p.type}</p>
                  <p>{p.text}</p>
                </div>
                <a className="link" href={p.href} data-community={p.name}>{p.link}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <MasterPlan />

      <section className="section amenities" id="amenities">
        <div className="container">
          <div className="head-row">
            <h2 data-scrub><Words>{"Because Life Happens\nBeyond Your Plot, Too"}</Words></h2>
            <p className="amenities-note"><span className="for-mouse">Hover over a panel to open it.</span><span className="for-touch">Tap a panel to open it.</span> Each one leads to photos and details.</p>
          </div>
          <Amenities />
        </div>
      </section>

      <section className="location" id="location" data-pan>
        <img className="location-sky" src="/art/sky.webp" alt="" loading="lazy" />
        <img className="location-grove" src="/art/grove.webp" alt="" loading="lazy" />
        <BrajMap />
      </section>

      <section className="visit" id="visit" data-pan>
        <Picture className="visit-bg" name="night" alt="" />
        <div className="container visit-row">
          <div className="visit-text">
            <h2 data-scrub><Words>See the Land. Picture What Comes Next.</Words></h2>
            <p>Explore the project site, understand the planned development and let our team guide you through the available options.</p>
            <a className="visit-phone" href={site.phone.href}>{site.phone.display}</a>
            <a className="visit-email" href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <VisitForm />
        </div>
      </section>
    </main>
  );
}
