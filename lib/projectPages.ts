// Project page content, copied from the project pages on laadligroup.com
// (laadli-govindvan.html and laadli-shyamavan.html). Images are in /public/img/projects.
type Card = { title: string; text: string; img?: string };
type Pic = { img: string; label: string };

export type ProjectPage = {
  slug: string; name: string; eyebrow: string; title: string; tagline: string;
  hero: { film: string; walkthrough: string };
  facts: [string, string][];
  about: { kicker: string; title: string; paras: string[]; quick: [string, string][] };
  why?: { kicker: string; title: string; intro: string; img?: { src: string; alt: string }; cards: Card[] };
  highlights?: { title: string; cards: Card[]; img?: { src: string; alt: string } };
  story?: { kicker: string; title: string; paras: string[]; img: { src: string; alt: string } };
  religious?: { title: string; cards: Card[] };
  amenities?: { title: string; intro: string; list: string[]; imgs?: string[] };
  plan?: { kicker: string; title: string; text: string; facts?: [string, string][]; note: string; img: { src: string; alt: string }; cta: string };
  location?: { kicker: string; title: string; list: [string, string][]; img: { src: string; alt: string } };
  nature?: { kicker: string; title: string; paras: string[] };
  gallery?: { kicker: string; title: string; intro?: string; pics: Pic[] };
  invest?: { kicker: string; title: string; intro: string; stats: [string, string][]; items: Card[]; note: string };
  quote?: { title: string; text: string };
  faqs: [string, string][];
  cta: { kicker: string; title: string; text: string; img?: string };
  disclaimer: string;
};

const P = (s: string, n: number) => `/img/projects/${s}-${String(n).padStart(2, "0")}.webp`;

