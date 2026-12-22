import './index.css'
import Landing from './pages/Landing.jsx';
import Loading from './pages/Loading.jsx';
import { getQuestions } from './api/api.js';
import { useState } from 'react';

function App() {

  const [page, setPage] = useState('Landing');
  const [category, setCategory] = useState('');
  const [dificulty, setDificulty] = useState('');
  const [count, setCount] = useState(10);
  const [questions, setQuestion] = useState([]);
  cons
  
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col px-5 pb-12 pt-10 sm:px-8 sm:pt-16">
      <Landing></Landing>
    </main>
  )
}

export default App
