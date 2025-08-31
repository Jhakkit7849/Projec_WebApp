import React from "react";
import { Link } from 'react-router-dom'
export default function AdminDashboard() {
  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="row">
        <div className="col card" style={{ padding: 16 }}>
          <h3>จัดการผู้ใช้</h3>
          <p>TODO: ตารางผู้ใช้ เปลี่ยน role / ban / delete</p>
        </div>
        <div className="col card" style={{ padding: 16 }}>
          <h3>จัดการเนื้อหา</h3>
          <ul>
            <li><Link to="/admin/lessons">Lessons</Link></li>
            <li>Quizzes</li>
            <li><Link to="/admin/challenges">Challenges</Link></li>
            <li>Community</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
