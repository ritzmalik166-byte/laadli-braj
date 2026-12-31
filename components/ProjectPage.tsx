import type { CSSProperties } from "react";
import { HeroFilm } from "./HeroFilm";
import { Walkthrough } from "./Walkthrough";
import Words from "./Words";
import { site } from "@/lib/site";
import type { ProjectPage as P } from "@/lib/projectPages";

const Img = ({ src, alt, className, still }: { src: string; alt: string; className?: string; still?: boolean }) => <img className={className} src={src} alt={alt} loading="lazy" decoding="async" data-scrub={still ? undefined : ""} />;
const at = (i: number) => ({ "--i": i }) as CSSProperties;
const Head = ({ kicker, title, intro }: { kicker?: string; title: string; intro?: string }) => (
  <div className="pp-head">{kicker && <p className="card-type">{kicker}</p>}<h2 data-scrub><Words>{title}</Words></h2>{intro && <p className="pp-intro" data-reveal>{intro}</p>}</div>
);

export default function ProjectPage({ p }: { p: P }) {
  const soon = p.facts.some(([, v]) => v === "Coming soon");
  const visit = soon ? "Register interest" : "Book a site visit";
  return (
    <main className="pp">
      <section className="pp-hero" data-pan><HeroFilm key={p.hero.film} src={p.hero.film} label={`Film of ${p.name}`} /></section>
      <section className="pp-intro-block">
        <div className="container pp-hero-text">
          <p className="card-type">{p.eyebrow}</p>
          <h1 data-scrub><Words>{p.title}</Words></h1>
          <p className="pp-tag" data-reveal>{p.tagline}</p>
          <div className="pp-actions"><a className="btn btn--primary" href="/#visit">{visit}</a><Walkthrough key={p.slug} src={p.hero.walkthrough} poster={`${p.hero.film}.webp`} name={p.name} className="btn btn--secondary" /></div>
        </div>
      </section>

      <div className="container">
        <dl className="pp-facts" data-reveal>{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>

        <section className="pp-sec pp-split">
          <div><Head kicker={p.about.kicker} title={p.about.title} />{p.about.paras.map((t) => <p key={t} className="pp-p" data-reveal>{t}</p>)}</div>
          {p.about.quick.length > 0 && <ul className="pp-quick" data-reveal>{p.about.quick.map(([t, n]) => <li key={n}><b>{t}</b><span>{n}</span></li>)}</ul>}
        </section>

        {p.why && <section className="pp-sec">
          <Head kicker={p.why.kicker} title={p.why.title} intro={p.why.intro} />
          {p.why.img && <Img src={p.why.img.src} alt={p.why.img.alt} className="pp-wide" />}
          <div className="pp-cards">{p.why.cards.map((c, i) => <article data-reveal style={at(i)} key={c.title} className="pp-card">{c.img && <Img src={c.img} alt="" />}<h3>{c.title}</h3><p>{c.text}</p></article>)}</div>
        </section>}

        {p.highlights && <section className="pp-sec">
          <Head kicker="Project Highlights" title={p.highlights.title} />
          {p.highlights.img && <Img src={p.highlights.img.src} alt={p.highlights.img.alt} className="pp-wide" />}
          <div className="pp-cards">{p.highlights.cards.map((c, i) => <article data-reveal style={at(i)} key={c.title} className="pp-card"><h3>{c.title}</h3><p>{c.text}</p></article>)}</div>
        </section>}

        {p.story && <section className="pp-sec pp-split pp-story">
          <Img src={p.story.img.src} alt={p.story.img.alt} className="pp-side" />
          <div><Head kicker={p.story.kicker} title={p.story.title} />{p.story.paras.map((t) => <p key={t} className="pp-p" data-reveal>{t}</p>)}<a className="btn btn--primary pp-btn" href="/#visit">{visit}</a></div>
        </section>}

        {p.religious && <section className="pp-sec">
          <Head kicker="Religious Connectivity" title={p.religious.title} />
          <div className="pp-cards">{p.religious.cards.map((c, i) => <article data-reveal style={at(i)} key={c.title} className="pp-card"><h3>{c.title}</h3><p>{c.text}</p></article>)}</div>
        </section>}

        {p.amenities && <section className="pp-sec">
          <Head kicker="Amenities" title={p.amenities.title} intro={p.amenities.intro} />
          {p.amenities.imgs
            ? <div className="pp-cards">{p.amenities.list.map((a, i) => <article data-reveal style={at(i)} key={a} className="pp-card pp-pic"><Img src={p.amenities!.imgs![i]} alt={a} /><h3>{a}</h3></article>)}</div>
            : <ul className="pp-chips" data-reveal>{p.amenities.list.map((a) => <li key={a}>{a}</li>)}</ul>}
          <p className="pp-note">Amenities are as per the project plan and subject to change.</p>
        </section>}

        {p.plan && <section className="pp-sec pp-split">
          <div>
            <Head kicker={p.plan.kicker} title={p.plan.title} />
            <p className="pp-p">{p.plan.text}</p>
            {p.plan.facts && <dl className="pp-list" data-reveal>{p.plan.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
            <p className="pp-note">{p.plan.note}</p>
            <a className="btn btn--secondary pp-btn" href="/#visit">{p.plan.cta}</a>
          </div>
          <a href={p.plan.img.src} target="_blank" rel="noreferrer"><Img src={p.plan.img.src} alt={p.plan.img.alt} className="pp-side" /></a>
        </section>}

        {p.location && <section className="pp-sec pp-split">
          <div>
            <Head kicker={p.location.kicker} title={p.location.title} />
            <dl className="pp-list" data-reveal>{p.location.list.map(([t, n]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
            <p className="pp-note">Map not to scale. Travel times are approximate.</p>
            <a className="link" href={site.directions}>Get Directions</a>
          </div>
          <Img src={p.location.img.src} alt={p.location.img.alt} className="pp-side" />
        </section>}

        {p.nature && <section className="pp-sec pp-narrow"><Head kicker={p.nature.kicker} title={p.nature.title} />{p.nature.paras.map((t) => <p key={t} className="pp-p" data-reveal>{t}</p>)}</section>}

        {p.gallery && <section className="pp-sec">
          <Head kicker={p.gallery.kicker} title={p.gallery.title} intro={p.gallery.intro} />
          <div className="pp-gallery">{p.gallery.pics.map((g, i) => <figure data-reveal style={at(i)} key={g.label}><Img src={g.img} alt={g.label} /><figcaption>{g.label}</figcaption></figure>)}</div>
          <p className="pp-note">Images are artistic impressions / indicative only.</p>
        </section>}

        {p.invest && <section className="pp-sec">
          <Head kicker={p.invest.kicker} title={p.invest.title} intro={p.invest.intro} />
          <ul className="pp-stats" data-reveal>{p.invest.stats.map(([n, t]) => <li key={t}><b>{n}</b><span>{t}</span></li>)}</ul>
          <ol className="pp-steps" data-reveal>{p.invest.items.map((c) => <li key={c.title}><h3>{c.title}</h3><p>{c.text}</p></li>)}</ol>
          <p className="pp-note">{p.invest.note}</p>
        </section>}

        {p.quote && <blockquote className="pp-sec pp-quote" data-reveal><h2>{p.quote.title}</h2><p>{p.quote.text}</p></blockquote>}

        <section className="pp-sec pp-narrow">
          <Head kicker="FAQs" title="Frequently Asked Questions" intro={`Can’t find what you’re looking for? Our team is happy to help. Call ${site.phone.display}.`} />
          <div className="pp-faqs" data-reveal>{p.faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>

        <section className={`pp-sec pp-cta${p.cta.img ? " pp-cta--photo" : ""}`} style={p.cta.img ? { backgroundImage: `linear-gradient(rgb(12 24 33 / .62), rgb(12 24 33 / .62)), url(${p.cta.img})` } : undefined} data-scrub>
          <p className="card-type">{p.cta.kicker}</p><h2 data-scrub><Words>{p.cta.title}</Words></h2><p>{p.cta.text}</p>
          <div className="pp-actions"><a className="btn btn--primary" href="/#visit">{visit}</a><a className="btn btn--secondary" href={site.phone.href}>Call {site.phone.display}</a></div>
        </section>

        <p className="pp-note pp-disclaimer"><b>Disclaimer:</b> {p.disclaimer}</p>
      </div>
    </main>
  );
}
