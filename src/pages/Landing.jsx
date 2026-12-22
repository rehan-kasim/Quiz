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
            <button>Anything</button>
            <button>General Knowledge</button>
            <button>Science</button>
            <button>Computers</button>
            <button>MatheMatics</button>
            <button>GeoGraphy</button>
            <button>History</button>
            <button>Sports</button>
            <button>Film</button>
            <button>Music</button>
            <button>Video Games</button>
            <button>Animals</button>
            <button>Mythology</button>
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