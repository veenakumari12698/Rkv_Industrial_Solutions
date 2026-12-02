
import Link from "next/link";

const items = [
  [
    "MRO – Global Sourcing",
    "mro-global-sourcing",
    "Global sourcing of maintenance, repair and operations materials, spare parts and industrial supplies."
  ],
  [
    "CAPEX – Industrial Equipment Supply",
    "capex-material-supply",
    "Industrial equipment and material sourcing for capital expenditure projects, with supplier coordination and delivery support."
  ],
  [
    "Procurement Consulting – CAPEX & OPEX",
    "procurement-consulting",
    "Procurement strategy, supplier evaluation, cost optimization and purchasing support for CAPEX and OPEX requirements."
  ],
  [
    "Installation & Maintenance Services",
    "installation-commissioning-maintenance-repair",
    "Industrial equipment installation, commissioning, maintenance and repair coordination."
  ],
  [
    "Procurement Audit",
    "procurement-audit",
    "Independent review of procurement processes, supplier controls, purchasing approvals and commercial practices."
  ],
  [
    "Internal Audit",
    "internal-audit",
    "Business process reviews, internal controls, risk identification and operational audit support."
  ],
  [
    "Electrical Equipment Supply & Services",
    "electrical-equipment-supply-services",
    "Industrial electrical equipment, components, sourcing and related service coordination."
  ],
  [
    "Civil Construction Work",
    "civil-construction-work",
    "Industrial civil construction, infrastructure development, site preparation and project coordination."
  ],
  [
    "Fire & Safety Equipment Supply & Services",
    "safety-industrial-equipment-supply",
    "Fire protection equipment, industrial safety products, PPE and workplace protection solutions."
  ],
  [
    "Mechanical Design & 3D CAD Services",
    "mechanical-design-3d-cad-service",
    "Mechanical engineering design, 3D CAD modelling, technical drawings and design modification support."
  ],
  [
    "All Types of Mechanical Works",
    "all-mechanical-work",
    "Industrial mechanical fabrication, repair, modification, installation and maintenance support."
  ]
];

export default function Services() {
  return (
    <main>
      <section className="pageHero">
        <div className="container">
          <span className="eyebrow">OUR SUPPLY & SERVICES</span>

          <h1>
            Complete Industrial Supply, Procurement
            & Engineering Solutions
          </h1>

          <p>
            RKV Industrial Solutions provides MRO global sourcing,
            CAPEX industrial equipment supply, procurement consulting,
            installation, electrical, civil construction, fire safety
            and mechanical engineering solutions.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="serviceList">
            {items.map(([title, slug, description], index) => (
              <Link
                className="serviceRow"
                href={`/services/${slug}`}
                key={slug}
              >
                <div className="serviceNo">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <img
                  src={`/images/services/${slug}.jpg`}
                  alt={`${title} - RKV Industrial Solutions`}
                  loading="lazy"
                />

                <div>
                  <span className="eyebrow dark">
                    RKV INDUSTRIAL SOLUTIONS
                  </span>

                  <h2>{title}</h2>

                  <p>{description}</p>
                </div>

                <strong aria-hidden="true">↗</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHATSAPP */}
      <a
        className="floatingWhatsApp"
        href="https://wa.me/918789856983"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with RKV Industrial Solutions on WhatsApp"
      >
        <span>◔</span>
        <b>WhatsApp</b>
      </a>
    </main>
  );
}
