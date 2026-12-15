const services = [
  {
    icon: "◼",
    title: "Staging & Platforms",
    detail: "Stages, decks, risers and temporary platforms.",
  },
  {
    icon: "▤",
    title: "Bleachers & Seating",
    detail: "Spectator seating and covered grandstands.",
  },
  {
    icon: "▦",
    title: "Barricades & Bike Rack",
    detail: "Stage barricade, walkway and queue control.",
  },
  {
    icon: "↗",
    title: "Ramps, Stairs & Bridges",
    detail: "Access solutions designed around the site.",
  },
];

export default function WorkSection() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="head">
          <div className="copy">
            <div className="kicker">
              EVENT INFRASTRUCTURE THAT LOOKS THE PART
            </div>
            <h2>
              Not just equipment.
              <br />
              A better event flow.
            </h2>
          </div>
          <p>
            Make it easy for guests to see, move, enter and enjoy the event —
            with equipment scaled to the venue and attendance.
          </p>
        </div>

        <div className="media-grid">
          <div className="media golf">
            <div className="media-copy">
              <span className="tag">Golf &amp; Sports</span>
              <h3>Covered spectator viewing</h3>
              <p>
                Elevated grandstands and hospitality viewing built for long
                event days and large crowds.
              </p>
            </div>
          </div>
          <div className="media barrier">
            <div className="media-copy">
              <span className="tag">Concerts</span>
              <h3>Professional crowd control</h3>
              <p>
                Stage-front barriers and controlled lanes that keep guests and
                production moving.
              </p>
            </div>
          </div>
        </div>

        <div className="services">
          {services.map((service) => (
            <div className="service" key={service.title}>
              <div className="icon" aria-hidden="true">
                {service.icon}
              </div>
              <b>{service.title}</b>
              <span>{service.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
