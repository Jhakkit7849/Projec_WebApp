import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiLogin, setToken } from '../services/api'

export default function Login({ setToast }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!email || !password) { setToast('กรุณากรอก Email และ Password'); return }
    setLoading(true)
    try {
      const { data } = await apiLogin({ email, password })
      if (data?.token) {
        setToken(data.token)
        setToast('เข้าสู่ระบบสำเร็จ')
        navigate('/lessons', { replace: true })
      } else {
        setToast('เข้าสู่ระบบไม่สำเร็จ: ไม่พบ token จากเซิร์ฟเวอร์')
      }
    } catch (err) {
      const status = err?.response?.status
      const msg = err?.response?.data?.message
      if (status === 403) {
        setToast(msg || 'กรุณายืนยัน OTP ก่อนเข้าสู่ระบบ')
        navigate('/verify-otp', { state: { email } })
      } else {
        setToast(msg || 'อีเมลหรือรหัสผ่านไม่ถูกต้อง')
      }
    } finally { setLoading(false) }
  }

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 480, margin: '60px auto', padding: 24 }}>
        <h2>เข้าสู่ระบบ</h2>
        <form className="form" onSubmit={onSubmit}>
          <input className="input" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          <input className="input" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
          <button className="btn full" disabled={loading}>{loading ? 'กำลังเข้าสู่ระบบ...' : 'Login'}</button>
        </form>
        <hr className="sep" />
        <div className="row">
          <div className="col">ยังไม่มีบัญชี? <Link to="/register">สมัครสมาชิก</Link></div>
          <div className="col" style={{ textAlign: 'right' }}><Link to="/forgot-password">ลืมรหัสผ่าน?</Link></div>
        </div>
      </div>
    </div>
  )
}
