function Landing() {
  return (
    <main>
      <p>
        Pick a topic
      </p>
      
      <div>
        <fieldset>
          <legend>Topics</legend>
          
          <div>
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