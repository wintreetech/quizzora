import { Link } from "react-router-dom";
import { useApp } from "../lib";
import QuizCatalogue from "../components/QuizCatalogue";
export default function Discover({ library = false }: { library?: boolean }) {
  const { user, auth } = useApp();
  return (
    <div className="explore-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">
            {library ? "YOUR NEXT GOOD FIND" : "A WORLD OF GOOD QUESTIONS"}
          </span>
          <h1>{library ? "Your saved quizzes" : "Explore quizzes"}</h1>
          <p>
            {library
              ? "Every quiz you saved, with its current entry price and your progress."
              : "Compare subjects, difficulty and entry prices to find your next quiz."}
          </p>
        </div>
        {user ? (
          <Link to="/dashboard" className="btn outline">
            My dashboard
          </Link>
        ) : (
          <button className="btn primary" onClick={() => auth("register")}>
            Start playing
          </button>
        )}
      </div>
      <QuizCatalogue library={library} />
    </div>
  );
}