export const projectPages: ProjectPage[] = [
  {
    slug: "laadli-govindvan", name: "Laadli Govindvan",
    eyebrow: "Ongoing Project · Vrindavan",
    title: "The Next Destination of Spiritual Living",
    tagline: "A gated residential plotted township on the prime VIP Road–Sunrakh Road corridor of Vrindavan.",
    hero: { film: "/video/govindvan", walkthrough: "https://otherassets.blob.core.windows.net/laadli/Laadli%20Walkthrough%20Video%204k_1-under%2060%20mb_3.mp4" },
    facts: [["Location", "VIP Road–Sunrakh Road, Vrindavan"], ["Project type", "Gated Residential Plotted Township"], ["Status", "Ongoing"], ["Developer", "Laadli Group"]],
    about: {
      kicker: "About the Project", title: "A Community for a Meaningful Life",
      paras: [
        "Laadli Govindvan is a landmark gated residential plotted township by Laadli Group, strategically located in the prime VIP Road–Sunrakh Road corridor of Vrindavan. Spread across a vast township, the project offers premium residential plots in a serene and spiritually enriching environment, thoughtfully designed for modern living.",
        "Envisioned as a residential sanctuary rooted in the spiritual soil of Vrindavan, it is a place where life slows down, where mornings begin with calm, and where the surroundings gently encourage mindful living. Every element of the township is planned to respect space, silence, and simplicity — wide internal roads, open green stretches, and an uncluttered layout ensure that the land feels open and alive, never crowded, never rushed.",
        "With well-planned infrastructure, landscaped surroundings, and excellent connectivity to major temples and key destinations, Laadli Govindvan presents an ideal opportunity for both peaceful living and long-term investment.",
      ],
      quick: [["5 min", "Delhi–Mathura Highway (NH-19)"], ["7 min", "Prem Mandir"], ["45 min", "Jewar International Airport"]],
    },
    why: {
      kicker: "Why Vrindavan", title: "Where Devotion Meets Growth",
      intro: "Vrindavan is not defined by monuments alone. It is defined by feeling — a city where devotion flows through everyday life, where faith is lived quietly, and where peace is not created; it already exists.",
      img: { src: P("govindvan", 2), alt: "Ghats on the Yamuna at Vrindavan at sunset" },
      cards: [
        { title: "Sacred Heritage", text: "Vrindavan’s countless Krishna temples and ancient spiritual heritage make it a revered pilgrimage destination for devotees from across the world.", img: P("govindvan", 3) },
        { title: "Tourism Boom", text: "A steadily growing flow of pilgrims and visitors continues to fuel local commerce and the wider economy of the region.", img: P("govindvan", 14) },
        { title: "Modern Infrastructure", text: "Ongoing road and infrastructure development is improving connectivity with the Yamuna Expressway and access from Delhi–NCR.", img: P("govindvan", 15) },
        { title: "Emerging Market", text: "Government-led development and growing pilgrimage tourism underpin Vrindavan’s continued growth.", img: P("govindvan", 16) },
        { title: "Quality of Life", text: "Now a short drive from Delhi–NCR, Vrindavan blends modern amenities with a timeless spiritual heritage, offering residents a serene, culturally rich community.", img: P("govindvan", 17) },
        { title: "Tranquil Retreat", text: "Blessed by the Yamuna’s scenic riverbanks and lush groves, Vrindavan offers an idyllic, peaceful lifestyle enriched with devotional culture.", img: P("govindvan", 18) },
      ],
    },
    highlights: {
      title: "Planned for Peaceful Living",
      cards: [
        { title: "Spiritually Enriched Planning", text: "A thoughtfully designed layout inspired by the calm, order, and timeless rhythm of Vrindavan." },
        { title: "Peaceful Way of Living", text: "A serene residential environment where silence, space, and balance shape everyday life." },
        { title: "Nature-Led Design", text: "Residential plots and landscaped pathways thoughtfully planned around greenery and open spaces, allowing nature to breathe freely." },
        { title: "Connected Yet Secluded", text: "Well-connected to essential routes, while remaining gently distanced from noise and congestion." },
        { title: "Sacred Open Spaces", text: "Open green pockets designed to invite reflection, calm walks, and moments of stillness." },
        { title: "Freedom to Create Your Home", text: "Open plots that allow you to build at your own pace, guided by intention rather than urgency." },
      ],
    },
    story: {
      kicker: "Design the Life You Imagine", title: "Land Chosen to Begin a Journey",
      paras: [
        "At Laadli Govindvan, land is not acquired to rush construction — it is chosen to begin a journey. A journey where life unfolds gently, guided by peace, purpose, and inner balance.",
        "Owning a plot here allows you to shape a home that reflects your beliefs and rhythm of living. It offers space not only for walls and rooms, but for silence, prayer, togetherness, and mindful growth. The freedom to build comes with the grace to wait — until the moment feels right.",
      ],
      img: { src: P("govindvan", 19), alt: "A family sitting on the grass, looking towards a temple at sunset" },
    },
    amenities: {
      title: "A Foundation of Faith, A Life of Comfort",
      intro: "Thoughtfully planned facilities that make everyday living easy, safe, and joyful.",
      list: ["Club House", "Kids’ Play Area", "Landscape Garden", "Swimming Pool", "Open Gym", "24×7 Security", "Wide Internal Roads", "Jogging Tracks", "Sports Complex", "Gated Community"],
    },
    plan: {
      kicker: "Township Layout", title: "A New Beginning in a Place of Peace",
      text: "Let life unfold in harmony with nature and the sacred essence of Vrindavan. At Laadli Govindvan, your plot becomes a foundation for mindful living — where space invites reflection, surroundings inspire calm, and every day feels naturally aligned with purpose.",
      note: "Artistic impression of the township layout. For the approved layout plan, available plot sizes and pricing, please contact our sales team.",
      img: { src: P("govindvan", 9), alt: "Aerial view of the Laadli Govindvan plotted layout" }, cta: "Request Layout Plan",
    },
    location: {
      kicker: "Location Advantage", title: "Seamless Access to Endless Possibilities",
      list: [["5 min", "Shri Garud Govind Mandir"], ["5 min", "Keshav Madhav Hospital"], ["5 min", "GLA University"], ["5 min", "Delhi–Mathura Highway (NH-19)"], ["7 min", "Prem Mandir"], ["7 min", "ISKCON Temple"], ["7 min", "Chandrodaya Mandir"], ["7 min", "Maa Vaishno Devi & Priyakant Ju (Lotus) Temple"], ["7 min", "KD Medical College"], ["10 min", "Banke Bihari Mandir"], ["20 min", "Yamuna Expressway"], ["45 min", "Jewar International Airport"]],
      img: { src: P("govindvan", 10), alt: "Location map of Laadli Govindvan, Vrindavan" },
    },
    nature: {
      kicker: "A Life Close to Nature", title: "Living With the Rhythm of Vrindavan",
      paras: [
        "Here, life unfolds gently with the rhythm of Vrindavan. Morning light filters through open skies, the air carries calm instead of noise, and nature becomes a quiet companion to everyday living.",
        "Green open spaces stretch freely, paths invite slow walks and reflection, and moments feel unhurried — meant to be lived, not rushed. At Laadli Govindvan, living close to nature is not a feature. It is a way of life.",
      ],
    },
    gallery: {
      kicker: "Gallery", title: "A Glimpse of Life at Govindvan",
      pics: [{ img: P("govindvan", 20), label: "Township Layout" }, { img: P("govindvan", 21), label: "Open Greens" }, { img: P("govindvan", 22), label: "Landscape Garden" }, { img: P("govindvan", 23), label: "Vrindavan" }, { img: P("govindvan", 24), label: "Community Living" }],
    },
    quote: { title: "A Foundation of Faith, A Commitment Built on Devotion", text: "With every plot we offer, Laadli Group carries forward a tradition rooted in trust and spiritual integrity. Laadli Govindvan is not just a development — it’s a sacred responsibility. Here, your investment rests on land blessed by heritage, and your future is built on a foundation of peace, planning, and purpose." },
    faqs: [
      ["Where is Laadli Govindvan located?", "Laadli Govindvan is located in the prime VIP Road–Sunrakh Road corridor of Vrindavan, Mathura (Uttar Pradesh) — about 7 minutes from Prem Mandir and ISKCON Temple, 10 minutes from Banke Bihari Mandir and 5 minutes from the Delhi–Mathura Highway (NH-2)."],
      ["What type of property is offered?", "Laadli Govindvan is a gated residential plotted township offering premium residential plots, so you can build a home at your own pace."],
      ["What amenities does the township offer?", "Planned amenities include a club house, kids’ play area, landscape garden, swimming pool, open gym, jogging tracks, sports complex, wide internal roads and 24×7 security."],
      ["How well connected is the project?", "The project is 20 minutes from the Yamuna Expressway and about 45 minutes from the Jewar International Airport, with temples, GLA University, KD Medical College and Keshav Madhav Hospital within 5–7 minutes."],
      ["What are the plot sizes and prices?", "Plot sizes, current availability and pricing are shared by our sales team. Use the enquiry form or call +91 703-703-0598 and we’ll send you the latest details."],
      ["Can I visit the site?", "Yes. Book a site visit through the enquiry form and our Relationship Manager will arrange a personalised tour of Laadli Govindvan."],
    ],
    cta: { kicker: "Begin Your Next Chapter", title: "Take the First Step Toward a Life Rooted in Peace", text: "Surround yourself with nature, serenity, and the sacred rhythm of Vrindavan. At Laadli Govindvan, your future home is more than a destination — it’s a space to grow, reflect, and live with purpose.", img: P("govindvan", 25) },
    disclaimer: "The images, layouts and visuals shown are artistic impressions and are for representation purposes only. Amenities, specifications and travel times are indicative and subject to change. This page does not constitute an offer or contract. Please verify all details, including approvals, plot sizes, pricing and terms, with our sales team before making any decision.",
  },
  {
    slug: "laadli-shyamavan", name: "Laadli Shyamavan",
    eyebrow: "Residential Plots · Khatu Shyam Ji, Rajasthan",
    title: "A Place to Invest in a Timeless Connection",
    tagline: "A gated plotted township on the NH-52 Jaipur–Sikar Highway, about 5 minutes from Shree Khatu Shyam Ji Mandir.",
    hero: { film: "/video/shyamavan", walkthrough: "https://otherassets.blob.core.windows.net/laadli/Laadli%20Shyamavan%20Without%20text_03_1.mp4" },
    facts: [["Location", "Khatu Shyam Ji, Sikar, Rajasthan"], ["Project type", "Gated Residential Plotted Township"], ["Total land area", "12,14,052.91 sq. ft."], ["Developer", "Laadli Group"]],
    about: {
      kicker: "About the Project", title: "Where Faith Becomes Everyday Life",
      paras: [
        "Across generations, seekers have been drawn to places where faith feels timeless and every visit feels meaningful. Khatu Shyam Ji is more than a destination — it is a place where devotion becomes a part of everyday life, where traditions live on, and where every journey carries a sense of purpose.",
        "Rooted in the spiritual essence of Khatu Shyam Ji, Laadli Shyamavan is envisioned for those who seek more than just a piece of land — a peaceful setting to connect, belong and create a life close to what truly matters.",
        "Thoughtfully planned and surrounded by the spirit of this sacred destination, the project brings together faith, nature and modern living in a setting designed for meaningful beginnings. A place to invest in land. A place to invest in a timeless connection.",
      ],
      quick: [["2 min", "Shree Shyam Dwar"], ["5 min", "Shree Khatu Shyam Ji Mandir"], ["5 min", "Baori Railway Station"]],
    },
    why: {
      kicker: "Why Khatu Shyam Ji", title: "A Sacred Town on the Rise",
      intro: "One of India’s most revered pilgrimage destinations, Khatu Shyam Ji draws devotees throughout the year — and is now growing into a well-connected, well-planned town around its temple.",
      img: { src: P("shyamavan", 2), alt: "Illustrative Villa Concept at Laadli Shyamavan" },
      cards: [
        { title: "Sacred Heritage", text: "One of India’s most revered pilgrimage destinations, rooted in the legacy of Barbarika and Lord Shyam.", img: P("shyamavan", 3) },
        { title: "Rising Destination", text: "Growing attention as a pilgrimage and tourism destination is opening opportunities in hospitality, retail, services and real estate.", img: P("shyamavan", 4) },
        { title: "Quality of Life", text: "A peaceful setting shaped by devotion, culture and a simple, meaningful way of living.", img: P("shyamavan", 5) },
        { title: "Tranquil Retreat", text: "A calm environment away from the rush, where nature and a spiritual atmosphere come together.", img: P("shyamavan", 6) },
        { title: "Connected & Developing", text: "Improving connectivity and growing infrastructure make the town easier to reach every year.", img: P("shyamavan", 7) },
        { title: "Devotion That Draws Millions", text: "The town’s growing spiritual importance attracts devotees all year round, peaking with the annual Phalgun Mela.", img: P("shyamavan", 25) },
      ],
    },
    highlights: {
      title: "Planned Around Faith & Nature",
      img: { src: P("shyamavan", 8), alt: "Peacock in a township garden" },
      cards: [
        { title: "Nature-Led Design", text: "Green avenues, gardens and open skies planned into every part of the township." },
        { title: "Sacred Surroundings", text: "Minutes from Shree Khatu Shyam Ji and a wider circuit of revered shrines." },
        { title: "Peaceful Way of Living", text: "A calm, gated community where space, silence and balance shape everyday life." },
        { title: "Well-Connected Location", text: "On the NH-52 Jaipur–Sikar Highway, close to rail, schools and healthcare." },
      ],
    },
    story: {
      kicker: "Where Heritage Meets Home", title: "Rooted in Tradition. Designed for Tomorrow.",
      paras: [
        "Inspired by the vibrant traditions of Rajasthan, Phad folk art transforms stories of faith and culture into timeless works of art.",
        "Laadli Shyamavan celebrates this artistic heritage, bringing the colours, stories and spirit of Rajasthan into a contemporary living experience — from the grand arched gateway to the named gardens and avenues within.",
      ],
      img: { src: P("shyamavan", 9), alt: "Phad folk art painting of Shyam Ji" },
    },
    religious: {
      title: "At the Heart of a Region of Faith",
      cards: [
        { title: "Khatu Shyam Ji", text: "The heart of the pilgrimage, associated with Barbarika, the great warrior of the Mahabharata." },
        { title: "Shyam Kund", text: "The sacred origin beside the main temple, where the holy image of Shyam Ji was discovered." },
        { title: "A Region of Faith", text: "Home to several shrines that carry forward the Shyam Bhakti, Shakti and Sanatan traditions." },
        { title: "Salasar Balaji", text: "Part of the larger pilgrimage circuit and one of the most prominent Hanuman shrines in India." },
        { title: "Harshnath Temple", text: "The legacy of Mahadev on Harsh Parvat near Sikar, an ancient seat of Shiva worship." },
        { title: "Jeen Mata", text: "The Shakti connection, set in the Aravalli hills of the region near Khatu." },
      ],
    },
    amenities: {
      title: "Everyday Comforts, Thoughtfully Planned",
      intro: "Facilities that make life inside the township easy, safe and joyful for every generation.",
      list: ["Landscape Garden", "Kids’ Play Area", "24×7 Security", "Swimming Pool", "Open Gym", "Meditation Centre"],
      imgs: [10, 11, 12, 13, 14, 15].map((n) => P("shyamavan", n)),
    },
    plan: {
      kicker: "Master Plan", title: "A Township Laid Out With Intention",
      text: "Wide avenues, landscaped medians and named gardens run through Laadli Shyamavan — from Padma Sarovar and Nandan Van to Mayur Chowk and Shyam Sarovar — so that every plot sits close to open green space.",
      facts: [["Total Land Area", "12,14,052.91 sq. ft."], ["Project Type", "Gated Residential Plotted Township"]],
      note: "For the approved layout, available plot sizes and pricing, please contact our sales team.",
      img: { src: P("shyamavan", 16), alt: "Master plan of Laadli Shyamavan" }, cta: "Request Master Plan",
    },
    location: {
      kicker: "Connectivity", title: "Close to Everything That Matters",
      list: [["1 min", "Old Rao Hotel"], ["2 min", "Shree Shyam Dwar"], ["2 min", "Novanta Multi Speciality Hospital"], ["5 min", "Shree Khatu Shyam Mandir"], ["5 min", "Panch Mukhi Hanuman Temple"], ["5 min", "Baori Railway Station"], ["10 min", "Shree Shyam Kund"], ["10 min", "Gurukripa Public School"]],
      img: { src: P("shyamavan", 17), alt: "Location map of Laadli Shyamavan on the NH-52 Jaipur–Sikar Highway" },
    },
    gallery: {
      kicker: "Life at Shyamavan", title: "Spaces Named for Shyam Ji",
      intro: "Every garden, avenue and gathering place in the township carries a name drawn from the stories of Khatu and Braj.",
      pics: [{ img: P("shyamavan", 18), label: "Padma Sarovar" }, { img: P("shyamavan", 19), label: "Aviran" }, { img: P("shyamavan", 20), label: "Shyam Marg" }, { img: P("shyamavan", 2), label: "Illustrative Villa Concept" }, { img: P("shyamavan", 21), label: "Mayur Chowk" }, { img: P("shyamavan", 22), label: "Bal Vatika" }, { img: P("shyamavan", 23), label: "Nandan Van" }, { img: P("shyamavan", 24), label: "Shyam Sarovar" }],
    },
    invest: {
      kicker: "Investment Advantage", title: "A Destination With Growing Momentum",
      intro: "Tourism, connectivity and civic infrastructure around Khatu Shyam Ji are developing together — strengthening the town for residents, pilgrims and investors alike.",
      stats: [["₹87.87 Cr", "Temple & pilgrim works sanctioned under Swadesh Darshan 2.0"], ["28.13 km", "Proposed ring road around the town"], ["~11 km", "New railway station proposed from the temple"], ["17.49 km", "Proposed Ringas–Khatu Shyam Ji rail line"]],
      items: [
        { title: "New Railway Connectivity", text: "A new station is planned at Sundarpura on the Sikar–Ringas section, with construction targeted for 2027." },
        { title: "Temple & Pilgrim Infrastructure", text: "₹87.87 crore sanctioned for an interpretation centre and digital museum, katha pandal, light & sound show, waiting hall, parking and food court." },
        { title: "Ring Road & Urban Infrastructure", text: "The town’s development plan includes a ring road, sewerage and underground electricity." },
        { title: "Stronger Pilgrimage Connectivity", text: "A proposed Ringas–Khatu Shyam Ji rail line of about 17.49 km, with land acquisition notified." },
        { title: "Growing Tourism Infrastructure", text: "Rising footfall, especially during the annual Phalgun Mela, is driving demand for hospitality, parking and visitor amenities." },
      ],
      note: "Infrastructure details are based on publicly announced plans and are subject to change by the respective authorities.",
    },
    quote: { title: "A Foundation of Faith, A Commitment Built on Trust", text: "With every plot we offer, Laadli Group carries forward a tradition rooted in trust and spiritual integrity. Laadli Shyamavan brings that same care to the land of Shyam Ji — a township planned with patience, built on transparency, and created for families who want their future close to their faith." },
    faqs: [
      ["Where is Laadli Shyamavan located?", "Laadli Shyamavan is on the NH-52 Jaipur–Sikar Highway near Shree Shyam Dwar, Khatu Shyam Ji, District Sikar, Rajasthan — about 5 minutes from Shree Khatu Shyam Ji Mandir and 2 minutes from Shree Shyam Dwar."],
      ["What type of property is offered?", "Laadli Shyamavan is a gated residential plotted township, so you can build your home at your own pace. The total land area of the project is 12,14,052.91 sq. ft."],
      ["What amenities does the township offer?", "Planned amenities include a landscape garden, kids’ play area, swimming pool, open gym, meditation centre and 24×7 security, along with named gardens and avenues across the township."],
      ["Which temples are close to the project?", "Shree Khatu Shyam Ji Mandir and Panch Mukhi Hanuman Temple are about 5 minutes away, while Shree Shyam Kund is about 10 minutes away. Jeen Mata Mandir and Harshnath Temple are among the revered shrines of the wider region. Salasar Balaji is part of the wider pilgrimage circuit."],
      ["What are the plot sizes and prices?", "Plot sizes, current availability and pricing are shared by our sales team. Use the enquiry form or call +91 703-703-0598 and we’ll send you the latest details."],
      ["Can I visit the site?", "Yes. Book a site visit through the enquiry form and our Relationship Manager will arrange a personalised tour of Laadli Shyamavan."],
    ],
    cta: { kicker: "Begin Your Next Chapter", title: "Make Your Home in the Land of Shyam Ji", text: "A peaceful township, sacred surroundings and a town growing with purpose. Visit Laadli Shyamavan and see the place for yourself." },
    disclaimer: "The images, layouts and visuals shown are artistic impressions and are for representation purposes only. Amenities, specifications, infrastructure plans and travel times are indicative and subject to change. This page does not constitute an offer or contract. Please verify all details, including approvals, plot sizes, pricing and terms, with our sales team before making any decision.",
  },
  {
    slug: "laadli-radhavan", name: "Laadli Radhavan",
    eyebrow: "Coming Soon · Vrindavan",
    title: "Our Next Community in the Land of Shri Krishna",
    tagline: "Pre-launch registrations are open. Register now to hear first about plots, prices and the layout.",
    hero: { film: "/video/radhavan", walkthrough: "https://otherassets.blob.core.windows.net/laadli/Laadli%20Radhavan_Rev01.mp4" },
    facts: [["Location", "Vrindavan"], ["Status", "Coming soon"], ["Developer", "Laadli Group"]],
    about: { kicker: "About the Project", title: "A New Address in Braj", paras: ["Laadli Radhavan is the upcoming community by Laadli Group in Vrindavan. Details of the location, layout, plot sizes and pricing will be shared with registered buyers first."], quick: [] },
    faqs: [
      ["When will Laadli Radhavan launch?", "Pre-launch registrations are open now. Register your interest and our team will share launch details with you first."],
      ["How do I get details on plots and prices?", "Call +91 703-703-0598 or use the enquiry form, and our sales team will send you the latest details."],
    ],
    cta: { kicker: "Register Your Interest", title: "Be the First to Know", text: "Share your details and our team will reach out as soon as Laadli Radhavan opens." },
    disclaimer: "The images and visuals shown are artistic impressions and are for representation purposes only. This page does not constitute an offer or contract. Please verify all details with our sales team before making any decision.",
  },
];
