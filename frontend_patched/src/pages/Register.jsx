import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiRegister } from '../services/api'

export default function Register({ setToast }) {
  const navigate = useNavigate()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      setToast('รหัสผ่านทั้งสองช่องไม่ตรงกัน')
      return
    }
    try {
      await apiRegister({
        email,
        password,
        first_name: firstName,
        last_name: lastName
      })
      setToast('สมัครสำเร็จ กรุณายืนยัน OTP')
      navigate('/verify-otp', { state: { email } })
    } catch (err) {
      setToast(err?.response?.data?.message || 'สมัครไม่สำเร็จ')
    }
  }

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 520, margin: '60px auto', padding: 24 }}>
        <h2>สมัครสมาชิก</h2>
        <form className="form" onSubmit={onSubmit}>
          <input className="input" placeholder="ชื่อ" value={firstName} onChange={e => setFirstName(e.target.value)} />
          <input className="input" placeholder="นามสกุล" value={lastName} onChange={e => setLastName(e.target.value)} />
          <input className="input" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          <input className="input" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
          <input className="input" type="password" placeholder="ยืนยันรหัสผ่าน" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
          <button className="btn full">Register</button>
        </form>
        <hr className="sep" />
        <div>มีบัญชีอยู่แล้ว? <Link to="/login">เข้าสู่ระบบ</Link></div>
      </div>
    </div>
  )
}
