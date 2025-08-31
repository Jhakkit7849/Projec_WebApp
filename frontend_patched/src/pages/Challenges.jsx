import React, { useEffect, useState } from 'react'
import { apiGetChallenges, apiSubmitChallenge } from '../services/api'
import CodeMirror from '@uiw/react-codemirror'
import { cpp } from '@codemirror/lang-cpp'
export default function Challenges({ setToast }){
  const [items, setItems] = useState([]); const [active, setActive] = useState(null)
  const [code, setCode] = useState('// write C code here'); const [stdout, setStdout] = useState('')
  useEffect(()=>{ apiGetChallenges().then(({data})=> setItems(data || [])).catch(()=>setItems([])) }, [])
  const submit = async ()=>{ try{ const { data } = await apiSubmitChallenge(active?.id, { code }); setStdout(data?.result || 'ส่งแล้ว'); setToast('ส่งโค้ดแล้ว') } catch { setToast('ส่งไม่สำเร็จ') } }
  return (<div className="row">
    <div className="col"><h2>Challenges</h2>
      <ul>{items.map(c=>(<li key={c.id}><button className="btn ghost" onClick={()=>setActive(c)}>{c.title}</button></li>))}</ul>
    </div>
    <div className="col">{active && (<div className="card" style={{padding:16}}>
      <h3>{active.title}</h3><p>{active.description}</p><p><b>ตัวอย่าง</b></p>
      <pre><code className="inline">input:</code> {active.sample_input || ''}</pre>
      <pre><code className="inline">output:</code> {active.sample_output || ''}</pre>
      <CodeMirror value={code} height="260px" extensions={[cpp()]} onChange={setCode} />
      <div className="row" style={{marginTop:10}}><button className="btn" onClick={submit}>ส่งโค้ด</button></div>
      {stdout && <div className="card" style={{padding:12, marginTop:10}}><pre style={{whiteSpace:'pre-wrap'}}>{stdout}</pre></div>}
    </div>)}</div>
  </div>)
}