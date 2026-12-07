import { Link } from "react-router-dom";
import { Icon } from "../lib";
import { business } from "../business";

const groups = [
  {
    title: "Explore",
    links: [
      ["Explore quizzes", "/explore"],
      ["Leaderboard", "/leaderboard"],
      ["Live competitions", "/live"],
      ["Tournaments", "/tournaments"],
    ],
  },
  {
    title: "Your account",
    links: [
      ["Dashboard", "/dashboard"],
      ["My activity", "/activity"],
      ["My wallet", "/wallet"],
      ["Saved quizzes", "/library"],
    ],
  },
  {
    title: "Help & resources",
    links: [
      ["How it works", "/how-it-works"],
      ["Help & contact", "/help"],
      ["Coin store", "/store"],
      ["Hosting plans", "/hosting"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Terms & conditions", "/legal/terms"],
      ["Privacy policy", "/legal/privacy"],
      ["Refund policy", "/legal/refunds"],
      ["Cookies & storage", "/legal/cookies"],
      ["Payments & delivery", "/legal/payments"],
    ],
  },
];

export default function AppFooter() {
  return (
    <footer className="app-footer product-footer" aria-label="Quizzoora footer">
      <div className="product-footer-main">
        <div className="product-footer-brand">
          <Link to="/" className="footer-logo" aria-label="Quizzoora home">
            quizzoora.com
          </Link>
          <p>
            Buy coins for paid quiz entries. Entry prices are shown before you
            start.
          </p>
          <Link className="footer-guide-link" to="/store">
            Buy coins
            <Icon name="ArrowRight" size={17} />
          </Link>
        </div>
        {groups.map((group) => (
          <nav
            className="product-footer-group"
            aria-label={`Footer ${group.title}`}
            key={group.title}
          >
            <h2>{group.title}</h2>
            <ul>
              {group.links.map(([label, to]) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="product-footer-company">
        <div>
          <span>Website operator</span>
          <strong>{business.company}</strong>
          <a href={business.phoneHref}>{business.phone}</a>
          <a href={business.website}>{business.domain}</a>
        </div>
        <address>
          <span>Company address</span>
          {business.address}, {business.country}
        </address>
        <div>
          <span>Support & payment enquiries</span>
          <a href={`mailto:${business.supportEmail}`}>
            {business.supportEmail}
          </a>
          <Link to="/help">
            Contact our team
            <Icon name="ArrowUpRight" size={13} />
          </Link>
        </div>
      </div>
      <div className="product-footer-payments">
        <div className="footer-payment-information">
          <h2>Payment information</h2>
          <p>
            Review your coin quantity, payment amount and currency before you
            confirm a purchase.
          </p>
          <Link to="/legal/payments">
            Payments & digital delivery
            <Icon name="ArrowUpRight" size={15} />
          </Link>
        </div>
        <div className="footer-card-networks">
          <div
            className="footer-payment-logos"
            role="group"
            aria-label="Card network logos"
          >
            <span className="footer-payment-card">
              <img
                src="/payment-brands/visa.svg"
                width="64"
                height="40"
                alt="Visa"
              />
            </span>
            <span className="footer-payment-card">
              <img
                src="/payment-brands/mastercard.svg"
                width="64"
                height="40"
                alt="Mastercard"
              />
            </span>
          </div>
          <Link to="/store">
            See checkout availability
            <Icon name="ArrowUpRight" size={13} />
          </Link>
          <small>Available methods are confirmed at checkout.</small>
        </div>
      </div>
      <div className="product-footer-bottom">
        <p>
          © {new Date().getFullYear()} {business.company}. Quizzoora ·{" "}
          {business.domain}
        </p>
        <div>
          <span className="age-badge">18+</span>
          <span>For adults aged 18 and over.</span>
        </div>
      </div>
    </footer>
  );
}
