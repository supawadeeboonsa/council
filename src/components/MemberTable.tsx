import React from "react";
import type { Member } from "../types";


interface MemberTableProps {
  members: Member[];
  setMembers: React.Dispatch<React.SetStateAction<Member[]>>;
  setEditIndex: React.Dispatch<React.SetStateAction<number | null>>;
}

export default function MemberTable({
  members,
  setMembers,
  setEditIndex,
}: MemberTableProps) {
  // ฟังก์ชันลบ
  const handleDelete = (index: number) => {
    const updated = members.filter((_, i) => i !== index);
    setMembers(updated);
  };

  return (
    <div className="member-table-container">
      {/* Header */}
      <div className="member-table-header">
        <h2 className="member-table-title">รายชื่อสมาชิก</h2>
        <div className="member-table-divider"></div>
      </div>
      
      {members.length === 0 ? (
        /* Empty State */
        <div className="member-table-empty">
          <div className="member-table-empty-icon">📝</div>
          <p className="member-table-empty-title">ยังไม่มีข้อมูลสมาชิก</p>
          <p className="member-table-empty-subtitle">เริ่มต้นเพิ่มสมาชิกคนแรกของคุณ</p>
        </div>
      ) : (
        <>
          {/* Table */}
          <div className="member-table-wrapper">
            <div className="member-table-card">
              <table className="member-table">
                <thead>
                  <tr className="member-table-header-row">
                    <th className="member-table-header-cell">
                      <div className="member-table-header-content">
                        <span>👤</span>
                        <span>ชื่อ-นามสกุล</span>
                      </div>
                    </th>
                    <th className="member-table-header-cell">
                      <div className="member-table-header-content">
                        <span>🏛️</span>
                        <span>ตำแหน่ง</span>
                      </div>
                    </th>
                    <th className="member-table-header-cell">
                      <div className="member-table-header-content">
                        <span>🗳️</span>
                        <span>พรรค</span>
                      </div>
                    </th>
                    <th className="member-table-header-cell center">
                      <div className="member-table-header-content center">
                        <span>⚙️</span>
                        <span>การจัดการ</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m, i) => (
                    <tr key={i} className="member-table-body-row">
                      <td className="member-table-body-cell">
                      <div className="member-info">
                        {m.photo && (
                          <img
                            src={m.photo instanceof File ? URL.createObjectURL(m.photo) : m.photo}
                            alt={`${m.firstName} ${m.lastName}`}
                            className="member-info-photo"
                          />
                        )}
                        <span className="member-info-name">{m.prefix} {m.firstName} {m.lastName}</span>
                      </div>
                    </td>


                      
                      {/* ตำแหน่ง */}
                      <td className="member-table-body-cell">
                        <div className="member-table-position">
                          <div className="member-table-position-title">{m.position}</div>
                          <div className="member-table-ministry">({m.ministry})</div>
                        </div>
                      </td>
                      
                      {/* พรรค */}
                      <td className="member-table-body-cell">
                        <span className="member-table-party-badge">
                          {m.party}
                        </span>
                      </td>
                      
                      {/* การจัดการ */}
                      <td className="member-table-body-cell">
                        <div className="member-table-actions">
                          <button
                            onClick={() => setEditIndex(i)}
                            className="member-table-button edit"
                          >
                            <span>✏️</span>
                            <span>แก้ไข</span>
                          </button>
                          <button
                            onClick={() => handleDelete(i)}
                            className="member-table-button delete"
                          >
                            <span>🗑️</span>
                            <span>ลบ</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* สถิติสรุป */}
          <div className="member-table-stats">
            <div className="member-table-stats-content">
              <div className="member-table-stats-title">
                <span className="member-table-stats-title-icon">📊</span>
                <span className="member-table-stats-title-text">สถิติรวม</span>
              </div>
              <div className="member-table-stats-items">
                <div className="member-table-stats-item">
                  <div className="member-table-stats-number">{members.length}</div>
                  <div className="member-table-stats-label">สมาชิกทั้งหมด</div>
                </div>
                <div className="member-table-stats-item">
                  <div className="member-table-stats-number">
                    {new Set(members.map(m => m.party)).size}
                  </div>
                  <div className="member-table-stats-label">พรรคการเมือง</div>
                </div>
                <div className="member-table-stats-item">
                  <div className="member-table-stats-number">
                    {new Set(members.map(m => m.ministry)).size}
                  </div>
                  <div className="member-table-stats-label">กระทรวง</div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}