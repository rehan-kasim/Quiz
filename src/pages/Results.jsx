function Results({ score,total,history,onAgain,onNew }) {

  const correctPercentage = Math.round((score / total) * 100);
  const reviewItems = [];
  
  let subTitle;

  if (correctPercentage === 100) {
    subTitle = "A Perfect Round";
  }
  else if (correctPercentage >= 80) {
    subTitle = "Almost Perfect Round";
  }
  else if (correctPercentage >= 60) {
    subTitle = "Solid Game";
  }
  else if (correctPercentage >= 40) {
    subTitle = "Room to Improve";
  }
  else if (correctPercentage >= 20) {
    subTitle = "Still A Good One";
  } else {
    subTitle = "A Tough One";
  }

  for (let i = 0; i < history.length; i++){
    const item = history[i];
    let message;

    if (item.picked === item.answer) {
      message = "Correct : " + item.options[item.answer];
    } else {
      message = "You answered " + item.options[item.picked] + ". The answer is " + item.options[item.answer] + ".";
    }

    reviewItems.push(
      <li key={i} className="border-t border-white/30 py-5">
        <p className="text-lg font-semibold">{i + 1}. {item.question}</p>
        <p className="mt-1">{message}</p>
      </li>
    )
  }
  
  return (
    <div>
      <p className="text-base font-medium">Final Score</p>

      <p className="display mt-2 flex items-baseline gap-3 text-[34vw] text-[#FFD32F] sm:text-[15rem]">
        <span>{score}</span>
        <span className="text-[14vw] text-white sm:text-8xl">/{total}</span>
      </p>

      <h2 className="tracking-tight mt-6 text-4xl font-extrabold sm:text-5xl">{subTitle}</h2>
      <p className="mt-2 text-lg opacity-80">{correctPercentage}% Correct, Check the Answers Below</p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <button className="bg-(--fg) px-8 py-4 text-xl font-bold text-(--bg) transition cursor-pointer active:translate-y-px hover:underline hover:underline-offset-8"
          onClick={onAgain}>
          Play Again
        </button>
        <button className="border-2 border-current px-8 py-4 text-xl font-bold transition cursor-pointer active:translate-y-px hover:underline hover:underline-offset-8"
          onClick={onNew}>
          Change Topic
        </button>
      </div>

      <div>
        <h3 className="tracking-tight mt-16 text-2xl font-bold">Your Answers</h3>
        
        <ol className="mt-4">
          {reviewItems}
        </ol>
      </div>
      <p className="mt-10 opacity-70 text-md text-white">Star The <a href="https://github.com/rehan-kasim/quiz">Repo</a> If You Like This Quiz.</p>
    </div>
  )
}

export default Results;