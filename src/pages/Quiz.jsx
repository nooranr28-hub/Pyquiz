import { useNavigate, useParams } from "react-router-dom";
import { questions } from "../data/questions";
import { useState } from "react";
import PopupModal from "../components/PopupModal";

function Quiz() {
  const { level } = useParams();
  const navigate = useNavigate();
  const quizQuestions = questions[level];
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);

  const handleAnswer = (option) => {
    if (quizCompleted) {
      return;
    }

    const isCorrect = option === quizQuestions[current].answer;
    const nextScore = isCorrect ? score + 1 : score;

    if (current + 1 < quizQuestions.length) {
      setScore(nextScore);
      setCurrent(current + 1);
      return;
    }

    setScore(nextScore);
    setQuizCompleted(true);
    setPopupOpen(true);
  };

  return (
    <div className="container">
      <h2>{level.toUpperCase()} QUIZ</h2>
      <p>{quizQuestions[current].question}</p>

      {!quizCompleted &&
        quizQuestions[current].options.map((option, index) => (
          <button key={index} onClick={() => handleAnswer(option)}>
            {option}
          </button>
        ))}

      {quizCompleted && (
        <div>
          <p>
            Final Score: {score}/{quizQuestions.length}
          </p>
          <button onClick={() => navigate("/home")}>Back to Levels</button>
        </div>
      )}

      <PopupModal
        isOpen={popupOpen}
        type="success"
        title="Quiz Complete"
        message={`You scored ${score}/${quizQuestions.length}.`}
        onClose={() => setPopupOpen(false)}
      />
    </div>
  );
}

export default Quiz;
