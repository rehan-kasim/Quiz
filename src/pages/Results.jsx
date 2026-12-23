function Results() {
  return (
    <div>
      <p>Final Score</p>

      <p>
        <span>7</span>
        <span>/10</span>
      </p>

      <h2>A Tough One</h2>
      <p>0% Correct, Check the Answers Below And Try Again</p>

      <div>
        <button>Play Again</button>
        <button>Change Topic</button>
      </div>

      <div>
        <h3>Your Answers</h3>
        
        <ol className="mt-4">
          <li className="border-t border-white/30 py-5">
            <p className="text-lg font-semibold">1. Which planet is known as the Red Planet?</p>
            <p className="mt-1">Correct: Mars</p>
          </li>
          <li className="border-t border-white/30 py-5">
            <p className="text-lg font-semibold">2. What is the capital of Slovakia?</p>
            <p className="mt-1">You answered Prague. The answer is Bratislava.</p>
          </li>
        </ol>
      </div>
    </div>
  )
}

export default Results;