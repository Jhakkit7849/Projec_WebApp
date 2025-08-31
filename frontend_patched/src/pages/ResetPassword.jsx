import React, { useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { apiResetPassword } from '../services/api'

export default function ResetPassword({ setToast }) {
  const [search] = useSearchParams()
  const email = search.get('email') || ''
  const code = search.get('code') || ''
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const navigate = useNavigate()

  const passwordConditions = [
    { label: 'อย่างน้อย 8 ตัวอักษร', valid: password.length >= 8 },
    { label: 'มีตัวอักษรพิมพ์ใหญ่ A-Z', valid: /[A-Z]/.test(password) },
    { label: 'มีตัวอักษรพิมพ์เล็ก a-z', valid: /[a-z]/.test(password) },
    { label: 'มีตัวเลข 0-9', valid: /\d/.test(password) },
    { label: 'มีอักขระพิเศษ เช่น @$!%*?&', valid: /[@$!%*?&]/.test(password) }
  ]

  const onSubmit = async (e) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      return setToast('รหัสผ่านไม่ตรงกัน')
    }

    const allValid = passwordConditions.every(c => c.valid)
    if (!allValid) {
      return setToast('รหัสผ่านยังไม่ตรงตามเงื่อนไขทั้งหมด')
    }

    try {
      await apiResetPassword({ email, code, new_password: password })
      setToast('ตั้งรหัสผ่านใหม่สำเร็จ')
      navigate('/login')
    } catch (err) {
      setToast(err?.response?.data?.message || 'ไม่สำเร็จ')
    }
  }

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 480, margin: '60px auto', padding: 24 }}>
        <h2>ตั้งรหัสผ่านใหม่</h2>
        <form className="form" onSubmit={onSubmit}>
          <input
            className="input"
            type="password"
            placeholder="รหัสผ่านใหม่"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <input
            className="input"
            type="password"
            placeholder="ยืนยันรหัสผ่านใหม่"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
          />

          <ul style={{ fontSize: 14, marginTop: 12, paddingLeft: 20 }}>
            {passwordConditions.map((c, i) => (
              <li key={i} style={{ color: c.valid ? 'lightgreen' : 'crimson' }}>
                {c.label}
              </li>
            ))}
          </ul>

          <button className="btn full" style={{ marginTop: 16 }}>ยืนยัน</button>
        </form>
      </div>
    </div>
  )
}
