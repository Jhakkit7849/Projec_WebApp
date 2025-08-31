import React, { useEffect, useState } from 'react'
import { apiGetQuizForLesson, apiSubmitQuiz } from '../services/api'
export default function Quiz({ setToast }){
  const [quiz, setQuiz] = useState(null); const [answers, setAnswers] = useState({})
  const lessonId = 1
  useEffect(()=>{ apiGetQuizForLesson(lessonId).then(({data})=> setQuiz(data)).catch(()=>setQuiz(null)) }, [])
  const submit = async ()=>{ try{ await apiSubmitQuiz(quiz?.id, { answers }); setToast('ส่งคำตอบแล้ว') } catch { setToast('ส่งไม่สำเร็จ') } }
  if (!quiz) return <div>ไม่มีแบบทดสอบ</div>
  return (<div><h2>Quiz: {quiz.title}</h2>
    {(quiz.questions||[]).map((q,idx)=>(<div className="card" key={q.id||idx} style={{padding:16, margin:'12px 0'}}>
      <div style={{marginBottom:8}}><b>ข้อ {idx+1}:</b> {q.question}</div>
      <div className="row">{(q.options||[]).map((op,i)=>(<label key={i} style={{display:'flex', alignItems:'center', gap:8}}>
        <input type="radio" name={`q${idx}`} onChange={()=>setAnswers(a=>({...a, [q.id||idx]: i}))} />{op}</label>))}
      </div>
    </div>))}
    <button className="btn" onClick={submit}>ส่งคำตอบ</button>
  </div>)
}