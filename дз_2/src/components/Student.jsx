import './Student.css'

function Student({ id, fullName, phone, email, city, experience, skills, examPassed, onExamPassed }) {
  return (
    <div className={`student-card ${examPassed ? 'exam-passed' : ''}`}>
      <div className="student-header">
        <h3>{fullName}</h3>
        {examPassed && <span className="badge">✅ Экзамен сдан</span>}
      </div>
      
      <div className="student-info">
        <div className="info-row">
          <span className="label">📞 Телефон:</span>
          <span>{phone}</span>
        </div>
        <div className="info-row">
          <span className="label">✉️ Email:</span>
          <span>{email}</span>
        </div>
        <div className="info-row">
          <span className="label">🏙️ Город:</span>
          <span>{city}</span>
        </div>
        <div className="info-row">
          <span className="label">💼 Опыт работы:</span>
          <span>{experience}</span>
        </div>
        <div className="info-row">
          <span className="label">🛠️ Навыки:</span>
          <div className="skills-list">
            {skills.map((skill, index) => (
              <span key={index} className="skill-tag">{skill}</span>
            ))}
          </div>
        </div>
      </div>

      {!examPassed && (
        <button 
          className="exam-button"
          onClick={() => onExamPassed(id)}
        >
          📝 Отметить сдачу экзамена
        </button>
      )}
      
      {examPassed && (
        <div className="exam-info">
          🎉 Поздравляем! Экзамен сдан успешно!
        </div>
      )}
    </div>
  )
}

export default Student