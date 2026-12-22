function Landing() {
  return (
    <main>
      <p className="display text-[22vw] sm:text-[8.5rem] font-bold">
        Pick a topic
      </p>
      
      <div className="mt-12 space-y-9">
        <fieldset>
          <legend className="mb-3 text-base font-semibold">Topics</legend>
          
          <div className="flex flex-wrap gap-2">
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4">
              Anything
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4">
              General Knowledge
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4">
              Science
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4">
              Computers
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4">
              MatheMatics
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4">
              GeoGraphy
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4">
              History
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4">
              Sports
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4">
              Film
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4">
              Music
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4">
              Video Games
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4">
              Animals
            </button>
            <button className="border-2 border-current px-4 py-2 text-lg font-semibold transition-colors hover:underline hover:underline-offset-4">
              Mythology
            </button>
          </div>
        </fieldset>

        <fieldset>
          <legend>Dificulty</legend>

          <div>
            <button>Any</button>
            <button>Easy</button>
            <button>Medium</button>
            <button>Hard</button>
          </div>
        </fieldset>

        <fieldset>
          <legend>Number of Questions</legend>
          
          <div>
            <button>5</button>
            <button>10</button>
            <button>15</button>
            <button>20</button>
          </div>
        </fieldset>
      </div>

      <button>Start</button>
    </main>
  )
}

export default Landing;