import { useState } from "react";
import Question from "./components/Question";
import questions from "./data/questions";
import Result from "./components/Result";


function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);




  const handleNext = () => {
  // save user answer
  setUserAnswers([...userAnswers, selectedOption]);

  // check score
  if (selectedOption === questions[currentQuestion].answer) {
    setScore(score + 1);
  }

  setSelectedOption(null);

  if (currentQuestion + 1 < questions.length) {
    setCurrentQuestion(currentQuestion + 1);
  } else {
    setShowResult(true);
  }
};



  return (
  <div style={{ width: "400px", margin: "auto" }}>
    <h1>Quiz App</h1>

    {showResult ? (
      <Result
  score={score}
  total={questions.length}
  questions={questions}
  userAnswers={userAnswers}
/>

    ) : (
      <>
        <Question
          data={questions[currentQuestion]}
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
        />

        <button
          onClick={handleNext}
          disabled={selectedOption === null}
        >
          {currentQuestion === questions.length - 1
            ? "Submit"
            : "Next"}
        </button>
      </>
    )}
  </div>
);

}

export default App;
