function Landing({ category, setCategory, dificulty, setDificulty, count, setCount, startQuiz }) {

  const chipBase = 'border-2 border-current px-4 py-2 text-lg font-semibold transition-colors cursor-pointer'
  const chipOn = chipBase + ' bg-black text-[#FFD23F]'
  const chipOff = chipBase + ' hover:underline hover:underline-offset-4'
  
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
              className={category === '' ? chipOn : chipOff}
              onClick={() => {
                setCategory('')
              }}>
              Anything
            </button>
            <button className={category === '9' ? chipOn : chipOff}
              onClick={() => {
                setCategory('9')
              }}>
              General Knowledge
            </button>
            <button className={category === '17' ? chipOn : chipOff}
              onClick={() => {
                setCategory('17')
              }}>
              Science
            </button>
            <button className={category === '18' ? chipOn : chipOff}
              onClick={() => {
                setCategory('18')
              }}>
              Computers
            </button>
            <button className={category === '19' ? chipOn : chipOff}
              onClick={() => {
                setCategory('19')
              }}>
              MatheMatics
            </button>
            <button className={category === '22' ? chipOn : chipOff}
              onClick={() => {
                setCategory('22')
              }}>
              GeoGraphy
            </button>
            <button className={category === '23' ? chipOn : chipOff}
              onClick={() => {
                setCategory('23')
              }}>
              History
            </button>
            <button className={category === '21' ? chipOn : chipOff}
              onClick={() => {
                setCategory('21')
              }}>
              Sports
            </button>
            <button className={category === '11' ? chipOn : chipOff}
              onClick={() => {
                setCategory('11')
              }}>
              Film
            </button>
            <button className={category === '12' ? chipOn : chipOff}
              onClick={() => {
                setCategory('12')
              }}>
              Music
            </button>
            <button className={category === '15' ? chipOn : chipOff}
              onClick={() => {
                setCategory('15')
              }}>
              Video Games
            </button>
            <button className={category === '27' ? chipOn : chipOff}
              onClick={() => {
                setCategory('27')
              }}>
              Animals
            </button>
            <button className={category === '20' ? chipOn : chipOff}
              onClick={() => {
                setCategory('20')
              }}>
              Mythology
            </button>
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-base font-semibold">Difficulty</legend>

          <div className="flex flex-wrap gap-2">
            <button className={dificulty === '' ? chipOn : chipOff}
              onClick={() => {
                setDificulty('')
              }}>
              Any
            </button>
            <button className={dificulty === 'easy' ? chipOn : chipOff}
              onClick={() => {
                setDificulty('easy')
              }}>
              Easy
            </button>
            <button className={dificulty === 'medium' ? chipOn : chipOff}
              onClick={() => {
                setDificulty('medium')
              }}>
              Medium
            </button>
            <button className={dificulty === 'hard' ? chipOn : chipOff}
              onClick={() => {
                setDificulty('hard')
              }}>
              Hard
            </button>
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-base font-semibold">Number of Questions</legend>
          
          <div className="flex flex-wrap gap-2">
            <button className={count === 5 ? chipOn : chipOff}
              onClick={() => {
                setCount(5)
              }}>
              5
            </button>
            <button className={count === 10 ? chipOn : chipOff}
              onClick={() => {
                setCount(10)
              }}>
              10
            </button>
            <button className={count === 15 ? chipOn : chipOff}
              onClick={() => {
                setCount(15)
              }}>
              15
            </button>
            <button className={count === 20 ? chipOn : chipOff}
              onClick={() => {
                setCount(20)
              }}>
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