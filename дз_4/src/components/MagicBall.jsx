import { useState, useRef } from 'react'
import styles from './MagicBall.module.css'
import QuestionForm from './QuestionForm'
import AnswerDisplay from './AnswerDisplay'
import { answers } from './data/answers'

function MagicBall() {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [isShaking, setIsShaking] = useState(false)
  const ballRef = useRef(null)

  const getRandomAnswer = () => {
    const randomIndex = Math.floor(Math.random() * answers.length)
    return answers[randomIndex]
  }

  const shakeBall = () => {
    if (isShaking) return
    
    if (!question.trim()) {
      setAnswer('❓ Сначала задайте вопрос!')
      return
    }

    setIsShaking(true)
    setAnswer('')

    // Добавляем класс для анимации
    if (ballRef.current) {
      ballRef.current.classList.add(styles.shaking)
    }

    // Имитация встряхивания
    setTimeout(() => {
      const newAnswer = getRandomAnswer()
      setAnswer(newAnswer)
      
      setTimeout(() => {
        setIsShaking(false)
        if (ballRef.current) {
          ballRef.current.classList.remove(styles.shaking)
        }
      }, 300)
    }, 800)
  }

  const handleQuestionChange = (newQuestion) => {
    setQuestion(newQuestion)
    setAnswer('') // Очищаем ответ при новом вопросе
  }

  return (
    <div className={styles.container}>
      <div 
        ref={ballRef}
        className={styles.ball}
        onClick={shakeBall}
      >
        <div className={styles.window}>
          <AnswerDisplay answer={answer} isShaking={isShaking} />
        </div>
        <div className={styles.number}>8</div>
      </div>
      
      <QuestionForm 
        question={question}
        onQuestionChange={handleQuestionChange}
        onAsk={shakeBall}
      />
    </div>
  )
}

export default MagicBall