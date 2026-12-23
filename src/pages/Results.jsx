function Results() {
  return (
    <div>
      <p className="text-base font-medium">Final Score</p>

      <p className="display mt-2 flex items-baseline gap-3 text-[34vw] text-[#FFD32F] sm:text-[15rem]">
        <span>7</span>
        <span className="text-[14vw] text-white sm:text-8xl">/10</span>
      </p>

      <h2 className="tracking-tight mt-6 text-4xl font-extrabold sm:text-5xl">A Tough One</h2>
      <p className="mt-2 text-lg opacity-80">0% Correct, Check the Answers Below And Try Again</p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <button className="bg-(--fg) px-8 py-4 text-xl font-bold text-(--bg) transition cursor-pointer active:translate-y-px hover:underline hover:underline-offset-8">
          Play Again
        </button>
        <button className="border-2 border-current px-8 py-4 text-xl font-bold transition cursor-pointer active:translate-y-px hover:underline hover:underline-offset-8">
          Change Topic
        </button>
      </div>

      <div>
        <h3 className="tracking-tight mt-16 text-2xl font-bold">Your Answers</h3>
        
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