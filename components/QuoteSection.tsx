"use client";

import { useRef, useState, type FormEvent } from "react";

const eventTypes = [
  "Indoor Event",
  "Outdoor Event",
  "Concert / Festival",
  "Golf Tournament",
  "Sporting Event",
  "Graduation / Commencement",
  "Corporate Event",
  "Public / Community Event",
  "Other",
];

const attendanceRanges = [
  "Under 250",
  "250–500",
  "500–1,000",
  "1,000–2,500",
  "2,500–5,000",
  "5,000–10,000",
  "10,000+",
  "Not sure yet",
];

const services = [
  { value: "staging_platforms", label: "Staging / Platforms" },
  { value: "bleachers_seating", label: "Bleachers / Seating" },
  { value: "stage_barricades", label: "Stage Barricades" },
  { value: "bike_rack_walkways", label: "Bike Rack / Walkways" },
  { value: "ramps_stairs_bridges", label: "Ramps / Stairs / Bridges" },
  { value: "tents", label: "Tents" },
  { value: "not_sure", label: "Not sure yet" },
];

type SubmitStatus = "idle" | "sending" | "success" | "error";

function QuotePitch() {
  return (
    <div className="pitch">
      <div className="kicker" style={{ color: "#75d9b3" }}>
        START YOUR EVENT QUOTE
      </div>
      <h2>Tell us what you&apos;re building.</h2>
      <p>
        Give us the event date, location, attendance and what you need.
        That&apos;s enough to start the conversation.
      </p>
      <div className="steps">
        <div className="step">
          <div className="stepnum">1</div>
          <div>
            <strong>Event basics</strong>
            <span>Date, venue, city and event type.</span>
          </div>
        </div>
        <div className="step">
          <div className="stepnum">2</div>
          <div>
            <strong>Crowd size</strong>
            <span>Estimated attendance helps scale the solution.</span>
          </div>
        </div>
        <div className="step">
          <div className="stepnum">3</div>
          <div>
            <strong>Equipment needs</strong>
            <span>Staging, seating, barricades, access and more.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function QuoteSection() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const thanksRef = useRef<HTMLDivElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload: Record<string, string | string[]> = {};
    formData.forEach((value, key) => {
      if (typeof value !== "string") return;
      const current = payload[key];
      if (current === undefined) {
        payload[key] = value;
      } else if (Array.isArray(current)) {
        current.push(value);
      } else {
        payload[key] = [current, value];
      }
    });

    if (Array.isArray(payload.services)) {
      payload.services = payload.services.join(", ");
    }

    setStatus("sending");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Request failed");

      form.reset();
      setStatus("success");
      window.setTimeout(() => {
        thanksRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 50);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="funnel" id="quote">
      <div className="wrap funnel-grid">
        <QuotePitch />

        {status === "success" ? (
          <div id="quote-thanks" className="formbox" ref={thanksRef}>
            <h3>Thanks — we got your quote request.</h3>
            <div className="sub">
              Keith will review the details and get back to you shortly. A
              confirmation email is on the way.
            </div>
          </div>
        ) : (
          <form className="formbox" id="quote-form" onSubmit={handleSubmit}>
            <h3>Request a Free Event Quote</h3>
            <div className="sub">Fast form. No obligation.</div>

            <div className="grid2">
              <div className="field">
                <label htmlFor="contact_name">Contact name *</label>
                <input
                  id="contact_name"
                  name="contact_name"
                  required
                  placeholder="Your name"
                  autoComplete="name"
                />
              </div>
              <div className="field">
                <label htmlFor="company">Company / organization</label>
                <input
                  id="company"
                  name="company"
                  placeholder="Company name"
                  autoComplete="organization"
                />
              </div>
            </div>
            <div className="grid2">
              <div className="field">
                <label htmlFor="email">Email *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  autoComplete="email"
                />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone *</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="Best number"
                  autoComplete="tel"
                />
              </div>
            </div>
            <div className="grid2">
              <div className="field">
                <label htmlFor="event_date">Event date *</label>
                <input id="event_date" name="event_date" type="date" required />
              </div>
              <div className="field">
                <label htmlFor="event_location">Event location *</label>
                <input
                  id="event_location"
                  name="event_location"
                  required
                  placeholder="City, state or venue"
                />
              </div>
            </div>
            <div className="grid2">
              <div className="field">
                <label htmlFor="event_type">Event type *</label>
                <select id="event_type" name="event_type" required defaultValue="">
                  <option value="">Select event type</option>
                  {eventTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="attendance">Estimated attendance *</label>
                <select id="attendance" name="attendance" required defaultValue="">
                  <option value="">Select crowd size</option>
                  {attendanceRanges.map((range) => (
                    <option key={range}>{range}</option>
                  ))}
                </select>
              </div>
            </div>

            <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
              <legend
                style={{
                  display: "block",
                  fontWeight: 800,
                  fontSize: 12,
                  color: "var(--navy)",
                  marginBottom: 6,
                  padding: 0,
                }}
              >
                What do you need?
              </legend>
              <div className="checks">
                {services.map((service) => (
                  <label className="check" key={service.value}>
                    <input name="services" value={service.value} type="checkbox" />
                    {service.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="field" style={{ marginTop: 12 }}>
              <label htmlFor="event_details">Event details</label>
              <textarea
                id="event_details"
                name="event_details"
                placeholder="Venue details, timing, dimensions, crowd flow, special requirements..."
              />
            </div>
            <p className="legal-consent">
              By submitting this form, you agree to be contacted regarding your
              inquiry by Renegade Staging by phone, email and/or text message.
              Message and data rates may apply. Message frequency may vary.
              Consent is not a condition of purchase. Reply STOP to opt out or
              HELP for help. See the <a href="#privacy">Privacy Policy</a>,{" "}
              <a href="#terms">Terms &amp; Conditions</a> and{" "}
              <a href="#sms">SMS Terms</a>.
            </p>
            <div className="ad-trust">
              <span>Free quote</span>
              <span>No obligation</span>
              <span>Experienced event team</span>
            </div>
            <button
              className="btn primary submit"
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending..." : "Request My Free Quote"}
            </button>
            {status === "error" && (
              <p className="form-error" role="alert">
                Something went wrong sending your request. Please try again or
                email{" "}
                <a href="mailto:Keith@thekeithhopkins.com">
                  Keith@thekeithhopkins.com
                </a>
                .
              </p>
            )}
            <p className="fine">
              Renegade Staging • staging.thekeithhopkins.com • Quote requests
              are routed to{" "}
              <a href="mailto:Keith@thekeithhopkins.com">
                Keith@thekeithhopkins.com
              </a>
              .
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
