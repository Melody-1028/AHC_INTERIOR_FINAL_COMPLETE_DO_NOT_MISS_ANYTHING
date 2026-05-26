"use client";

export default function Home() {
  const services = [
    {
      title: "Residential Structural Engineering",
      desc: "Structural engineering solutions for custom homes, granny flats, duplexes, renovations, upper-storey additions and small residential developments across Sydney and NSW."
    },
    {
      title: "Commercial Structural Design",
      desc: "Engineering consultancy for small commercial buildings, refurbishment works, retail upgrades and mixed-use projects where practical construction support is required."
    },
    {
      title: "Structural Alterations",
      desc: "Beam design, wall removals, structural openings and engineering support for residential renovation and modification works."
    },
    {
      title: "Retaining Wall Engineering",
      desc: "Residential retaining wall design, excavation support, structural assessments and drainage coordination services."
    },
    {
      title: "Construction Support",
      desc: "Construction stage inspections, builder coordination, engineering certification and practical site support."
    },
    {
      title: "Engineering Reports",
      desc: "Structural inspections, dilapidation reports, engineer certifications and council compliance documentation."
    }
  ];

  const projects = [
    {
      title: "Blacktown Hospital Works Support",
      image: "https://fv.com.au/hubfs/Blacktown%20Hospital%20compressed.jpg",
      location: "Blacktown, NSW",
      type: "Healthcare Refurbishment & Construction Support",
      desc: "Construction-stage engineering support for healthcare facility works, with a focus on staged access, existing structure coordination, services penetrations, builder queries and compliance-focused site delivery."
    },
    {
      title: "Sydney Uni Building G04 Bathroom Refurbishment",
      image: "https://www.sydney.edu.au/content/dam/campus-facilities-and-amenities/buildings/wilkinson-building.jpg",
      location: "Camperdown, NSW",
      type: "Internal Refurbishment Support",
      desc: "Structural review and refurbishment support associated with internal bathroom upgrade works, including wall modification checks, wet-area coordination, floor support considerations and practical construction sequencing within an occupied education facility."
    },
    {
      title: "Bondi Pavilion Full Refurbishment",
      image: "https://media4.architecturemedia.net/site_media/media/cache/a6/26/a6264a2aaa10eeb4dca381f58c764529.jpg",
      location: "Bondi, NSW",
      type: "Heritage Refurbishment Support",
      desc: "Refurbishment-oriented engineering and construction support involving existing structure coordination, remedial considerations, building services integration and staged works within a high-profile public facility environment."
    },
    {
      title: "Villawood Detention Centre Stage 2",
      image: "https://lirp.cdn-website.com/83ecb7e2/dms3rep/multi/opt/img01-453x292-1920w.jpg",
      location: "Villawood, NSW",
      type: "Staged Facility Upgrade Support",
      desc: "Construction support for staged facility upgrade works, including contractor coordination, structural review support, access sequencing and compliance-focused delivery considerations for secure operating environments."
    },
    {
      title: "Residential House Extension Engineering",
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1800&auto=format&fit=crop",
      location: "Rouse Hill, NSW",
      type: "Residential Structural Engineering",
      desc: "Structural engineering design and construction support for a residential house extension including beam design, footing upgrades, wall removal engineering and council documentation."
    },
    {
      title: "Granny Flat Structural Design",
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1800&auto=format&fit=crop",
      location: "Kellyville, NSW",
      type: "Small Residential Development",
      desc: "Engineering documentation and practical design support for a small-scale granny flat project including footing, slab and structural framing considerations."
    }
  ];

  const referrals = [
    {
      name: "Residential Builder",
      text: "AHC INTERIOR provided practical engineering support with fast turnaround times and clear communication throughout construction."
    },
    {
      name: "Refurbishment Contractor",
      text: "The team understood construction sequencing and provided practical advice for working around existing structures and site conditions."
    },
    {
      name: "Architectural Designer",
      text: "The engineering team worked closely with our design consultants and builders to deliver practical outcomes."
    }
  ];

  const process = [
    {
      title: "Initial Consultation & Project Review",
      desc: "Reviewing architectural plans, residential construction requirements, refurbishment scope, site conditions and project objectives to determine the most suitable engineering approach."
    },
    {
      title: "Structural Concept Development",
      desc: "Developing practical structural systems including footing layouts, slab design, framing systems, retaining wall concepts, beam coordination and existing-structure integration."
    },
    {
      title: "Engineering Calculations & Documentation",
      desc: "Preparing structural calculations, engineering drawings and documentation aligned with Australian Standards and construction requirements."
    },
    {
      title: "Consultant & Builder Coordination",
      desc: "Working closely with architects, certifiers, builders and contractors to streamline approvals, resolve construction queries and support project delivery."
    },
    {
      title: "Construction Stage Inspections",
      desc: "Undertaking site inspections during footing, slab, reinforcement, steel, framing and refurbishment stages to verify construction compliance and structural integrity."
    },
    {
      title: "Final Certification & Completion",
      desc: "Providing engineering certification, compliance documentation and practical support to assist project completion and council requirements."
    }
  ];

  return (
    <main>
      <header className="header">
        <div className="container header-inner">
          <div>
            <div className="brand">AHC INTERIOR</div>
            <div className="tagline">Engineering & Construction Support</div>
          </div>
          <nav className="nav">
            <a href="#home">Home</a>
            <a href="#services">Our Services</a>
            <a href="#about">About Us</a>
            <a href="#projects">Projects</a>
            <a href="#referrals">Customer Referrals</a>
            <a href="#process">Engineering Process</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="eyebrow">Residential Engineering & Construction Support Company</div>
            <h1>Structural Engineering Solutions Designed Around Real Construction Outcomes</h1>
            <p>AHC INTERIOR provides residential engineering consultancy and practical construction support services for homeowners, builders, developers and refurbishment contractors across Sydney and New South Wales.</p>
            <div className="hero-actions">
              <a href="#contact" className="btn-primary">Discuss Your Project</a>
              <a href="#projects" className="btn-outline">View Projects</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section light">
        <div className="container stats-grid">
          {[
            ["300+", "Residential & Refurbishment Projects Delivered"],
            ["12+", "Years Combined Industry Experience"],
            ["24hr", "Typical Response Time"],
            ["NSW", "Engineering + Construction Support"]
          ].map((item) => (
            <div className="stat-card" key={item[1]}>
              <h3>{item[0]}</h3>
              <p>{item[1]}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <div>
            <div className="eyebrow" style={{ color: "#475569" }}>Engineering Services</div>
            <h2 className="section-title">Engineering & Construction Support Services</h2>
            <p className="section-desc">Practical engineering and construction support for residential building projects, refurbishment works, granny flats, renovations, retaining walls and structural alteration works.</p>
          </div>

          <div className="grid-3">
            {services.map((service) => (
              <div className="service-card" key={service.title}>
                <div className="service-icon"></div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section dark">
        <div className="container">
          <div className="grid-2">
            <div>
              <div className="eyebrow">About AHC INTERIOR</div>
              <h2 className="section-title">Engineering Capability Backed By Practical Construction Knowledge</h2>
              <p className="section-desc">AHC INTERIOR provides both residential engineering consultancy and practical construction support services for homeowners, builders, developers and refurbishment contractors across Sydney and New South Wales.</p>
              <p className="section-desc">Our experience across residential and refurbishment construction environments allows us to support projects from early design coordination through to construction stage inspections and practical site support.</p>
              <p className="section-desc">We focus on practical, buildable and cost-effective engineering outcomes aligned with Australian Standards and real construction conditions.</p>
            </div>
            <img className="about-image" src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1800&auto=format&fit=crop" alt="Residential construction support" />
          </div>

          <div className="grid-3" style={{ marginTop: "56px" }}>
            {["Residential Structural Design", "Refurbishment Support", "Construction Stage Inspections"].map((item) => (
              <div className="dark-card" key={item}>
                <h3>{item}</h3>
                <p>Practical engineering support designed for real construction and refurbishment projects.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section light">
        <div className="container">
          <div>
            <div className="eyebrow" style={{ color: "#475569" }}>Projects</div>
            <h2 className="section-title">Residential, Refurbishment & Construction Support Experience</h2>
            <p className="section-desc">Our project experience includes residential house extensions, granny flats, retaining walls, bathroom refurbishments, public facility refurbishment support, healthcare works coordination and staged facility upgrade support.</p>
          </div>

          <div className="grid-3">
            {projects.map((project) => (
              <div className="project-card" key={project.title}>
                <img src={project.image} alt={project.title} />
                <div className="project-body">
                  <div className="project-location">{project.location}</div>
                  <div className="project-type">{project.type}</div>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                  <div className="bullets">
                    <div>• Structural review and documentation</div>
                    <div>• Builder and consultant coordination</div>
                    <div>• Construction-stage support</div>
                    <div>• Australian Standards compliance focus</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="referrals" className="section">
        <div className="container">
          <div>
            <div className="eyebrow" style={{ color: "#475569" }}>Customer Referrals</div>
            <h2 className="section-title">Trusted By Builders, Designers & Property Owners</h2>
          </div>

          <div className="grid-3">
            {referrals.map((item) => (
              <div className="referral-card" key={item.name}>
                <h3>{item.name}</h3>
                <p>“{item.text}”</p>
                <div style={{ color: "#eab308", fontSize: "22px" }}>★★★★★</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="section light">
        <div className="container grid-2">
          <div>
            <div className="eyebrow" style={{ color: "#475569" }}>Engineering Process</div>
            <h2 className="section-title">A Structured Approach To Project Delivery</h2>
            {process.map((step, index) => (
              <div className="process-step" key={step.title}>
                <div className="process-number">{index + 1}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p className="section-desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div>
            <img className="process-image" src="https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=1800&auto=format&fit=crop" alt="Engineering process" />
            <div className="feature-card" style={{ marginTop: "28px" }}>
              <h3>Practical Support From Design Through Construction</h3>
              <p>Our team understands that successful engineering outcomes require more than calculations and drawings. We focus on delivering practical solutions that integrate efficiently with real residential and refurbishment construction environments.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <div className="eyebrow" style={{ color: "#475569" }}>Contact Us</div>
          <h2 className="section-title">Discuss Your Next Engineering Or Construction Support Project</h2>
          <div className="contact-grid">
            <div className="contact-card" style={{ textAlign: "left" }}>
              <h3>Phone</h3>
              <p>0402766466</p>
            </div>
            <div className="contact-card" style={{ textAlign: "left" }}>
              <h3>Email</h3>
              <p>office@ahcinterior.com.au</p>
            </div>
            <div className="contact-card" style={{ textAlign: "left" }}>
              <h3>Office</h3>
              <p>Unit G01, 5 Money Close<br />Rouse Hill NSW 2155</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        © AHC INTERIOR. Engineering & Construction Support.
      </footer>
    </main>
  );
}
