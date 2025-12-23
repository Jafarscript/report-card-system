import { GraduationCap } from "lucide-react";
import {
  calculateOverallPercentage,
  calculatePercentage,
  calculateTotal,
  getGrade,
} from "../utils/calculations";

const ReportCardPrint = ({
  printStudent,
  printRecord,
  setPrintMode,
  setPrintStudent,
}) => {
  if (!printStudent || !printRecord) return null;

  const { subjects, attendance, conduct, termName } = printRecord;

  return (
    <div dir="rtl" className="min-h-screen bg-white p-8">
      <style>{`
        @media print {
          body { margin: 0; }
          @page { size: A4; margin: 10mm; }
        }
      `}</style>

      <div className="max-w-4xl mx-auto border-8 border-blue-600 p-8">
        <div className="text-center mb-6 pb-4 border-b-4 border-blue-600">
          <div className="flex items-center justify-center gap-3 mb-2">
            <GraduationCap className="w-12 h-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-blue-900">
              بطاقة التقرير المدرسي
            </h1>
          </div>
          <p className="text-lg text-gray-600 mt-2">{termName}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6 bg-blue-50 p-4 rounded">
          <div><b>اسم الطالب:</b> {printStudent.name}</div>
          <div><b>الصف:</b> {printStudent.class} - {printStudent.section}</div>
          <div><b>Student Name:</b> {printStudent.nameEnglish}</div>
          <div><b>الرقم:</b> {printStudent.rollNumber}</div>
        </div>

        <table className="w-full border-collapse mb-6">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="border p-3">المادة</th>
              <th className="border p-3">الدرجة</th>
              <th className="border p-3">النهاية</th>
              <th className="border p-3">النسبة</th>
              <th className="border p-3">التقدير</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((subject, i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                <td className="border p-3">{subject.name}</td>
                <td className="border p-3 text-center">{subject.score}</td>
                <td className="border p-3 text-center">{subject.total}</td>
                <td className="border p-3 text-center">
                  {calculatePercentage(subject.score, subject.total)}%
                </td>
                <td className="border p-3 text-center">
                  {getGrade(
                    calculatePercentage(subject.score, subject.total)
                  )}
                </td>
              </tr>
            ))}

            <tr className="bg-blue-100 font-bold">
              <td className="border p-3">المجموع</td>
              <td className="border p-3 text-center">
                {calculateTotal(subjects)}
              </td>
              <td className="border p-3 text-center">
                {subjects.reduce((s, x) => s + x.total, 0)}
              </td>
              <td className="border p-3 text-center">
                {calculateOverallPercentage(subjects)}%
              </td>
              <td className="border p-3 text-center">
                {getGrade(calculateOverallPercentage(subjects))}
              </td>
            </tr>
          </tbody>
        </table>

        <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded">
          <div>
            <b>الحضور:</b> {attendance.present} من {attendance.total}
          </div>
          <div>
            <b>السلوك:</b> {conduct}
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          setPrintMode(false);
          setPrintStudent(null);
        }}
        className="fixed top-4 left-4 bg-red-600 text-white px-6 py-3 rounded print:hidden"
      >
        إغلاق
      </button>
    </div>
  );
};

export default ReportCardPrint;
