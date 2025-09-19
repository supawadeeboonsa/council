// src/types.ts
export interface Member {
  prefix: string;        // คำนำหน้า เช่น นาย, นาง, นางสาว
  firstName: string;     // ชื่อ
  lastName: string;      // นามสกุล
  photo?: File;     // ไฟล์รูปถ่าย (เลือกได้)
  experience: string;    // ประวัติการทำงาน
  achievements: string;  // ผลงานที่ผ่านมา
  position: string;      // ตำแหน่งรัฐมนตรี
  ministry: string;      // กระทรวง
  party: string;         // พรรคการเมือง
}
