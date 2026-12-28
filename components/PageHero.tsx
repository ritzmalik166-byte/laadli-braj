/** The top of a company page: a photo, then the title on a teal band. */
export default function PageHero({ img, alt, kicker, title, tagline }: { img: string; alt: string; kicker: string; title: string; tagline?: string }) {
  return (
    <>
      <section className="pp-hero"><img className="pp-hero-img" src={img} alt={alt} decoding="async" /></section>
      <section className="pp-intro-block"><div className="container pp-hero-text"><p className="card-type">{kicker}</p><h1>{title}</h1>{tagline && <p className="pp-tag">{tagline}</p>}</div></section>
    </>
  );
}
