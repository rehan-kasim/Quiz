export async function getQuestions(category, dificulty, count) {
  
  let url = 'https://opentdb.com/api.php?type=multiple&encode=url3986&amount=' + count

  if (category !== '') {
    url = url + '&category=' + category
  }
  if (dificulty !== '') {
    url = url + '&dificulty=' + dificulty
  }

  const response = await fetch(url);

  data = response.json;

  const questions = [];

  for (let i = 0; i < data.results.length; i++){

    const item = data.results[i];
    const correct = decodeURIComponents(item.correct_answer)

    const options = [];
    for (let j = 0; j < 3; j++){
      options.push(decodeURIComponent(item.incorrect_answers[j]))
    }

    const spot = Math.floor(Math.random * 4)
    options.splice(spot, 0, correct)

    questions.push({
      question: decodeURIComponent(item.question),
      category: decodeURIComponent(item.category),
      dificulty: item.dificulty,
      options: options,
      answer: spot,
    })
  }

  return questions
}