import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

// Text from laadligroup.com/careers.html.
export const metadata: Metadata = { title: "Careers", description: "Build your career with Laadli Group in Vrindavan and Noida." };

const values = [
  ["C", "Customer Delight", "At Laadli, we create warm, transparent and truly differentiated experiences for every family that trusts us with their home."],
  ["O", "Ownership", "We take ownership of business goals and collaborate with the organisation’s best interests at heart."],
  ["R", "Result Orientation", "We act with focus and deliver results consistently — on quality, on timelines and on every promise we make."],
  ["E", "Ethics", "We work with honesty and full compliance to build an ethical, respectful work environment."],
];
const difference = [
  ["A culture of recognition, involvement & reward", "Your work is seen, celebrated and rewarded — and you’re involved in the projects that matter."],
  ["Competitive compensation & performance-driven benefits", "Fair pay and incentives that grow with the value you create for our customers."],
  ["Learning-oriented career growth", "Mentoring from experienced leaders and room to grow as Laadli expands across Vrindavan and Noida."],
];
const impact = [
  ["Community", "Building Vrindavan’s Future", "Every project creates local jobs, supports regional businesses and adds thoughtfully planned spaces to a city of deep spiritual heritage."],
  ["Giving Back", "Seva & Community", "Inspired by the spirit of seva, we take part in initiatives that give back to the people, pilgrims and communities of the Braj region."],
  ["Our People", "Wellness & Safety", "From our offices to our construction sites, the health and safety of our people come first — supported by safe practices and a caring work environment."],
];

export default function Careers() {
  return (
    <main className="pp">
      <PageHero img="/img/company/careers.webp" alt="Careers at Laadli Group" kicker="Careers" title="Building Careers with Devotion & Excellence" />
      <div className="container">
        <section className="pp-sec">
          <div className="pp-head"><p className="card-type">Our Values</p><h2>What We Stand For</h2></div>
          <div className="pp-cards pp-cards--4">{values.map(([l, t, d]) => <article key={t} className="pp-card"><p className="pp-letter">{l}</p><h3>{t}</h3><p>{d}</p></article>)}</div>
        </section>

        <section className="pp-sec pp-narrow">
          <div className="pp-head"><h2>Join Laadli Group</h2></div>
          <p className="pp-p">As a growing developer in the land of Shri Krishna, we welcome talented people who share our values of mutual respect, personal growth and rewarding achievement. Our positive work culture supports every team member in a secure, engaging environment.</p>
          <a className="btn btn--primary pp-btn" href="#openings">Current openings</a>
        </section>

        <section className="pp-sec">
          <div className="pp-head"><h2>The Laadli Difference</h2><p className="pp-intro">At Laadli, find more than just a job. Our supportive work culture encourages growth and empowerment. Discover what makes us a great place to build your career.</p></div>
          <div className="pp-cards">{difference.map(([t, d], i) => <article key={t} className="pp-card"><p className="card-type">0{i + 1}</p><h3>{t}</h3><p>{d}</p></article>)}</div>
        </section>

        <section className="pp-sec">
          <div className="pp-head"><h2>Making an Impact</h2><p className="pp-intro">Our work reaches beyond the projects we build — into the city we love, the communities around us and the wellbeing of every person on our team.</p></div>
          <div className="pp-cards">{impact.map(([k, t, d]) => <article key={t} className="pp-card"><p className="card-type">{k}</p><h3>{t}</h3><p>{d}</p></article>)}</div>
        </section>

        <section className="pp-sec pp-narrow" id="openings">
          <div className="pp-head"><p className="card-type">Opportunities</p><h2>Current Openings</h2><p className="pp-intro">No roles are open right now. You can still send us your resume and we’ll reach out when a suitable role opens.</p></div>
        </section>

        <section className="pp-sec pp-cta" data-scrub>
          <h2>Don’t see the right role?</h2><p>Share your resume anyway — we’re happy to keep your details on file for future opportunities.</p>
          <div className="pp-actions"><a className="btn btn--primary" href="mailto:hr@laadligroup.com?subject=Resume">Submit your resume</a></div>
        </section>

        <section className="pp-sec">
          <div className="pp-head"><p className="card-type">Get in Touch</p><h2>Reach Our HR Team</h2></div>
          <div className="pp-cards">
            <article className="pp-card"><h3>Corporate Office</h3><p>Laadli Group Infra Pvt. Ltd., Near Omaxe Eternity, Vrindavan, Uttar Pradesh – 281121</p></article>
            <article className="pp-card"><h3>Noida Office</h3><p>2B, Tapasya Corp Heights, Noida–Greater Noida Expressway, Sector 126, Noida, Uttar Pradesh – 201313</p></article>
            <article className="pp-card"><h3>Careers Desk</h3><p><a href="mailto:hr@laadligroup.com">hr@laadligroup.com</a><br /><a href="tel:+918247361928">+91 8247-361-928</a></p></article>
          </div>
        </section>
      </div>
    </main>
  );
}
