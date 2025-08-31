import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { apiGetLessonById, apiSaveLessonProgress } from '../services/api'
import CodeMirror from '@uiw/react-codemirror'
import { cpp } from '@codemirror/lang-cpp'

export default function LessonDetail({ setToast }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const lessonId = parseInt(id)
  const [lesson, setLesson] = useState(null)
  const [input, setInput] = useState('')

  useEffect(() => {
    apiGetLessonById(id)
      .then(({ data }) => setLesson(data))
      .catch(() => setLesson(null))
  }, [id])


  const saveProgress = async () => {
    try {
      await apiSaveLessonProgress(id, { done: true })
      setToast('บันทึกความคืบหน้าแล้ว')
    } catch {
      setToast('บันทึกไม่สำเร็จ')
    }
  }

  const tryItYourself = () => {
    navigate(`/compiler`)
  }

  const goToLesson = (newId) => {
    navigate(`/lessons/${newId}`)
  }

  if (!lesson) return <div style={{ color: '#fff', padding: 24 }}>กำลังโหลด...</div>

  return (
    <div className="container" style={{ padding: 24, color: '#fff', minHeight: '100vh' }}>
      <div className="row" style={{ display: 'flex', gap: 24 }}>
        <div className="col" style={{ flex: 1 }}>
          <div className="card" style={{ padding: 24, backgroundColor: '#161b22', borderRadius: 8 }}>
            <h2>{lesson.title}</h2>
            <div dangerouslySetInnerHTML={{ __html: lesson.content || '' }} />
            <button onClick={tryItYourself} className="btn" style={{ marginTop: 12, backgroundColor: '#238636', color: '#fff', padding: '8px 16px', border: 'none', borderRadius: 6 }}>
              ▶ Try it Yourself
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32 }}>
        <button
          onClick={() => goToLesson(lessonId - 1)}
          disabled={lessonId <= 1}
          style={{
            backgroundColor: '#2ea043',
            color: '#fff',
            padding: '10px 20px',
            border: 'none',
            borderRadius: 6,
            fontWeight: 'bold',
            cursor: lessonId <= 1 ? 'not-allowed' : 'pointer'
          }}
        >
          ❮ Previous
        </button>

        <button
          onClick={() => goToLesson(lessonId + 1)}
          style={{
            backgroundColor: '#2ea043',
            color: '#fff',
            padding: '10px 20px',
            border: 'none',
            borderRadius: 6,
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Next ❯
        </button>
      </div>
    </div>
  )
}
