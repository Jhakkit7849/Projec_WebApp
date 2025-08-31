import React, { useEffect, useState } from 'react'
import { apiGetRanking } from '../services/api'
// export default function Ranking(){
//   const [items, setItems] = useState([])
//   useEffect(()=>{ apiGetRanking().then(({data})=> setItems(data || [])).catch(()=>setItems([])) }, [])
//   return (<div><h2>Ranking</h2>
//     <table className="table"><thead><tr><th>#</th><th>User</th><th>Score</th></tr></thead>
//       <tbody>{(items||[]).map((r,i)=>(<tr key={r.user_id||i}><td>{i+1}</td><td>@{r.user_id}</td><td>{r.score}</td></tr>))}</tbody>
//     </table></div>)
// }
const mockRankings = [
  { user: "Jakkrit", score: 150 },
  { user: "Teerakarn", score: 120 },
  { user: "Guest123", score: 95 },
]

export default function Ranking() {
  return (
    <div className="container">
      <h2>อันดับคะแนนผู้เรียน</h2>
      <ol>
        {mockRankings.map((r, i) => (
          <li key={i}>
            {r.user} - {r.score} คะแนน
          </li>
        ))}
      </ol>
    </div>
  )
}