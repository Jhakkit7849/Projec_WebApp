import React, { useState } from 'react'
import { apiCreateLesson } from '../services/api'

const getErrMsg = (err, fallback = 'เพิ่มบทเรียนล้มเหลว') =>
  err?.response?.data?.message ||
  (Array.isArray(err?.response?.data?.errors) &&
    err.response.data.errors.map(e => e.msg).join(', ')) ||
  err?.message ||
  fallback

export default function AdminCreateLesson({ setToast }) {
  const [lesson, setLesson] = useState({
    title: '',
    content: '',
    level: 'basic',
    order_index: 1,
  })
  const [loading, setLoading] = useState(false)

  const submitLesson = async (e) => {
    e.preventDefault()

    const cleanLevel = (lesson.level || '').toLowerCase().trim()
    if (!['basic', 'advanced'].includes(cleanLevel)) {
      return setToast('ระดับบทเรียนต้องเป็น basic หรือ advanced')
    }

    const idx = Number(lesson.order_index)
    if (!Number.isInteger(idx) || idx < 1) {
      return setToast('ลำดับบทเรียน (order_index) ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    }

    if (!lesson.title.trim() || !lesson.content.trim()) {
      return setToast('กรุณากรอกชื่อบทเรียนและเนื้อหาให้ครบถ้วน')
    }

    try {
      setLoading(true)
      await apiCreateLesson({
        title: lesson.title.trim(),
        content: lesson.content,    
        level: cleanLevel,          
        order_index: idx,            
      })
      setToast('เพิ่มบทเรียนสำเร็จ')
      // ถ้าต้องการเคลียร์ฟอร์ม ให้ uncomment บรรทัดด้านล่าง
      // setLesson({ title: '', content: '', level: 'basic', order_index: 1 })
    } catch (err) {
      setToast(getErrMsg(err))
      console.error('Create lesson error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card" style={{ maxWidth: 600, margin: '40px auto', padding: 24 }}>
      <h2>เพิ่มบทเรียน</h2>
      <form className="form" onSubmit={submitLesson}>
        <input
          className="input"
          placeholder="ชื่อบทเรียน"
          value={lesson.title}
          onChange={e => setLesson({ ...lesson, title: e.target.value })}
        />
        <input
          className="input"
          placeholder="ระดับ (basic/advanced)"
          value={lesson.level}
          onChange={e => setLesson({ ...lesson, level: e.target.value })}
        />
        <input
          className="input"
          placeholder="ลำดับ"
          type="number"
          min={1}
          step={1}
          value={lesson.order_index}
          onChange={e => {
            const v = e.target.value
            setLesson({ ...lesson, order_index: v === '' ? '' : Number(v) })
          }}
        />
        <textarea
          className="input"
          placeholder="เนื้อหา (HTML)"
          rows={4}
          value={lesson.content}
          onChange={e => setLesson({ ...lesson, content: e.target.value })}
        />
        <button className="btn full" disabled={loading}>
          {loading ? 'กำลังเพิ่ม...' : 'เพิ่มบทเรียน'}
        </button>
      </form>
    </div>
  )
}
