import { useState } from "react";

function Questions({ questions,onFinish,onQuit }) {

  console.log(questions);
  const [questionNumber, setNumber] = useState(0);
  const [picked, setPicked] = useState(null);
  const [correctAnswers, setAnswers] = useState(0);

  const isLast = questionNumber === questions.length - 1;

  function optionClass(position) {
      let classes = "flex w-full items-baseline gap-5 border-t-2 border-current px-2 py-5 text-left text-xl font-medium transition-colors cursor-pointer disabled:cursor-default enabled:hover:bg-(--fg) enabled:hover:text-(--bg) sm:text-2xl";

      if (position === 3) {
        classes = classes + " border-b-2";
      }
  
      if (picked !== null) {
        if (position === current.answer) {
          classes = classes + " bg-(--fg) text-(--bg)";
        } else if (position !== picked) {
          classes = classes + " opacity-50";
        }
      }
      return classes;
  }

  function choose(position) {
    if (picked !== null) return;
    setPicked(position);
    if (position === questions[questionNumber].answer) {
      setAnswers(correctAnswers + 1)
    }
  }

  function next() {
    if (isLast) {
      onFinish(correctAnswers);
    } else {
      setNumber(questionNumber + 1);
      setPicked(null)
    }
  }

  function labelClass() {
    if (picked === position && position !== questions[questionNumber].answer) {
      return "flex-1 line-through";
    }
    return "flex-1";
  }

  function tagNext() {
    if (picked === null) return "";
    if (position === questions[questionNumber].answer) {
      return picked === position ? "Correct" : "Correct Answer";
    }
    if (position === picked) return "Your Answer";
    return "";
  }

  return (
    <div className="flex flex-1 flex-col">

      <div className="fixed inset-x-0 top-0 h-2">
        <div className="h-full bg-(--fg) transition-[width] duration-500" style={{ width: '10%'}}></div>
      </div>

      <header className="mb-10 flex items-baseline justify-between gap-4 text-base font-medium sm:md-14">
        <button className="underline underline-offset-4 hover:no-underline cursor-pointer">Quit</button>

        <p className="text-right">
          <span>Question {questionNumber + 1} of 10</span>
          <br />
          <span className="opacity-70">{correctAnswers} Correct</span>
        </p>
      </header>

      <h2 className="tracking-tight max-w-[22vw] text-4xl font-extrabold leading-[1.05] sm:max-w-[26ch] sm:text-6xl">
        {questions[questionNumber].question}
      </h2>

      <div className="mt-10 sm:mt-14">
        <button className="flex w-full items-baseline gap-5 border-t-2 border-current px-2 py-5 text-left text-xl font-medium transition-colors cursor-pointer hover:bg-(--fg) hover:text-(--bg) sm:text-2xl">
          <span className="w-6 shrink font-bold">A</span>
          <span className="flex-1">{questions[questionNumber].options[0]}</span>
          <span className="shrink-0 text-sm font-semibold"></span>
        </button>

        <button className="flex w-full items-baseline gap-5 border-t-2 border-current px-2 py-5 text-left text-xl font-medium transition-colors cursor-pointer hover:bg-(--fg) hover:text-(--bg) sm:text-2xl">
          <span className="w-6 shrink font-bold">B</span>
          <span className="flex-1">{questions[questionNumber].options[1]}</span>
          <span className="shrink-0 text-sm font-semibold"></span>
        </button>

        <button className="flex w-full items-baseline gap-5 border-t-2 border-current px-2 py-5 text-left text-xl font-medium transition-colors cursor-pointer hover:bg-(--fg) hover:text-(--bg) sm:text-2xl">
          <span className="w-6 shrink font-bold">C</span>
          <span className="flex-1">{questions[questionNumber].options[2]}</span>
          <span className="shrink-0 text-sm font-semibold"></span>
        </button>

        <button className="flex w-full items-baseline gap-5 border-t-2 border-current px-2 py-5 text-left text-xl font-medium transition-colors cursor-pointer hover:bg-(--fg) hover:text-(--bg) sm:text-2xl">
          <span className="w-6 shrink font-bold">D</span>
          <span className="flex-1">{questions[questionNumber].options[3]}</span>
          <span className="shrink-0 text-sm font-semibold"></span>
        </button>
      </div>

      <div className="mt-8 hidden flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="tracking-tight text-3xl font-bold">Correct</p>
        <button className="bg-(--fg) px-8 py-4 text-xl font-bold text-(--bg) transition cursor-pointer active:translate-y-px hover:underline hover:underline-offset-8">Next Question</button>
      </div>

      <p className="mt-auto pt-12 text-sm opacity-70">From {questions[questionNumber].category}, Dificulty {questions[questionNumber].dificulty}</p>
    </div>
  )
}

export default Questions;