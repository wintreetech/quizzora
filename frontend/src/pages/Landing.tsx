import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { api, Icon, useApp, useTitle } from "../lib";
import type { Quiz } from "../types";
import AppFooter from "../components/AppFooter";
import { QuizEntryBadge } from "../components/QuizCard";
import LandingArtwork, { SubjectArtwork } from "../components/LandingArtwork";

const subjects = [
  ["Science", "Atom"],
  ["Technology", "Monitor"],
  ["History", "Landmark"],
  ["Business", "Briefcase"],
  ["Geography", "Globe"],
  ["Movies & TV", "Clapperboard"],
];
const questions = [
  [
    "How do I enter a quiz?",
    "Create an account, choose a quiz and review its entry price. Paid quizzes use coins from your wallet. You confirm the fee before an attempt starts.",
  ],
  [
    "What do I get after playing?",
    "Your result includes a score, accuracy and answer explanations. Your dashboard keeps your recent activity, personal progress and earned milestones together.",
  ],
  [
    "How do coin purchases work?",
    "Choose a purchase amount between 10 and 500 in USD or EUR. The store shows your coin allocation and total before payment. Purchases are available when checkout is connected; coins arrive after payment verification.",
  ],
  [
    "Do coins improve my score?",
    "No. Coins pay for entry to paid quizzes. Scores depend on your answers. Coins cannot be transferred or redeemed for cash, and Quizzoora does not offer betting or cash prizes.",
  ],
];

