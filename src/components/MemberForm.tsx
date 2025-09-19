import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Member } from "../types";

interface MemberFormProps {
  members: Member[];
  setMembers: React.Dispatch<React.SetStateAction<Member[]>>;
  editIndex: number | null;
  setEditIndex: React.Dispatch<React.SetStateAction<number | null>>;
}

// Schema สำหรับ validate
const MemberSchema = z.object({
  prefix: z.string().min(1, "กรุณาเลือกคำนำหน้า"),
  firstName: z.string().min(1, "กรุณากรอกชื่อ"),
  lastName: z.string().min(1, "กรุณากรอกนามสกุล"),
  photo: z.any().optional(),
  experience: z.string().min(1, "กรุณากรอกประวัติการทำงาน"),
  achievements: z.string().min(1, "กรุณากรอกผลงานที่ผ่านมา"),
  position: z.string().min(1, "กรุณากรอกตำแหน่ง"),
  ministry: z.string().min(1, "กรุณากรอกกระทรวง"),
  party: z.string().min(1, "กรุณากรอกพรรคการเมือง"),
});



type MemberFormInputs = z.infer<typeof MemberSchema>;

export default function MemberForm({
  members,
  setMembers,
  editIndex,
  setEditIndex,
}: MemberFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MemberFormInputs>({
    resolver: zodResolver(MemberSchema),
  });

  // ฟังก์ชันเมื่อ submit
  const onSubmit = (data: MemberFormInputs) => {
  const preparedData = {
        ...data,
        photo: data.photo?.[0] || undefined, // 👈 ดึงแค่ไฟล์แรกจาก FileList
      };

      if (editIndex !== null) {
        const updated = [...members];
        updated[editIndex] = preparedData;
        setMembers(updated);
        setEditIndex(null);
      } 
      else {
        setMembers([...members, preparedData]);
      }

      reset();
    };


  return (
    <div className="member-form-container">
      <div className="member-form-wrapper">
        <div className="member-form-card">
          <div className="member-form-bg-pattern"></div>
          <div className="member-form-content">
            
            {/* Header */}
            <h1 className="center">
            ระบบจัดการข้อมูลสมาชิกคณะรัฐมนตรี
            </h1>
            <div className="member-form-header">
              <h2 className="member-form-title">
                {editIndex !== null ? "แก้ไขข้อมูลสมาชิก" : "เพิ่มสมาชิกใหม่"}
              </h2>
              <p className="member-form-subtitle">
                {editIndex !== null ? "ปรับปรุงข้อมูลสมาชิกให้เป็นปัจจุบัน" : "เพิ่มสมาชิกใหม่เข้าสู่ระบบ"}
              </p>
              <div className="member-form-divider">
                <div className="member-form-divider-line"></div>
              </div>
            </div>

            {/* Form */}
            <div className="member-form-inner">
              <form onSubmit={handleSubmit(onSubmit)} className="member-form">
                
                {/* Basic Info Grid */}
                <div className="form-grid">
                  {/* คำนำหน้า */}
                  <div className="form-field">
                    <label className="form-label">
                      <span className="form-label-icon">🏷️</span>
                      <span>คำนำหน้า</span>
                    </label>
                    <div className="form-input-wrapper">
                      <select {...register("prefix")} className="form-select">
                        <option value="">คำนำหน้า</option>
                        <option value="นาย">นาย</option>
                        <option value="นาง">นาง</option>
                        <option value="นางสาว">นางสาว</option>
                      </select>
                      <div className="form-select-arrow">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                    {errors.prefix && (
                      <div className="form-error">
                        <span>⚠️</span>
                        <span>{errors.prefix.message}</span>
                      </div>
                    )}
                  </div>

                  {/* ชื่อ */}
                  <div className="form-field">
                    <label className="form-label">
                      <span>ชื่อ</span>
                    </label>
                    <div className="form-input-wrapper">
                      <input
                        {...register("firstName")}
                        placeholder="กรอกชื่อของคุณ..."
                        className="form-input"
                      />
                    </div>
                    {errors.firstName && (
                      <div className="form-error">
                        <span>{errors.firstName.message}</span>
                      </div>
                    )}
                  </div>

                  {/* นามสกุล */}
                  <div className="form-field">
                    <label className="form-label">
                      <span className="form-label-icon">👥</span>
                      <span>นามสกุล</span>
                    </label>
                    <div className="form-input-wrapper">
                      <input
                        {...register("lastName")}
                        placeholder="กรอกนามสกุลของคุณ..."
                        className="form-input"
                      />
                    </div>
                    {errors.lastName && (
                      <div className="form-error">
                        <span>{errors.lastName.message}</span>
                      </div>
                    )}
                  </div>

                  {/* รูปถ่าย */}
                  <div className="form-field">
                    <label className="form-label">
                      <span className="form-label-icon">📸</span>
                      <span>รูปถ่าย</span>
                    </label>
                    <input
                      type="file"
                      {...register("photo")}
                      accept="image/*"
                      className="form-file-input"
                    />
                    <p className="form-helper">
                      <span>รองรับไฟล์ JPG, PNG, GIF ขนาดไม่เกิน 5MB</span>
                    </p>
                  </div>
                </div>

                {/* Position Info Grid */}
                <div className="form-grid">
                  {/* ตำแหน่งรัฐมนตรี */}
                  <div className="form-field">
                    <label className="form-label">
                      <span className="form-label-icon">🏛️</span>
                      <span>ตำแหน่งรัฐมนตรี</span>
                    </label>
                    <div className="form-input-wrapper">
                      <input
                        {...register("position")}
                        placeholder="เช่น รัฐมนตรีว่าการกระทรวง..."
                        className="form-input"
                      />
                    </div>
                    {errors.position && (
                      <div className="form-error">
                        <span>{errors.position.message}</span>
                      </div>
                    )}
                  </div>

                  {/* กระทรวง */}
                  <div className="form-field">
                    <label className="form-label">
                      <span className="form-label-icon">🏢</span>
                      <span>กระทรวง</span>
                    </label>
                    <div className="form-input-wrapper">
                      <input
                        {...register("ministry")}
                        placeholder="เช่น กระทรวงการคลัง, กระทรวงศึกษา..."
                        className="form-input"
                      />
                    </div>
                    {errors.ministry && (
                      <div className="form-error">
                        <span>{errors.ministry.message}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* พรรคการเมือง */}
                <div className="form-field form-field-full">
                  <label className="form-label">
                    <span className="form-label-icon">🗳️</span>
                    <span>สังกัดพรรคการเมือง</span>
                  </label>
                  <div className="form-input-wrapper">
                    <input
                      {...register("party")}
                      placeholder="เช่น พรรคพลังประชารัฐ, พรรคเพื่อไทย..."
                      className="form-input"
                    />
                  </div>
                  {errors.party && (
                    <div className="form-error">
                      <span>{errors.party.message}</span>
                    </div>
                  )}
                </div>

                {/* ประวัติการทำงาน */}
                <div className="form-field form-field-full">
                  <label className="form-label">
                    <span className="form-label-icon">💼</span>
                    <span>ประวัติการทำงาน</span>
                  </label>
                  <div className="form-input-wrapper">
                    <textarea
                      {...register("experience")}
                      placeholder="เล่าประวัติการทำงานที่ผ่านมา เช่น ตำแหน่งที่เคยดำรง, องค์กรที่เคยทำงาน, ประสบการณ์สำคัญ..."
                      className="form-textarea"/>
                  </div>
                  {errors.experience && (
                    <div className="form-error">
                      <span>{errors.experience.message}</span>
                    </div>
                  )}
                </div>

                {/* ผลงานที่ผ่านมา */}
                <div className="form-field form-field-full">
                  <label className="form-label">
                    <span className="form-label-icon">🏆</span>
                    <span>ผลงานที่ผ่านมา</span>
                  </label>
                  <div className="form-input-wrapper">
                    <textarea
                      {...register("achievements")}
                      placeholder="รายละเอียดผลงานและความสำเร็จที่ผ่านมา เช่น โครงการที่สำคัญ, รางวัลที่ได้รับ, ความสำเร็จในหน้าที่..."
                      className="form-textarea"/>
                  </div>
                  {errors.achievements && (
                    <div className="form-error">
                      <span>{errors.achievements.message}</span>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button type="submit" className="form-button">
                  <span className="form-button-content">
                    <span className="form-button-icon">
                      {editIndex !== null ? "💾" : "➕"}
                    </span>
                    <span>{editIndex !== null ? "บันทึกการแก้ไข" : "เพิ่มสมาชิก"}</span>
                  </span>
                  <div className="form-button-effect"></div>
                </button>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}