import { Link } from "react-router-dom";
import { Icon } from "../lib";
import { business } from "../business";
import { policies, type PolicyType } from "../policies";

export function PolicyNavigation({ current }: { current: string }) {
  return (
    <nav className="legal-page-navigation" aria-label="Legal information">
      {Object.entries(policies).map(([type, policy]) => (
        <Link
          key={type}
          to={`/legal/${type}`}
          aria-current={current === type ? "page" : undefined}
        >
          {policy.title}
        </Link>
      ))}
    </nav>
  );
}
export default function PolicyInformation({ type }: { type: PolicyType }) {
  const policy = policies[type];
  return (
    <article className="legal-page panel">
      <PolicyNavigation current={type} />
      <span className="eyebrow">QUIZZOORA</span>
      <h1>{policy.title}</h1>
      <p className="policy-date">
        Last updated {business.policyDate} - Version {business.policyVersion}
      </p>
      <p>{policy.introduction}</p>
      <div className="policy-merchant">
        <strong>{business.company}</strong>
        <address>
          {business.address}, {business.country}
        </address>
        <a href={business.website}>{business.domain}</a>
        <a href={`mailto:${business.supportEmail}`}>{business.supportEmail}</a>
        <a href={business.phoneHref}>{business.phone}</a>
      </div>
      <nav className="policy-contents" aria-label="On this page">
        {policy.sections.map(([title], index) => (
          <a href={`#policy-section-${index + 1}`} key={title}>
            {title}
          </a>
        ))}
      </nav>
      {policy.sections.map(([title, text], index) => (
        <section id={`policy-section-${index + 1}`} key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
      {type === "privacy" && (
        <p>
          Data protection complaints:{" "}
          <a href="https://www.aki.ee/en" target="_blank" rel="noreferrer">
            Estonian Data Protection Inspectorate
          </a>
          .
        </p>
      )}
      {["terms", "refunds"].includes(type) && (
        <p>
          Consumer assistance:{" "}
          <a href="https://ttja.ee/en" target="_blank" rel="noreferrer">
            Estonian Consumer Protection and Technical Regulatory Authority
          </a>{" "}
          and{" "}
          <a
            href="https://www.eccnet.eu/consumer-rights"
            target="_blank"
            rel="noreferrer"
          >
            European Consumer Centres Network
          </a>
          .
        </p>
      )}
      <div className="policy-contact">
        <Icon name="Mail" size={22} />
        <div>
          <strong>Questions about this policy?</strong>
          <a href={`mailto:${business.supportEmail}`}>
            {business.supportEmail}
          </a>
        </div>
        <Link className="text-btn" to="/help">
          Help & contact
          <Icon name="ArrowRight" size={16} />
        </Link>
      </div>
    </article>
  );
}
