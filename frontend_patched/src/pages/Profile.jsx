import React, { useEffect, useState } from 'react'
import { apiGetProfile, apiUpdateProfile } from '../services/api'
export default function Profile({ setToast }){
  const [profile, setProfile] = useState({ first_name:'', last_name:'', profile_image:'' })
  useEffect(()=>{ apiGetProfile().then(({data})=> setProfile(data || {})).catch(()=>{}) }, [])
  const save = async (e)=>{ e.preventDefault(); try{ await apiUpdateProfile(profile); setToast('บันทึกโปรไฟล์แล้ว') } catch { setToast('บันทึกไม่สำเร็จ') } }
  return (<div className="row">
    <div className="col"><div className="card" style={{padding:16}}>
      <h2>โปรไฟล์</h2>
      <form className="form" onSubmit={save}>
        <input className="input" placeholder="ชื่อ" value={profile.first_name||''} onChange={e=>setProfile(p=>({...p, first_name:e.target.value}))} />
        <input className="input" placeholder="นามสกุล" value={profile.last_name||''} onChange={e=>setProfile(p=>({...p, last_name:e.target.value}))} />
        <input className="input" placeholder="ลิงก์รูปโปรไฟล์" value={profile.profile_image||''} onChange={e=>setProfile(p=>({...p, profile_image:e.target.value}))} />
        <button className="btn">บันทึก</button>
      </form>
    </div></div>
    <div className="col"><div className="card" style={{padding:16}}>
      <h3>ตัวอย่างรูป</h3>
      {profile.profile_image ? <img src={profile.profile_image} alt="profile" style={{maxWidth:'100%', borderRadius:12}}/> : <div>ยังไม่มีรูป</div>}
    </div></div>
  </div>)
}