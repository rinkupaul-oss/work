
import Link from "next/link";

const projects = [
  {
    id: 1,
    style: "orange-preview",
    title: "brandbyte.",
    name: "Brand Identity",
    description: "Logo direction, color system and typography.",
    category: "Branding",
    number: "01",
  },
  {
    id: 2,
    style: "dark-preview",
    title: "MAKE IT MATTER.",
    name: "Creative Campaign",
    description: "Creative direction, ad messaging and visuals.",
    category: "Campaign",
    number: "02",
  },
  {
    id: 3,
    style: "cream-preview",
    title: "YOUR NEXT CHAPTER.",
    name: "Digital Experience",
    description: "Social design and digital content planning.",
    category: "Digital",
    number: "03",
  },
];

export default function Work() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="kicker">OUR CREATIVE WORK</span>

          <h1>
            Ideas shaped into
            <br />
            <em>visual experiences.</em>
          </h1>

          <p className="lead">
            A selection of concept projects showing how we
            approach brand identity, creative campaigns and
            digital experiences.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="project-grid">
            {projects.map((project) => (
              <article
                className="project-card"
                key={project.id}
              >
                <div
                  className={`preview ${project.style}`}
                >
                  <span>{project.title}</span>

                  <small>
                    {project.category.toUpperCase()}
                  </small>
                </div>

                <div className="project-meta">
                  <div>
                    <span>{project.number}</span>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                  </div>

                  <span>{project.category}</span>
                </div>
              </article>
            ))}
          </div>

          <p className="form-note top-gap">
            These are concept projects created to demonstrate
            our creative capabilities, not client case studies.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container cta">
          <div>
            <h2>
              Let&apos;s create something
              <br />
              extraordinary.
            </h2>

            <p>
              Have a project in mind? We would love
              to hear about it.
            </p>
          </div>

          <Link
            className="button white-button"
            href="/contact"
          >
            Start a project ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
