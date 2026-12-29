import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

// Text from laadligroup.com/contact.html.
export const metadata: Metadata = { title: "Contact", description: "Contact Laadli Group in Vrindavan and Noida." };

export default function Contact() {
  return (
    <main className="pp">
      <PageHero img="/img/company/contact.webp" alt="Aerial view of a Laadli Group community in Vrindavan at dusk" kicker="Contact Us" title="Let’s build your dream together" />
      <div className="container">
        <section className="pp-sec">
          <div className="pp-cards">
            <article className="pp-card"><h3>Corporate Office</h3><p>Laadli Group Infra Pvt. Ltd.<br />Near Omaxe Eternity,<br />Vrindavan, Uttar Pradesh – 281121</p><a className="link" href={site.directions}>View on Google Maps</a></article>
            <article className="pp-card"><h3>Noida Office</h3><p>2B, Tapasya Corp Heights,<br />Noida–Greater Noida Expressway,<br />Sector 126, Noida, Uttar Pradesh – 201313</p><a className="link" href="https://www.google.com/maps/search/?api=1&query=Tapasya+Corp+Heights+Sector+126+Noida">View on Google Maps</a></article>
            <article className="pp-card"><h3>Sales Enquiries</h3><p><a href={site.phone.href}>+91 70370 30598</a><br /><a href="mailto:sales@laadligroup.in">sales@laadligroup.in</a><br />Mon – Sat: 10:00 AM – 7:00 PM</p></article>
            <article className="pp-card"><h3>Site Visits</h3><p>Explore our residential developments in Vrindavan and Khatu Shyam Ji with a dedicated Relationship Manager. Personalised property tours can be booked using the form.</p><a className="link" href="/#visit">Book a site visit</a></article>
            <article className="pp-card"><h3>Customer Support</h3><p><a href="mailto:info@laadligroup.com">info@laadligroup.com</a></p></article>
            <article className="pp-card"><h3>Careers</h3><p><a href="mailto:hr@laadligroup.com">hr@laadligroup.com</a><br /><a href="tel:+918247361928">+91 8247-361-928</a></p><a className="link" href="/careers/#openings">View current openings</a></article>
          </div>
        </section>

        <section className="pp-sec pp-cta" data-scrub>
          <p className="card-type">Connect With Us</p><h2>Schedule a Private Viewing</h2>
          <p>Whether you’re looking for a residential plot to build your dream home, an investment opportunity, or simply want to explore our plotted developments in Vrindavan and Khatu Shyam Ji — share your details and our team will get back to you.</p>
          <ul className="pp-chips pp-chips--center"><li>Response within 24 hours</li><li>Dedicated Relationship Manager</li><li>Personalised property tours</li></ul>
          <div className="pp-actions"><a className="btn btn--primary" href="/#visit">Share your details</a><a className="btn btn--secondary" href={site.phone.href}>Call {site.phone.display}</a></div>
        </section>
      </div>
    </main>
  );
}
