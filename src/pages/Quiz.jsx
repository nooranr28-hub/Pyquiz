import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import PopupModal from "../components/PopupModal";
import { questions } from "../data/questions";

const GROUP_SIZE = 10;

function QuizGroup({ activeGroup, totalGroups, questionsInGroup, onNavigateHome, onOpenGroup }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);

  const totalInGroup = questionsInGroup.length;
  const currentQuestion = questionsInGroup[currentIndex];
  const progressValue = totalInGroup
    ? Math.round(((currentIndex + (quizCompleted ? 1 : 0)) / totalInGroup) * 100)
    : 0;

  const handleAnswer = (selectedOption) => {
    if (quizCompleted || !currentQuestion) {
      return;
    }

    const isCorrect = selectedOption === currentQuestion.answer;
    const nextScore = isCorrect ? score + 1 : score;

    if (currentIndex + 1 < totalInGroup) {
      setScore(nextScore);
      setCurrentIndex((prev) => prev + 1);
      return;
    }

    setScore(nextScore);
    setQuizCompleted(true);
    setPopupOpen(true);
  };

  return (
    <>
      <div className="quiz-progress-track">
        <div className="quiz-progress-fill" style={{ width: `${progressValue}%` }} />
      </div>

      {!quizCompleted && currentQuestion && (
        <>
          <div className="quiz-question-head">
            <span>
              Question {currentIndex + 1}/{totalInGroup}
            </span>
            <span>
              Score: {score}/{totalInGroup}
            </span>
          </div>

          <h2 className="quiz-question">{currentQuestion.question}</h2>

          <div className="quiz-option-grid">
            {currentQuestion.options.map((option, index) => (
              <button key={`${option}-${index}`} onClick={() => handleAnswer(option)}>
                {option}
              </button>
            ))}
          </div>
        </>
      )}

      {quizCompleted && (
        <div className="quiz-complete-panel">
          <h3>Group Completed</h3>
          <p>
            You scored {score}/{totalInGroup} in Group {activeGroup}.
          </p>
          <div className="quiz-complete-actions">
            {activeGroup < totalGroups ? (
              <button onClick={() => onOpenGroup(activeGroup + 1)}>Start Next Group</button>
            ) : (
              <button onClick={onNavigateHome}>Return to Home</button>
            )}
            <button className="secondary-btn" onClick={() => onOpenGroup(activeGroup)}>
              Retry This Group
            </button>
          </div>
        </div>
      )}

      <PopupModal
        isOpen={popupOpen}
        type="success"
        title="Group Finished"
        message={`Great work. You scored ${score}/${totalInGroup} in group ${activeGroup}.`}
        onClose={() => setPopupOpen(false)}
      />
    </>
  );
}

function Quiz() {
  const { level } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const levelQuestions = useMemo(() => questions[level] ?? [], [level]);
  const totalGroups = Math.max(1, Math.ceil(levelQuestions.length / GROUP_SIZE));

  const groupFromUrl = Number.parseInt(searchParams.get("group") || "1", 10);
  const activeGroup = Number.isNaN(groupFromUrl)
    ? 1
    : Math.min(Math.max(groupFromUrl, 1), totalGroups);

  const currentGroupQuestions = useMemo(() => {
    const startIndex = (activeGroup - 1) * GROUP_SIZE;
    return levelQuestions.slice(startIndex, startIndex + GROUP_SIZE);
  }, [activeGroup, levelQuestions]);

  useEffect(() => {
    if (String(activeGroup) !== String(searchParams.get("group"))) {
      setSearchParams({ group: String(activeGroup) }, { replace: true });
    }
  }, [activeGroup, searchParams, setSearchParams]);

  const openGroup = (groupNumber) => {
    setSearchParams({ group: String(groupNumber) });
  };

  if (!levelQuestions.length) {
    return (
      <div className="container">
        <h2>Quiz Level Not Found</h2>
        <p>This level is not available right now.</p>
        <button onClick={() => navigate("/home")}>Back to Home</button>
      </div>
    );
  }

  return (
    <div className="quiz-screen">
      <div className="quiz-shell">
        <div className="quiz-topbar">
          <button className="quiz-topbar-btn" onClick={() => navigate("/home")}>
            Back to Home
          </button>
          <p>
            {level.toUpperCase()} LEVEL - Group {activeGroup}/{totalGroups}
          </p>
        </div>

        <QuizGroup
          key={`${level}-${activeGroup}`}
          activeGroup={activeGroup}
          totalGroups={totalGroups}
          questionsInGroup={currentGroupQuestions}
          onNavigateHome={() => navigate("/home")}
          onOpenGroup={openGroup}
        />

        <div className="quiz-group-nav">
          {Array.from({ length: totalGroups }, (_, index) => {
            const groupNumber = index + 1;
            return (
              <button
                key={`group-nav-${groupNumber}`}
                className={groupNumber === activeGroup ? "active-group-btn" : ""}
                onClick={() => openGroup(groupNumber)}
              >
                Group {groupNumber}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Quiz;
