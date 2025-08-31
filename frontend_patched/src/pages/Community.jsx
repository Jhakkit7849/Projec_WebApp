import React, { useEffect, useState } from 'react'
import { apiGetPosts, apiCreatePost, apiComment } from '../services/api'
export default function Community({ setToast }){
  const [posts, setPosts] = useState([]); const [title, setTitle] = useState(''); const [content, setContent] = useState('')
  const load = ()=> apiGetPosts().then(({data})=> setPosts(data || [])).catch(()=>setPosts([]))
  useEffect(()=>{ load() }, [])
  const create = async (e)=>{ e.preventDefault(); try{ await apiCreatePost({ title, content, tags: [] }); setTitle(''); setContent(''); setToast('โพสต์แล้ว'); load() } catch { setToast('โพสต์ไม่สำเร็จ') } }
  const reply = async (id, text)=>{ try{ await apiComment(id, { content: text }); setToast('ตอบแล้ว'); load() } catch { setToast('ตอบไม่สำเร็จ') } }
  return (<div><h2>Community</h2>
    <form className="form" onSubmit={create}>
      <input className="input" placeholder="หัวข้อ" value={title} onChange={e=>setTitle(e.target.value)} />
      <textarea className="input" placeholder="เนื้อหา" value={content} onChange={e=>setContent(e.target.value)} />
      <button className="btn">โพสต์</button>
    </form><hr className="sep"/>
    {(posts||[]).map(p=>(<div className="card" key={p.id} style={{padding:12, margin:'10px 0'}}>
      <h3 style={{margin:'6px 0'}}>{p.title}</h3>
      <div style={{color:'var(--muted)'}}>by @{p.user_id}</div>
      <div style={{margin:'6px 0'}}>{p.content}</div>
      <details><summary>ตอบกลับ</summary><ReplyBox onSend={(t)=>reply(p.id,t)} /></details>
    </div>))}
  </div>)
}
function ReplyBox({ onSend }){
  const [t, setT] = useState('')
  return (<div className="row" style={{marginTop:8}}>
    <input className="input" placeholder="พิมพ์คำตอบ..." value={t} onChange={e=>setT(e.target.value)} />
    <button className="btn" onClick={()=>{ onSend(t); setT('') }}>ส่ง</button>
  </div>)
}