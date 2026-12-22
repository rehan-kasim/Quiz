function Landing({ category, setCategory, dificulty, setDificulty, count, setCount, startQuiz }) {
  return (
    <div>
      <p className="display text-[8.5rem] font-bold">
        Pick a topic
      </p>
      
      <div className="mt-12 space-y-9">
        <fieldset>
          <legend className="mb-3 text-base font-semibold">Topics</legend>
          
          <div className="flex flex-wrap gap-2">
            <button
              className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4 cursor-pointer"
              onClick={() => {
                setCategory('')
              }}>
              Anything
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4 cursor-pointer">
              General Knowledge
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4 cursor-pointer">
              Science
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4 cursor-pointer">
              Computers
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4 cursor-pointer">
              MatheMatics
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4 cursor-pointer">
              GeoGraphy
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4 cursor-pointer">
              History
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4 cursor-pointer">
              Sports
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4 cursor-pointer">
              Film
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4 cursor-pointer">
              Music
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4 cursor-pointer">
              Video Games
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4 cursor-pointer">
              Animals
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4 cursor-pointer">
              Mythology
            </button>
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-base font-semibold">Dificulty</legend>

          <div className="flex flex-wrap gap-2">
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition colors hover:underline hover:underline-offset-4 cursor-pointer">
              Any
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold cursor-pointer transition colors hover:underline hover:underline-offset-4">
              Easy
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg cursor-pointer font-semibold transition colors hover:underline hover:underline-offset-4">
              Medium
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg cursor-pointer font-semibold transition colors hover:underline hover:underline-offset-4">
              Hard
            </button>
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-base font-semibold">Number of Questions</legend>
          
          <div className="flex flex-wrap gap-2">
            <button className="border-2 border-current px-4 py-2 text-lg transition-colors font-semibold cursor-pointer hover:underline hover:underline-offset-4">
              5
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg transition-colors font-semibold cursor-pointer hover:underline hover:underline-offset-4">
              10
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg transition-colors font-semibold cursor-pointer hover:underline hover:underline-offset-4">
              15
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg transition-colors font-semibold cursor-pointer hover:underline hover:underline-offset-4">
              20
            </button>
          </div>
        </fieldset>
      </div>

      <button
        className="tracking-tight mt-10 w-full px-6 py-5 font-bold hover:underline hover:underline-offset-8 sm:text-4xl text-left cursor-pointer transition active:translate-y-px text-[#FFD23F] bg-black"
        onClick={
          () => {startQuiz()}
        }>
        Start
      </button>
    </div>
  )
}

export default Landing;