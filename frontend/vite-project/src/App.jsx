import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

export function App() {
  
  const [questions, setQue] = useState([]);
  useEffect(()=>{
    axios.get('/api/questions')
    .then((response)=>{
      setQue(response.data)
    })
    .catch((error)=>{
      console.log(error)
    })
  })
  return (
    <>
    <div className='card'>
      <h1>Hello World</h1>
      <p>Ques : {questions.length} </p>
      {/* {
        questions.map((question,index)=>{
          return(
          <div key={question.id}>
            <h3>{question.question}</h3>
            <p>
              {question.answer}
            </p>

          </div>)
        })
      } */}

       {
        questions.map((question,index)=>(
          
          <div key={question.id}>
            <h3>{question.question}</h3>
            <p>
              {question.answer}
            </p>

          </div>
        ))}
      </div>
    </>
  )
}

// export default App