export default function Landing() {
  const { user, loading, auth } = useApp();
  const location = useLocation(),
    navigate = useNavigate();
  const [menu, setMenu] = useState(false);
  const params = new URLSearchParams(location.search);
  const legacyCatalogue =
    [
      "q",
      "category",
      "difficulty",
      "access",
      "sort",
      "page",
      "ids",
      "tab",
    ].some((key) => params.has(key)) || location.hash === "#quiz-list";
  const featured = useQuery({
    queryKey: ["landing-quizzes"],
    queryFn: () => api("/quizzes?access=paid&limit=3&sort=featured"),
    enabled: !user && !legacyCatalogue,
    staleTime: 0,
  });
  useTitle("Online quizzes and competitions");
  if (legacyCatalogue)
    return (
      <Navigate to={`/explore${location.search}${location.hash}`} replace />
    );
  if (user) return <Navigate to="/dashboard" replace />;
  const first: Quiz | undefined = featured.data?.items[0];
  const register = () => auth("register", () => navigate("/dashboard"));
  const signIn = () => auth("login", () => navigate("/dashboard"));
  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="landing-header-inner">
          <Link to="/" className="landing-logo" aria-label="Quizzoora home">
            <span className="landing-brand-mark" aria-hidden="true">
              q
            </span>
            quizzoora<span>.</span>
          </Link>
          <nav
            className={menu ? "landing-nav open" : "landing-nav"}
            id="landing-navigation"
            aria-label="Main navigation"
            onKeyDown={(event) => {
              if (event.key === "Escape") setMenu(false);
            }}
          >
            <Link to="/explore">Explore quizzes</Link>
            <a href="#how-it-works" onClick={() => setMenu(false)}>
              How it works
            </a>
            <Link to="/store">Coin store</Link>
            <Link to="/help">Help</Link>
            <button className="landing-mobile-signin" onClick={signIn}>
              Sign in
            </button>
          </nav>
          <div className="landing-header-actions">
            <button
              className="landing-signin"
              onClick={signIn}
              disabled={loading}
            >
              Sign in
            </button>
            <button
              className="btn primary"
              onClick={register}
              disabled={loading}
            >
              Get started
              <Icon name="ArrowUpRight" size={16} />
            </button>
            <button
              className="landing-menu"
              aria-label={menu ? "Close navigation" : "Open navigation"}
              aria-controls="landing-navigation"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              <Icon name={menu ? "X" : "Menu"} size={22} />
            </button>
          </div>
        </div>
      </header>
      <main id="main-content">
        <section className="landing-hero landing-container">
          <div className="landing-hero-copy">
            <span className="landing-kicker">
              <span />
              A PLACE FOR CURIOUS MINDS
            </span>
            <h1>
              How much do
              <br />
              you <em>really</em>
              <br />
              know?
            </h1>
            <p>
              From the things you love to the things you never knew.
              Find your subject, enter a quiz and put your knowledge to work.
            </p>
            <div className="landing-hero-actions">
              <button
                className="btn primary"
                onClick={register}
                disabled={loading}
              >
                Create account
                <Icon name="ArrowRight" size={18} />
              </button>
              <Link to="/explore" className="landing-text-link">
                Explore quizzes
                <Icon name="ArrowUpRight" size={18} />
              </Link>
            </div>
            <div className="landing-hero-note">
              <Icon name="CheckCircle2" size={17} />
              <span>
                Choose your quiz. Review the entry price. You’re in control.
              </span>
            </div>
          </div>
          <div className="landing-showcase">
            <div className="landing-artwork-panel">
              <div className="landing-showcase-caption">
                <span>THE ART OF KNOWING</span>
                <span>Q / 01</span>
              </div>
              <LandingArtwork />
              <div className="landing-artwork-caption">
                <span>A world of questions.</span>
                <span>A mind of your own.</span>
              </div>
            </div>
            {first ? (
              <article className="landing-featured-quiz">
                <div className="landing-featured-content">
                  <span className="landing-featured-label">
                    IN THE SPOTLIGHT / {first.category}
                  </span>
                  <h2>{first.title}</h2>
                  <div className="landing-featured-facts">
                    <span>{first.questionCount} questions</span>
                    <span>About {first.duration} min</span>
                    <QuizEntryBadge pricing={first.pricing} />
                  </div>
                </div>
                <Link
                  className="landing-spotlight-link"
                  to={`/quiz/${first.id}`}
                  aria-label={`View quiz: ${first.title}`}
                >
                  <Icon name="ArrowUpRight" size={25} />
                </Link>
              </article>
            ) : (
              <div className="landing-showcase-placeholder">
                <Icon name="BookOpen" size={46} />
                <h2>
                  {featured.error
                    ? "Find a quiz that interests you."
                    : "Your next challenge is loading."}
                </h2>
                <Link to="/explore">
                  Open the quiz catalogue
                  <Icon name="ArrowRight" size={17} />
                </Link>
              </div>
            )}
          </div>
        </section>
        <section
          className="landing-subjects landing-container"
          aria-label="Browse quiz subjects"
        >
          <span>Follow your curiosity</span>
          <div>
            {subjects.map(([label, icon]) => (
              <Link
                key={label}
                to={`/explore?category=${encodeURIComponent(label)}`}
              >
                <Icon name={icon as any} size={19} />
                {label}
                <Icon name="ArrowUpRight" size={14} />
              </Link>
            ))}
          </div>
        </section>
        <section className="landing-quiz-section landing-container">
          <div className="landing-section-heading">
            <div>
              <span className="landing-kicker">01 / THE QUIZ COLLECTION</span>
              <h2>
                Something worth<br />
                <em>knowing.</em>
              </h2>
              <p>See the subject, level and entry price before you choose.</p>
            </div>
            <Link className="landing-text-link" to="/explore">
              View all quizzes
              <Icon name="ArrowRight" size={17} />
            </Link>
          </div>
          {featured.isPending ? (
            <div
              className="landing-quiz-grid"
              aria-label="Loading quiz catalogue"
            >
              {[1, 2, 3].map((key) => (
                <div className="landing-quiz-skeleton" key={key} />
              ))}
            </div>
          ) : featured.error ? (
            <div className="landing-catalogue-notice">
              <p>The quiz catalogue could not be loaded. Please try again.</p>
              <button
                className="btn outline"
                onClick={() => void featured.refetch()}
              >
                Retry quizzes
              </button>
            </div>
          ) : featured.data.items.length ? (
            <div className="landing-quiz-grid">
              {featured.data.items.map((quiz: Quiz, index: number) => (
                <article
                  className={`landing-collection-card collection-tone-${index % 3}`}
                  key={quiz.id}
                >
                  <Link
                    to={`/quiz/${quiz.id}`}
                    className="landing-collection-art"
                    aria-label={`View ${quiz.title}`}
                  >
                    <span>
                      {quiz.category}<span>0{index + 1}</span>
                    </span>
                    <SubjectArtwork index={index} category={quiz.category} />
                    <span className="landing-collection-level">
                      {quiz.difficulty === "Easy"
                        ? "Beginner"
                        : quiz.difficulty === "Hard"
                          ? "Advanced"
                          : "Intermediate"}
                      <Icon name="ArrowUpRight" size={18} />
                    </span>
                  </Link>
                  <div className="landing-collection-body">
                    <Link to={`/quiz/${quiz.id}`}>
                      <h3>{quiz.title}</h3>
                    </Link>
                    <p>{quiz.description}</p>
                    <div className="landing-collection-facts">
                      <span>{quiz.questionCount} questions</span>
                      <span>About {quiz.duration} min</span>
                    </div>
                    <div className="landing-collection-entry">
                      <QuizEntryBadge pricing={quiz.pricing} />
                      <Link to={`/quiz/${quiz.id}`}>
                        View quiz<Icon name="ArrowRight" size={17} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="landing-catalogue-notice">
              <p>Browse the catalogue for currently available quizzes.</p>
              <Link to="/explore" className="btn outline">
                Open catalogue
              </Link>
            </div>
          )}
        </section>
        <section className="landing-how" id="how-it-works">
          <div className="landing-container landing-how-inner">
            <div className="landing-section-heading">
              <div>
                <span className="landing-kicker">
                  02 / YOUR FIRST ROUND
                </span>
                <h2>
                  Less setup.<br />
                  <em>More discovery.</em>
                </h2>
                <p>
                  A few simple steps between<br />“I wonder” and “I knew it.”
                </p>
              </div>
              <Link to="/how-it-works" className="landing-text-link">
                Read the full guide
                <Icon name="ArrowRight" size={17} />
              </Link>
            </div>
            <div className="landing-steps">
              {[
                [
                  "01",
                  "Choose your quiz",
                  "Browse by subject and difficulty. Open a quiz to see its questions, timing and entry fee.",
                  "Compass",
                ],
                [
                  "02",
                  "Confirm your entry",
                  "Paid rounds use coins from your wallet. Check the fee and your balance before you start.",
                  "Coins",
                ],
                [
                  "03",
                  "Play and review",
                  "Answer against the timer, see your score and learn from the explanations. Your dashboard saves your progress.",
                  "Target",
                ],
              ].map(([number, title, text, icon]) => (
                <article key={number}>
                  <div>
                    <span>{number}</span>
                    <Icon name={icon as any} size={25} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="landing-wallet landing-container">
          <div>
            <span className="landing-kicker">03 / MAKE IT YOURS</span>
            <h2>
              Your next round.
              <br />
              <em>Your call.</em>
            </h2>
            <p>
              Choose a top-up amount in USD or EUR. Review your coin allocation
              and the exact total before paying. Use your balance for the paid
              quizzes you want to enter.
            </p>
            <Link to="/store" className="btn primary">
              View coin prices
              <Icon name="ArrowRight" size={18} />
            </Link>
            <Link to="/legal/payments" className="landing-text-link">
              Payment & delivery information
            </Link>
          </div>
          <div className="landing-wallet-details">
            <div className="landing-wallet-topline">
              <span>THE QUIZZOORA WALLET</span>
              <Icon name="Wallet" size={22} />
            </div>
            <div className="landing-wallet-range">
              <span>Choose your top-up</span>
              <strong>10<span>—</span>500</strong>
              <span>USD or EUR · coins for paid quiz entry</span>
              <Link to="/store">
                Choose an amount<Icon name="ArrowUpRight" size={19} />
              </Link>
            </div>
            <div>
              <Icon name="Wallet" size={25} />
              <div>
                <h3>Your account, in one place</h3>
                <p>
                  Check your balance, purchases and quiz entries from your
                  wallet.
                </p>
              </div>
            </div>
            <div>
              <Icon name="CheckCircle2" size={25} />
              <div>
                <h3>A clear price before you play</h3>
                <p>
                  You confirm each paid entry. Buying coins never changes your
                  score.
                </p>
              </div>
            </div>
            <div>
              <Icon name="BookOpen" size={25} />
              <div>
                <h3>Results you can come back to</h3>
                <p>
                  Review completed rounds and track your progress in your
                  dashboard.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="landing-faq landing-container">
          <div>
            <span className="landing-kicker">THE USEFUL DETAILS</span>
            <h2>
              Good questions.<br />
              <em>Clear answers.</em>
            </h2>
            <p>Need help with your account or a payment?</p>
            <Link to="/help" className="landing-text-link">
              Contact support
              <Icon name="ArrowUpRight" size={17} />
            </Link>
          </div>
          <div>
            {questions.map(([title, answer]) => (
              <details key={title}>
                <summary>
                  {title}
                  <Icon name="Plus" size={18} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="landing-final">
          <div className="landing-container">
            <div>
              <span className="landing-kicker">THERE’S ALWAYS MORE TO KNOW</span>
              <h2>
                Bring your curiosity.<br />
                <em>We’ll bring the questions.</em>
              </h2>
              <p>
                Create your account and keep your quizzes, results and wallet
                together.
              </p>
            </div>
            <button
              className="btn primary"
              onClick={register}
              disabled={loading}
            >
              Get started with Quizzoora
              <Icon name="ArrowRight" size={18} />
            </button>
          </div>
        </section>
      </main>
      <AppFooter />
    </div>
  );
}
