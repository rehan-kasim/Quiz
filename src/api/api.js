export async function getQuestions(category, dificulty, count) {
  
  let url = 'https://opentdb.com/api.php?type=multiple&encode=url3986&amount=' + count

  if (category !== '') {
    url = url + '&category=' + category
  }
  if (dificulty !== '') {
    url = url + '&difficulty=' + dificulty
  }

  const response = await fetch(url);

  const data = await response.json();

  if (data.response_code !== 0) {
    throw new Error('Could not get Questions')
  }

  const questions = [];

  for (let i = 0; i < data.results.length; i++){

    const item = data.results[i];
    const correctOption = decodeURIComponent(item.correct_answer)

    const options = [];
    for (let j = 0; j < 3; j++){
      options.push(decodeURIComponent(item.incorrect_answers[j]))
    }

    const spot = Math.floor(Math.random() * 4)
    options.splice(spot, 0, correctOption)

    questions.push({
      question: decodeURIComponent(item.question),
      category: decodeURIComponent(item.category),
      dificulty: item.difficulty,
      options: options,
      answer: spot
    })
  }

  return questions
}