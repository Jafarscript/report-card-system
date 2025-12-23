import { Printer, Edit2, Trash2 } from "lucide-react";
import {
  calculateTotal,
  calculateOverallPercentage,
  getGrade,
} from "../utils/calculations";
import { useState } from "react";

const StudentCard = ({ student, onEdit, onDelete, onPrint }) => {
  // ✅ Normalize records (supports old + new data)
  const records = student.records || student.record || [];

  if (records.length === 0) return null;

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [activeTermId, setActiveTermId] = useState(records[0].termId);

  const activeRecord = records.find(
    (r) => r.termId === activeTermId
  );

  if (!activeRecord) return null;

  const percentage = calculateOverallPercentage(activeRecord.subjects);

  return (
    <div className="border rounded-lg p-4 hover:shadow-md">
      <div className="flex justify-between mb-2">
        <div>
          <h3 className="text-xl font-bold">{student.name}</h3>
          <p className="text-gray-600">
            {student.class} - {student.section} | رقم: {student.rollNumber}
          </p>

          {/* ✅ Term selector */}
          <select
            value={activeTermId}
            onChange={(e) => setActiveTermId(e.target.value)}
            className="border rounded px-2 py-1 text-sm mt-1"
          >
            {records.map((record) => (
              <option key={record.termId} value={record.termId}>
                {record.termName}
              </option>
            ))}
          </select>
        </div>

        <div className="flex self-center gap-2">
          <button
            onClick={() => onPrint(student, activeRecord)}
            className="bg-green-600 text-white p-2 rounded hover:bg-green-700"
          >
            <Printer size={18} />
          </button>

          <button
            onClick={() => onEdit(student)}
            className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            <Edit2 size={18} />
          </button>

          <button
            onClick={() => onDelete(student.id)}
            className="bg-red-600 text-white p-2 rounded hover:bg-red-700"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 bg-gray-50 p-3 rounded text-sm">
        <div>المجموع: {calculateTotal(activeRecord.subjects)}</div>
        <div>النسبة: {percentage}%</div>
        <div>التقدير: {getGrade(percentage)}</div>
      </div>
    </div>
  );
};

export default StudentCard;
