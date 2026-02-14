function Question({ data, selectedOption, setSelectedOption }) {
  return (
    <div>
      <h3>{data.question}</h3>

      {data.options.map((option, index) => (
        <div key={index}>
          <input
            type="radio"
            name="option"
            checked={selectedOption === index}
            onChange={() => setSelectedOption(index)}
          />
          {option}
        </div>
      ))}
    </div>
  );
}

export default Question;
