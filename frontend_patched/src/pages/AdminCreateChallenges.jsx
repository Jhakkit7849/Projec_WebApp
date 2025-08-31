import React, { useState } from 'react'
import { apiCreateChallenge } from '../services/api'

export default function AdminCreateChallenge({ setToast }) {
  const [challenge, setChallenge] = useState({
    title: '',
    description: '',
    sampleInput: '',
    sampleOutput: '',
    testCases: []
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setChallenge({ ...challenge, [e.target.name]: e.target.value })
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target.result)
        if (!Array.isArray(json)) return setToast("❌ ไฟล์ต้องเป็น array")

        const valid = json.every(tc => tc.input !== undefined && tc.output !== undefined)
        if (!valid) return setToast("❌ Test case ต้องมี input และ output")

        setChallenge({ ...challenge, testCases: json })
        setToast("✅ อัปโหลด test case สำเร็จ")
      } catch (err) {
        setToast("❌ ไฟล์ JSON ไม่ถูกต้อง")
      }
    }
    reader.readAsText(file)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!challenge.title || !challenge.description) {
      return setToast("กรุณากรอกชื่อและคำอธิบายโจทย์")
    }

    try {
      setLoading(true)
      await apiCreateChallenge(challenge)
      setToast("✅ เพิ่ม Challenge สำเร็จ")
      // รีเซ็ตฟอร์มหากต้องการ:
      // setChallenge({ title: '', description: '', sampleInput: '', sampleOutput: '', testCases: [] })
    } catch (err) {
      console.error(err)
      setToast("❌ เพิ่ม Challenge ไม่สำเร็จ")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card" style={{ maxWidth: 600, margin: '40px auto', padding: 24 }}>
      <h2>เพิ่ม Challenge</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input className="input" name="title" placeholder="ชื่อโจทย์" value={challenge.title} onChange={handleChange} />
        <textarea className="input" name="description" placeholder="รายละเอียดโจทย์" rows={3} value={challenge.description} onChange={handleChange} />
        <input className="input" name="sampleInput" placeholder="Sample Input" value={challenge.sampleInput} onChange={handleChange} />
        <input className="input" name="sampleOutput" placeholder="Sample Output" value={challenge.sampleOutput} onChange={handleChange} />
        
        <label style={{ marginTop: 12 }}>
          Upload Test Cases (.json):
          <input type="file" accept=".json" onChange={handleFileUpload} style={{ display: "block", marginTop: 6 }} />
        </label>

        <button className="btn full" disabled={loading}>
          {loading ? 'กำลังเพิ่ม...' : 'เพิ่ม Challenge'}
        </button>
      </form>
    </div>
  )
}
