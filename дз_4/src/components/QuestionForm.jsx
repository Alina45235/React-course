import { useRef } from 'react'
import styles from './QuestionForm.module.css'

function QuestionForm({ question, onQuestionChange, onAsk }) {
  const inputRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    onAsk()
  }

  const handleChange = (e) => {
    onQuestionChange(e.target.value)
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        ref={inputRef}
        type="text"
        value={question}
        onChange={handleChange}
        placeholder="Задайте вопрос (да/нет)..."
        className={styles.input}
        maxLength={100}
      />
      <button type="submit" className={styles.button}>
        Спросить
      </button>
    </form>
  )
}

export default QuestionForm