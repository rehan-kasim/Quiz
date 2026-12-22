function Questions() {
  return (
    <div className="flex flex-1 flex-col">

      <div className="fixed inset-x-0 top-0 h-2">
        <div className="h-full bg-(--fg) transition-[width] duration-500" style={{ width: '10%'}}></div>
      </div>

      <header className="mb-10 flex items-baseline justify-between gap-4 text-base font-medium sm:md-14">
        <button className="underline underline-offset-4 hover:no-underline cursor-pointer">Quit</button>

        <p className="text-right">
          <span>Question 1 of 10</span>
          <br />
          <span className="opacity-70">1 Correct</span>
        </p>
      </header>

      <h2>
        Which Planet is Know As The Red Planet ?
      </h2>

      <div>
        <button>
          <span>A</span>
          <span>Venus</span>
          <span></span>
        </button>

        <button>
          <span>B</span>
          <span>Jupiter</span>
          <span></span>
        </button>

        <button>
          <span>C</span>
          <span>Eart</span>
          <span></span>
        </button>

        <button>
          <span>D</span>
          <span>Mars</span>
          <span></span>
        </button>
      </div>

      <div>
        <p>Correct</p>
        <button>Next Question</button>
      </div>

      <p>From Science, Dificulty Easy</p>
    </div>
  )
}

export default Questions;