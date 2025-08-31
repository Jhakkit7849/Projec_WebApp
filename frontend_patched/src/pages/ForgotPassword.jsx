import React, { useState } from 'react'
import { apiForgotPassword } from '../services/api'
export default function ForgotPassword({ setToast }){
  const [email, setEmail] = useState('')
  const onSubmit = async (e) => { e.preventDefault(); try { await apiForgotPassword({ email }); setToast('ส่งลิงก์รีเซ็ตรหัสผ่านไปที่อีเมลแล้ว') } catch (err){ setToast(err?.response?.data?.message || 'ส่งลิงก์ไม่สำเร็จ') } }
  return (<div className="container"><div className="card" style={{maxWidth:480, margin:'60px auto', padding:24}}>
    <h2>ลืมรหัสผ่าน</h2>
    <form className="form" onSubmit={onSubmit}>
      <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <button className="btn full">ส่งลิงก์รีเซ็ต</button>
    </form>
  </div></div>)
}