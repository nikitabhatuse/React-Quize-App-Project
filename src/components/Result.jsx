// function Result({ score, total }) {
//   return (
//     <div>
//       <h2>Quiz Completed 🎉</h2>
//       <h3>
//         Your Score: {score} / {total}
//       </h3>
//     </div>
//   );
// }

// export default Result;


function Result({ score, total, questions, userAnswers }) {
  return (
    <div>
      <h2>Quiz Completed 🎉</h2>
      <h3>Your Score: {score} / {total}</h3>

      <hr />

      <h3>Correct Answers:</h3>

      {questions.map((q, index) => (
        <div key={index} style={{ marginBottom: "15px" }}>
          <p>
            <strong>Q{index + 1}:</strong> {q.question}
          </p>

          <p>
            ✅ Correct Answer:{" "}
            <strong>{q.options[q.answer]}</strong>
          </p>

          <p>
            🧑 Your Answer:{" "}
            {userAnswers[index] !== undefined
              ? q.options[userAnswers[index]]
              : "Not Answered"}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Result;


