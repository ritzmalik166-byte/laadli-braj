import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

// Text from laadligroup.com: our-story, our-leadership, directors-message and why-trust-us.
export const metadata: Metadata = { title: "About us", description: "Laadli Group, a trusted real estate developer in Vrindavan since 2010." };

const trust = [
  ["Proven Project Delivery", "Successfully delivering thoughtfully planned residential developments with a strong focus on quality."],
  ["Superior Construction Quality", "Premium planning, modern infrastructure, and attention to every detail."],
  ["Prime & Strategic Locations", "Projects located in rapidly developing areas with excellent connectivity and future appreciation potential."],
  ["Long-Term Investment Value", "Projects designed to offer both a peaceful lifestyle and strong appreciation potential."],
  ["Transparent & Ethical Practices", "Clear documentation, honest communication, and customer-first business policies."],
  ["Dedicated Customer Support", "A professional team committed to assisting customers before, during, and after their purchase."],
];
const commitments = ["Superior construction quality", "Complete legal transparency", "Timely project delivery", "Long-term investment value", "Customer support before, during & after purchase"];

export default function About() {
  return (
    <main className="pp">
      <PageHero img="/img/company/our-story.webp" alt="Aerial view of Vrindavan along the Yamuna" kicker="Our Story" title="Laadli Group" tagline="Where dreams come home." />
      <div className="container">
        <section className="pp-sec pp-narrow">
          <p className="pp-p">Established in 2010 with a vision to redefine modern living in the sacred city of Vrindavan, Laadli Group (Laadli Infra Private Limited) is a trusted real estate developer committed to creating homes that reflect quality, comfort, and timeless values. Inspired by the spiritual charm of Vrindavan, we thoughtfully design every project to offer a perfect balance of modern living and peaceful surroundings. At Laadli Group, we believe a home is much more than four walls — it is a place where families grow, memories are created, and life finds its true meaning.</p>
        </section>

        <ul className="pp-stats pp-sec"><li><b>2010</b><span>Established</span></li><li><b>5+</b><span>Projects Delivered</span></li><li><b>1200+</b><span>Happy Families</span></li><li><b>50+</b><span>Acres Developed</span></li></ul>

        <section className="pp-sec pp-split pp-top-align">
          <div>
            <div className="pp-head"><p className="card-type">Our Vision</p></div>
            <p className="pp-p">To be recognized as one of the most trusted, respected, and customer-centric real estate developers by creating landmark developments that inspire confidence, enhance lifestyles, and deliver lasting value. We aspire to redefine the standards of excellence in the real estate industry through innovative planning, superior quality, ethical business practices, and unwavering transparency.</p>
            <p className="pp-p">Our vision is to develop thoughtfully planned communities that seamlessly blend modern infrastructure with sustainable living, creating spaces where families can thrive and investors can secure long-term growth. By continuously embracing innovation, maintaining the highest standards of integrity, and placing customer satisfaction at the heart of every decision, we aim to contribute meaningfully to the urban and spiritual development of the regions we serve while building a legacy of trust for generations to come.</p>
          </div>
          <div>
            <div className="pp-head"><p className="card-type">Our Mission</p></div>
            <p className="pp-p">Our mission is to deliver exceptional real estate developments that offer the perfect balance of quality, affordability, strategic location, and long-term investment value. We are committed to creating projects that reflect superior planning, premium infrastructure, and meticulous attention to detail while ensuring complete transparency throughout the customer journey.</p>
            <p className="pp-p">Our focus is on timely project execution, uncompromising construction standards, and sustainable development practices that promote environmental responsibility and community well-being. We strive to build enduring relationships with our customers, investors, and stakeholders by consistently delivering on our promises and exceeding expectations. Through innovation, professionalism, ethical business conduct, and a customer-first approach, we aim to provide secure, future-ready developments that not only fulfil today’s aspirations but also create lasting value for generations. Every project undertaken by Laadli Group reflects our dedication to trust, excellence, integrity, and the vision of building stronger communities for a better tomorrow.</p>
          </div>
        </section>

        <section className="pp-sec pp-narrow">
          <div className="pp-head"><p className="card-type">Why Vrindavan</p><h2>A City of Faith and Growth</h2></div>
          <p className="pp-p">Vrindavan is the divine birthplace of Lord Krishna’s eternal pastimes and home to world-famous temples and sacred landmarks. The city is witnessing continuous growth through modern infrastructure projects, supported by major government infrastructure and tourism development initiatives, with easy access to Mathura, the Yamuna Expressway, NH-19, and major transport hubs. Increasing demand is driving consistent property appreciation, and rising property values offer excellent appreciation prospects — all within a calm, green, and spiritually enriching environment.</p>
        </section>

        <section className="pp-sec pp-split" id="leadership">
          <img className="pp-side" src="/img/company/our-leadership.webp" alt="The Laadli Group team at work" loading="lazy" />
          <div>
            <div className="pp-head"><p className="card-type">Our Leadership</p><h2>Mr. Shivam Chaudhary</h2><p className="pp-intro">Director, Laadli Group</p></div>
            <p className="pp-p">Mr. Shivam Chaudhary leads Laadli Group with a commitment to delivering projects that reflect quality, transparency, and long-term value while earning the trust of every customer it serves.</p>
            <p className="pp-p">Under his direction, Laadli Group aims to create thoughtfully planned communities in Vrindavan that offer modern infrastructure while preserving the peace and heritage that make this city truly special.</p>
            <p className="pp-note">Trust · Excellence · Integrity · Transparency</p>
          </div>
        </section>

        <section className="pp-sec pp-split pp-story" id="directors-message">
          <div>
            <div className="pp-head"><p className="card-type">Director’s Message</p><h2>A Message from Our Director</h2><p className="pp-intro">Building with purpose, delivering with integrity.</p></div>
            <p className="pp-p">Dear Customers, Partners and Well-wishers,</p>
            <p className="pp-p">At Laadli Group, we believe that every property is more than just a piece of land — it is a foundation for dreams, growth, and a better future. Since our establishment in 2010, this belief has guided every decision we make and every project we deliver.</p>
            <p className="pp-p">Our commitment has always been to deliver developments that reflect quality, transparency, and long-term value. From Chandroday Enclave and Shree Vrinda Garden to Vrindawali Farms, Shreeji Upvan and Shree Shyama Upvan, each project we have delivered stands as a testament to thoughtful planning, honest dealings, and attention to detail. Today, with Laadli Govindvan on the prime VIP Road–Sunrakh Road corridor of Vrindavan and Laadli Shyamvan in the spiritually significant region of Khatu Shyam Ji, we continue that journey with the same dedication.</p>
            <p className="pp-p">Vrindavan is a city of immense spiritual significance and growing opportunity. With improving connectivity through the Yamuna Expressway and the upcoming Noida International Airport at Jewar, the region is entering an exciting new chapter. Through our developments, we aim to create thoughtfully planned communities that offer modern infrastructure while preserving the peace and heritage that make this city truly special.</p>
            <p className="pp-p">For us, trust is earned through action. That is why complete legal transparency, clear documentation, and timely project delivery sit at the heart of everything we do — and why our team remains committed to supporting every customer before, during, and after their purchase.</p>
            <p className="pp-p">I sincerely thank our customers, partners, and well-wishers for their continued trust and support. Your confidence inspires us to keep building with integrity, excellence, and a vision for a brighter tomorrow.</p>
            <p className="pp-p">Warm regards,<br /><b>Shivam Chaudhary</b><br />Director, Laadli Group</p>
          </div>
          <div>
            <img className="pp-side" src="/img/company/directors-message.webp" alt="The Director looking out over a Laadli community at sunset" loading="lazy" />
            <h3 className="pp-sub">Our Commitments</h3>
            <ul className="pp-chips">{commitments.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </section>

        <blockquote className="pp-sec pp-quote"><p>“Every property is more than just a piece of land — it’s a foundation for dreams, growth, and a better future.”</p><p className="pp-note">— Shivam Chaudhary, Director</p></blockquote>

        <section className="pp-sec" id="why-trust-us">
          <div className="pp-head"><p className="card-type">Why Trust Us</p><h2>Why Laadli Group</h2></div>
          <div className="pp-split pp-top-align">
            <div>
              <p className="pp-p">At Laadli Group, we are committed to creating exceptional real estate developments that seamlessly blend strategic locations, modern infrastructure, timely project delivery, and complete legal transparency.</p>
              <p className="pp-p">Every project is meticulously planned and thoughtfully designed to offer a premium living ecosystem that reflects quality, comfort, security, and long-term value. With a customer-first philosophy at the core of everything we do, we focus on delivering spaces that enhance lifestyles while ensuring sustainable growth and investment appreciation.</p>
              <p className="pp-p">Our unwavering commitment to excellence, ethical business practices, and superior construction standards has earned the trust of our customers and stakeholders alike. As we continue to shape the future of real estate, our vision is to build vibrant communities that inspire confidence, foster meaningful living experiences, and stand the test of time for generations to come.</p>
              <ul className="pp-chips"><li>Strategic Locations</li><li>Legal Transparency</li><li>Proven Delivery</li><li>Premium Ecosystems</li></ul>
            </div>
            <img className="pp-side" src="/img/company/why-trust-us.webp" alt="Laadli Group, Vrindavan" loading="lazy" />
          </div>
          <div className="pp-head pp-sec"><p className="card-type">Our Promise</p><h2>Why Customers Trust Us</h2><p className="pp-intro">Six commitments that have earned the trust of our customers and stakeholders since 2010.</p></div>
          <div className="pp-cards">{trust.map(([t, d], i) => <article key={t} className="pp-card"><p className="card-type">0{i + 1}</p><h3>{t}</h3><p>{d}</p></article>)}</div>
        </section>

        <section className="pp-sec pp-cta">
          <h2>Find your home in Vrindavan</h2><p>Reach out to our team to learn more about our projects.</p>
          <div className="pp-actions"><a className="btn btn--primary" href="/contact/">Contact us</a><a className="btn btn--secondary" href={site.phone.href}>Call {site.phone.display}</a></div>
        </section>
      </div>
    </main>
  );
}
