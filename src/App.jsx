import { getQuestions } from './api/api.js';
import { useState,useEffect } from 'react';
import Landing from './pages/Landing.jsx';
import Loading from './pages/Loading.jsx';
import Questions from './pages/Questions.jsx';
import Results from './pages/Results.jsx'

function App() {

  const [page, setPage] = useState('Landing');
  const [category, setCategory] = useState('');
  const [dificulty, setDificulty] = useState('');
  const [count, setCount] = useState(10);
  const [questions, setQuestions] = useState([]);
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const root = document.documentElement;
  
    if (page === 'Landing' || page === 'Loading') {
      root.style.setProperty('--bg', '#FFD23F');
      root.style.setProperty('--fg', '#000');
    }
  
    if (page === 'Results') {
      root.style.setProperty('--bg', '#000');
      root.style.setProperty('--fg', '#fff');
    }
  }, [page]);

  function finishQuiz(finalScore, finalHistory) {
    setScore(finalScore);
    setHistory(finalHistory);
    setPage('Results');
  }

  function quitQuiz() {
    setPage('Landing');
  }

  async function startQuiz() {
    setPage('Loading');
    setQuestions(await getQuestions(category, dificulty, count));
    setPage('Questions');
  }
  
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col px-5 pb-12 pt-10 sm:px-8 sm:pt-16">
      {page === 'Landing' && <Landing
        category={category} setCategory={setCategory}
        dificulty={dificulty} setDificulty={setDificulty}
        count={count} setCount={setCount}
        startQuiz={startQuiz}>
      </Landing>}
      {page === 'Loading' && <Loading></Loading>}
      {page === 'Questions' && <Questions
        questions={questions}
        onQuit={quitQuiz}
        onFinish={finishQuiz}
      ></Questions>}
      {page === 'Results' && <Results
        score={score}
        total={questions.length}
        history={history}
        onAgain={startQuiz}
        onNew={() => setPage('Landing')}>
      </Results>}
    </main>
  )
}

export default App
