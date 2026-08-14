import { useState } from 'react'
import Student from './components/Student'
import './App.css'

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      fullName: 'Иванов Иван Иванович',
      phone: '+7 (999) 123-45-67',
      email: 'ivanov@example.com',
      city: 'Москва',
      experience: '3 года',
      skills: ['React', 'JavaScript', 'HTML/CSS'],
      examPassed: false
    },
    {
      id: 2,
      fullName: 'Петрова Анна Сергеевна',
      phone: '+7 (999) 234-56-78',
      email: 'petrova@example.com',
      city: 'Санкт-Петербург',
      experience: '2 года',
      skills: ['Python', 'Django', 'PostgreSQL'],
      examPassed: false
    },
    {
      id: 3,
      fullName: 'Сидоров Алексей Дмитриевич',
      phone: '+7 (999) 345-67-89',
      email: 'sidorov@example.com',
      city: 'Казань',
      experience: '1 год',
      skills: ['Java', 'Spring', 'MySQL'],
      examPassed: false
    },
    {
      id: 4,
      fullName: 'Козлова Екатерина Андреевна',
      phone: '+7 (999) 456-78-90',
      email: 'kozlova@example.com',
      city: 'Новосибирск',
      experience: '4 года',
      skills: ['TypeScript', 'React', 'Node.js'],
      examPassed: false
    }
  ])

  const handleExamPassed = (id) => {
    setStudents(students.map(student => 
      student.id === id 
        ? { ...student, examPassed: true }
        : student
    ))
  }

  return (
    <div className="app">
      <h1>📚 Группа студентов</h1>
      <p className="subtitle">Всего студентов: {students.length}</p>
      <div className="students-grid">
        {students.map(student => (
          <Student 
            key={student.id}
            {...student}
            onExamPassed={handleExamPassed}
          />
        ))}
      </div>
    </div>
  )
}

export default App