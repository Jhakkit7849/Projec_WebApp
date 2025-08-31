import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiGetLessons } from '../services/api'
export default function Lessons(){
  const [items, setItems] = useState([])
  useEffect(()=>{ apiGetLessons().then(({data})=> setItems(data || [])).catch(()=>setItems([])) }, [])
  return (<div><h2>บทเรียน</h2>
    <table className="table"><thead><tr><th>ลำดับ</th><th>ชื่อบทเรียน</th><th>ระดับ</th></tr></thead>
      <tbody>{items.map((x,i)=>(<tr key={x.id||i}><td>{x.order_index ?? i+1}</td><td><Link to={`/lessons/${x.id}`}>{x.title}</Link></td><td><span className="badge">{x.level}</span></td></tr>))}</tbody>
    </table>
  </div>)
}
