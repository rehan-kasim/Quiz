import { useState,useEffect } from "react";

function Questions({ questions,onFinish,onQuit }) {

  const [questionNumber, setNumber] = useState(0);
  const [picked, setPicked] = useState(null);
  const [correctAnswers, setAnswers] = useState(0);
  const [history, setHistory] = useState([]);

  const isLast = questionNumber === questions.length - 1;
  const colors = ['#8ECAE6', '#7BE0AD', '#FFB3C7', '#FFA94D', '#C8B6FF'];

  useEffect(() => {
    document.documentElement.style.setProperty('--bg', colors[questionNumber % colors.length]);
    document.documentElement.style.setProperty('--fg', '#000');
  }, [questionNumber]);

  useEffect(() => {
    function handleKey(key) {

      if (key.ctrl || key.metaKey || key.altKey) return;

      key = key.key.toLowerCase();

      if (key === 'a') choose(0);
        if (key === 'b') choose(1);
        if (key === 'c') choose(2);
        if (key === 'd') choose(3);
      
        if (key === 'enter' && picked !== null) {
          e.preventDefault();
          next();
        }
      }
        
    document.addEventListener('keydown', handleKey); 
    return () => {
        document.removeEventListener('keydown', handleKey);
      };
    }
  )
  
  function optionClass(position) {
      let classes = "flex w-full items-baseline gap-5 border-t-2 border-current px-2 py-5 text-left text-xl font-medium transition-colors cursor-pointer disabled:cursor-default enabled:hover:bg-(--fg) enabled:hover:text-(--bg) sm:text-2xl";

      if (position === 3) {
        classes = classes + " border-b-2";
      }
  
      if (picked !== null) {
        if (position === questions[questionNumber].answer) {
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

    setHistory([...history, {
      question: questions[questionNumber].question,
      options: questions[questionNumber].options,
      answer: questions[questionNumber].answer,
      picked: position,
    }]);
  }

  function next() {
    if (isLast) {
      onFinish(correctAnswers, history);;
    } else {
      setNumber(questionNumber + 1);
      setPicked(null)
    }
  }

  function labelClass(position) {
    if (picked === position && position !== questions[questionNumber].answer) {
      return "flex-1 line-through";
    }
    return "flex-1";
  }

  function tagNext(position) {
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
        <div className="h-full bg-(--fg) transition-[width] duration-500" style={{ width: (questionNumber / questions.length) * 100 + "%"}}></div>
      </div>

      <header className="mb-10 flex items-baseline justify-between gap-4 text-base font-medium sm:mb-14">
        <button className="underline underline-offset-4 hover:no-underline cursor-pointer"
          onClick={() => {
            if (confirm("Do You Want to Quit ?")) {
              onQuit();
            }
          }}
        >Quit</button>

        <p className="text-right">
          <span>Question {questionNumber + 1} of {questions.length}</span>
          <br />
          <span className="opacity-70">{correctAnswers} Correct</span>
        </p>
      </header>

      <h2 className="tracking-tight max-w-[22ch] text-4xl font-extrabold leading-[1.05] sm:max-w-[26ch] sm:text-6xl">
        {questions[questionNumber].question}
      </h2>

      <div className="mt-10 sm:mt-14">
        <button className={optionClass(0)} disabled={picked !== null} onClick={() => choose(0)}>
          <span className="w-6 shrink font-bold">A</span>
          <span className={labelClass(0)}>{questions[questionNumber].options[0]}</span>
          <span className="shrink-0 text-sm font-semibold">{tagNext(0)}</span>
        </button>

        <button className={optionClass(1)} disabled={picked !== null} onClick={() => choose(1)}>
          <span className="w-6 shrink font-bold">B</span>
          <span className={labelClass(1)}>{questions[questionNumber].options[1]}</span>
          <span className="shrink-0 text-sm font-semibold">{tagNext(1)}</span>
        </button>

        <button className={optionClass(2)} disabled={picked !== null} onClick={() => choose(2)}>
          <span className="w-6 shrink font-bold">C</span>
          <span className={labelClass(2)}>{questions[questionNumber].options[2]}</span>
          <span className="shrink-0 text-sm font-semibold">{tagNext(2)}</span>
        </button>

        <button className={optionClass(3)} disabled={picked !== null} onClick={() => choose(3)}>
          <span className="w-6 shrink font-bold">D</span>
          <span className={labelClass(3)}>{questions[questionNumber].options[3]}</span>
          <span className="shrink-0 text-sm font-semibold">{tagNext(3)}</span>
        </button>
      </div>

      {picked !== null && (
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="tracking-tight text-3xl font-bold">
            {picked === questions[questionNumber].answer ? 'Correct' : 'InCorrect'}
          </p>
          <button className="bg-(--fg) px-8 py-4 text-xl font-bold text-(--bg) transition cursor-pointer active:translate-y-px hover:underline hover:underline-offset-8"
            onClick={next}>
            {isLast ? 'See Results' : 'Next Questions'}
          </button>
        </div>
      )}

      <p className="mt-auto pt-12 text-sm opacity-70">
        From {questions[questionNumber].category}, Dificulty {questions[questionNumber].dificulty}
      </p>
    </div>
  )
}

export default Questions;