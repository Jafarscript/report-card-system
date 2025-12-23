import { SCHOOL_STRUCTURE, SUBJECT_TOTAL } from "../data/schoolConfig";
import { Plus } from "lucide-react";
import React, { useEffect } from "react";
import { TERMS } from "../data/terms";

const StudentForm = ({
  editingStudent,
  formData,
  setFormData,
  updateSubject,
  addSubject,
  removeSubject,
  handleSubmit,
  resetForm,
  selectedTermId,
  setSelectedTermId
}) => {


  useEffect(() => {
    if (!formData.class) return;

    const subjects = SCHOOL_STRUCTURE[formData.class].subjects.map((name) => ({
      name,
      score: 0,
      total: SUBJECT_TOTAL,
    }));

    setFormData((prev) => ({
      ...prev,
      subjects,
    }));
  }, [formData.class]);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold mb-4">
        {editingStudent ? "تعديل بيانات الطالب" : "إضافة طالب جديد"}
      </h2>
      <div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="اسم الطالب (بالعربية)"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="border rounded p-2"
          />
          <input
            type="text"
            placeholder="Student Name (English)"
            value={formData.nameEnglish}
            onChange={(e) =>
              setFormData({ ...formData, nameEnglish: e.target.value })
            }
            className="border rounded p-2"
          />
          <select
            value={formData.class}
            onChange={(e) =>
              setFormData({ ...formData, class: e.target.value, section: "" })
            }
            className="border rounded p-2"
          >
            <option value="">اختر الصف</option>
            {Object.keys(SCHOOL_STRUCTURE).map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>

          <select
            value={formData.section}
            onChange={(e) =>
              setFormData({ ...formData, section: e.target.value })
            }
            className="border rounded p-2"
            disabled={!formData.class}
          >
            <option value="">اختر الشعبة</option>
            {formData.class &&
              SCHOOL_STRUCTURE[formData.class].sections.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
          </select>
          <select
            value={selectedTermId}
            onChange={(e) => setSelectedTermId(e.target.value)}
            className="border rounded p-2"
          >
            <option value="">اختر الفصل الدراسي</option>
            {TERMS.map((term) => (
              <option key={term.id} value={term.id}>
                {term.name}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="رقم الطالب"
            value={formData.rollNumber}
            onChange={(e) =>
              setFormData({ ...formData, rollNumber: e.target.value })
            }
            className="border rounded p-2"
          />
          <input
            type="text"
            placeholder="الفصل الدراسي"
            value={formData.term}
            onChange={(e) => setFormData({ ...formData, term: e.target.value })}
            className="border rounded p-2"
          />
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold">المواد والدرجات</h3>
            <button
              onClick={addSubject}
              className="bg-green-600 text-white px-4 py-2 rounded text-sm flex items-center gap-1 hover:bg-green-700"
            >
              <Plus className="w-4 h-4" />
              إضافة مادة
            </button>
          </div>
          {formData.subjects.map((subject, idx) => (
            <div key={idx} className="grid grid-cols-4 gap-2 mb-2">
              <input
                type="text"
                placeholder="اسم المادة"
                value={subject.name}
                onChange={(e) => updateSubject(idx, "name", e.target.value)}
                className="border rounded p-2"
              />
              <input
                type="number"
                placeholder="الدرجة"
                value={subject.score}
                onChange={(e) => updateSubject(idx, "score", e.target.value)}
                className="border rounded p-2"
                min="0"
              />
              <input
                type="number"
                placeholder="النهاية العظمى"
                value={subject.total}
                onChange={(e) => updateSubject(idx, "total", e.target.value)}
                className="border rounded p-2"
                min="1"
              />
              <button
                onClick={() => removeSubject(idx)}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                حذف
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <input
            type="number"
            placeholder="أيام الحضور"
            value={formData.attendance.present}
            onChange={(e) =>
              setFormData({
                ...formData,
                attendance: {
                  ...formData.attendance,
                  present: Number(e.target.value),
                },
              })
            }
            className="border rounded p-2"
            min="0"
          />
          <input
            type="number"
            placeholder="إجمالي الأيام"
            value={formData.attendance.total}
            onChange={(e) =>
              setFormData({
                ...formData,
                attendance: {
                  ...formData.attendance,
                  total: Number(e.target.value),
                },
              })
            }
            className="border rounded p-2"
            min="1"
          />
          <select
            value={formData.conduct}
            onChange={(e) =>
              setFormData({ ...formData, conduct: e.target.value })
            }
            className="border rounded p-2"
          >
            <option value="ممتاز">ممتاز</option>
            <option value="جيد جداً">جيد جداً</option>
            <option value="جيد">جيد</option>
            <option value="مقبول">مقبول</option>
          </select>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            {editingStudent ? "حفظ التعديلات" : "إضافة الطالب"}
          </button>
          <button
            onClick={resetForm}
            className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentForm;
