import { useNavigate } from "react-router-dom";
import { questions } from "../data/questions";

const GROUP_SIZE = 10;

const LEVEL_CONFIG = {
  beginner: {
    title: "Beginner",
    subtitle: "Python Basics",
    description: "Start with syntax, variables, data types, and simple logic.",
  },
  intermediate: {
    title: "Intermediate",
    subtitle: "Core Practice",
    description: "Work with methods, collections, functions, and control flow.",
  },
  advanced: {
    title: "Advanced",
    subtitle: "Deep Concepts",
    description: "Tackle generators, internals, and advanced Python behavior.",
  },
};

function Home() {
  const navigate = useNavigate();

  const levels = Object.entries(LEVEL_CONFIG).map(([key, value]) => {
    const totalQuestions = questions[key]?.length ?? 0;
    const groupCount = Math.max(1, Math.ceil(totalQuestions / GROUP_SIZE));

    return {
      key,
      ...value,
      totalQuestions,
      groupCount,
    };
  });

  return (
    <div className="home-screen">
      <section className="home-hero">
        <p className="home-badge">Python Quiz Hub</p>
        <h1>Choose Quiz Types, Explore Features, and Learn in Smart Groups</h1>
        <p>
          Each level is split into small quiz groups so users can complete questions comfortably
          with better focus and progress.
        </p>
      </section>

      <section className="home-features">
        <article className="home-feature-card">
          <h3>Grouped Quizzes</h3>
          <p>Each level is divided into groups of 10 questions for better completion rate.</p>
        </article>
        <article className="home-feature-card">
          <h3>Clear Progress</h3>
          <p>Users see question number, group info, and completion summary on each run.</p>
        </article>
        <article className="home-feature-card">
          <h3>Level-based Learning</h3>
          <p>Beginner, Intermediate, and Advanced tracks with focused topic coverage.</p>
        </article>
      </section>

      <section className="home-level-grid">
        {levels.map((level) => (
          <article key={level.key} className={`home-level-card level-${level.key}`}>
            <p className="level-subtitle">{level.subtitle}</p>
            <h2>{level.title}</h2>
            <p>{level.description}</p>

            <div className="level-stats">
              <span>{level.totalQuestions} Questions</span>
              <span>{level.groupCount} Groups</span>
            </div>

            <button
              className="level-primary-btn"
              onClick={() => navigate(`/quiz/${level.key}?group=1`)}
            >
              Start Group 1
            </button>

            <div className="group-chip-list">
              {Array.from({ length: level.groupCount }, (_, index) => {
                const groupNumber = index + 1;
                return (
                  <button
                    key={`${level.key}-${groupNumber}`}
                    className="group-chip"
                    onClick={() => navigate(`/quiz/${level.key}?group=${groupNumber}`)}
                  >
                    Group {groupNumber}
                  </button>
                );
              })}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default Home;
