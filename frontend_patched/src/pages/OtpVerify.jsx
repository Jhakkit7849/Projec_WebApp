import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { apiVerifyOtp } from '../services/api'
export default function OtpVerify({ setToast }){
  const [otp, setOtp] = useState(''); const [email, setEmail] = useState(useLocation().state?.email || '')
  const [cooldown, setCooldown] = useState(0); const navigate = useNavigate()
  const submit = async (e) => { e.preventDefault(); try { await apiVerifyOtp({ email, code: otp }); setToast('ยืนยันสำเร็จ! เข้าสู่ระบบได้เลย'); navigate('/login') } catch (err){ setToast(err?.response?.data?.message || 'OTP ไม่ถูกต้อง') } }
  const resend = async () => { setCooldown(30); const t = setInterval(()=>{ setCooldown(c=>{ if(c<=1){clearInterval(t); return 0} return c-1 }) }, 1000); setToast('ส่งรหัสใหม่แล้ว (รอ 30 วิ)') }
  return (<div className="container"><div className="card" style={{maxWidth:480, margin:'60px auto', padding:24}}>
    <h2>ยืนยัน OTP</h2>
    <form className="form" onSubmit={submit}>
      <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="input" placeholder="OTP 6 หลัก" value={otp} onChange={e=>setOtp(e.target.value)} />
      <button className="btn full">ยืนยัน</button>
    </form>
    <hr className="sep"/>
    <button className="btn secondary" disabled={cooldown>0} onClick={resend}>ขอรหัสใหม่ {cooldown>0?`(${cooldown}s)`:''}</button>
  </div></div>)
}