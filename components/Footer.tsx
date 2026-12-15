export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <strong>RENEGADE STAGING</strong>
            <br />
            Concept to completion — event rental solutions.
            <div className="company-meta">
              Head Office: 34550 Glendale Street, Livonia, MI 48150.
              <br />
              Phone: (734) 542-4000 • Mon–Fri 9am–5pm
              <br />
              Indoor &amp; Outdoor Events • Seating/Bleachers/Chairs •
              Barricades • Stairs/Ramps/Bridges • Tents
            </div>
          </div>
          <div>staging.thekeithhopkins.com</div>
        </div>

        <div className="legalbar">
          <div className="legal-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms &amp; Conditions</a>
            <a href="#security">Security &amp; Data Protection</a>
            <a href="#sms">SMS Terms</a>
          </div>
          <div className="legal-panels">
            <details id="privacy">
              <summary>Privacy Policy</summary>
              <p>
                Renegade Staging collects information you voluntarily provide
                through this website, including contact information, company or
                organization information, event details, event location and
                service needs. We use this information to respond to inquiries,
                prepare quotes, communicate about requested services and manage
                customer relationships. Information may be processed or stored
                through service providers used for website hosting, CRM, email,
                analytics and advertising. We do not sell personal information
                as a lead list. To ask about information submitted through this
                website, contact{" "}
                <a href="mailto:Keith@thekeithhopkins.com">
                  Keith@thekeithhopkins.com
                </a>
                .
              </p>
            </details>
            <details id="terms">
              <summary>Terms &amp; Conditions</summary>
              <p>
                This website is provided for general information and quote
                requests. Submitting a form does not create a contract,
                guarantee availability or establish final pricing. Event scope,
                equipment availability, scheduling, pricing, delivery,
                installation and other project terms are subject to
                confirmation and any applicable written agreement with Renegade
                Staging.
              </p>
              <div className="official-alignment">
                <strong>Built for corporate events, sports &amp; entertainment.</strong>
                <span>
                  High-quality rental equipment plus custom-built solutions for
                  unique event requirements.
                </span>
              </div>
            </details>
            <details id="security">
              <summary>Security &amp; Data Protection</summary>
              <p>
                Reasonable administrative and technical safeguards are used to
                protect information submitted through this website. The live
                site should use HTTPS/SSL and secure form processing. Do not
                submit payment card data, government identification numbers or
                other highly sensitive information through this quote form.
              </p>
            </details>
            <details id="sms">
              <summary>SMS Terms</summary>
              <p>
                If you provide a mobile number and submit the form, you agree
                that Renegade Staging may contact you about your inquiry by text
                message. Message frequency may vary. Message and data rates may
                apply. Consent is not a condition of purchase. Reply STOP to opt
                out of text messages or HELP for help. Carriers are not liable
                for delayed or undelivered messages.
              </p>
            </details>
          </div>
        </div>
      </div>
    </footer>
  );
}
