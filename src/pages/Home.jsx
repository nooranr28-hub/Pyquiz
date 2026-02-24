import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>PYTHON QUIZZES</h1>
      <button onClick={() => navigate("/quiz/beginner")}>Beginner</button>
      <button onClick={() => navigate("/quiz/intermediate")}>Intermediate</button>
      <button onClick={() => navigate("/quiz/advanced")}>Advanced</button>
    </div>
  );
}

export default Home;