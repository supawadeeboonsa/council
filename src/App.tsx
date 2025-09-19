import { useState } from "react";
import MemberForm from "./components/MemberForm";
import MemberTable from "./components/MemberTable";
import type { Member } from "./types";

export default function App() {
  const [members, setMembers] = useState<Member[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-6">

        {/* ฟอร์มเพิ่ม/แก้ไขสมาชิก */}
        <MemberForm
          members={members}
          setMembers={setMembers}
          editIndex={editIndex}
          setEditIndex={setEditIndex}
        />

        {/* ตารางแสดงรายชื่อสมาชิก */}
        <MemberTable
          members={members}
          setMembers={setMembers}
          setEditIndex={setEditIndex}
        />
      </div>
    </div>
  );
}
