import { useState, useRef } from "react";
import Header from "./Header";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";
import ReportCardPrint from "./ReportCardPrint";
import { TERMS } from "../data/terms";

const ReportCardApp = () => {
  const [selectedTermId, setSelectedTermId] = useState("");
  const [printRecord, setPrintRecord] = useState(null);

  const [students, setStudents] = useState([
  {
    id: 1,
    name: "أحمد محمد",
    nameEnglish: "Ahmed Mohammed",
    class: "الصف الثالث",
    section: "أ",
    rollNumber: "301",
    records: [   // ✅ plural
      {
        termId: "2024_Term1",
        termName: "الفصل الأول 2024",
        subjects: [
          { name: "القرآن الكريم", score: 95, total: 100 },
          { name: "اللغة العربية", score: 88, total: 100 },
          { name: "الرياضيات", score: 92, total: 100 },
          { name: "العلوم", score: 85, total: 100 },
          { name: "التربية الإسلامية", score: 90, total: 100 },
        ],
        attendance: { present: 85, total: 90 },
        conduct: "ممتاز",
      },
    ],
  },
]);


  const nextId = useRef(
    students.length ? Math.max(...students.map((s) => s.id)) + 1 : 1
  );

  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [printMode, setPrintMode] = useState(false);
  const [printStudent, setPrintStudent] = useState(null);

  const defaultSubjects = [
    "القرآن الكريم",
    "اللغة العربية",
    "الرياضيات",
    "العلوم",
    "التربية الإسلامية",
  ];

  const [formData, setFormData] = useState({
    name: "",
    nameEnglish: "",
    class: "",
    section: "",
    rollNumber: "",
    subjects: defaultSubjects.map((name) => ({ name, score: 0, total: 100 })),
    attendance: { present: 0, total: 0 },
    conduct: "جيد",
    term: "الفصل الأول 2024",
  });

  const handleSubmit = () => {
  if (!selectedTermId) {
    alert("اختر الفصل الدراسي");
    return;
  }

  const termRecord = {
    termId: selectedTermId,
    termName: TERMS.find(t => t.id === selectedTermId).name,
    subjects: formData.subjects,
    attendance: formData.attendance,
    conduct: formData.conduct
  };

  if (editingStudent) {
    setStudents(students.map(student => {
      if (student.id !== editingStudent.id) return student;

      const existing = student.records.find(
        r => r.termId === selectedTermId
      );

      return {
        ...student,
        records: existing
          ? student.records.map(r =>
              r.termId === selectedTermId ? termRecord : r
            )
          : [...student.records, termRecord]
      };
    }));
  } else {
    setStudents([
      ...students,
      {
        id: nextId.current++,
        name: formData.name,
        nameEnglish: formData.nameEnglish,
        class: formData.class,
        section: formData.section,
        rollNumber: formData.rollNumber,
        records: [termRecord]
      }
    ]);
  }

  resetForm();
};


  const resetForm = () => {
    setFormData({
      name: "",
      nameEnglish: "",
      class: "",
      section: "",
      rollNumber: "",
      subjects: defaultSubjects.map((name) => ({ name, score: 0, total: 100 })),
      attendance: { present: 0, total: 0 },
      conduct: "جيد",
      term: "الفصل الأول 2024",
    });
    setShowForm(false);
  };

  const handleEdit = (student) => {
    setFormData(student);
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (confirm("هل أنت متأكد من حذف هذا الطالب؟")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const handlePrint = (student, record) => {
  setPrintStudent(student);
  setPrintRecord(record);
  setPrintMode(true);

  setTimeout(() => window.print(), 100);
};

  const updateSubject = (index, field, value) => {
    const newSubjects = [...formData.subjects];
    newSubjects[index][field] = field === "name" ? value : Number(value);
    setFormData({ ...formData, subjects: newSubjects });
  };

  const addSubject = () => {
    setFormData({
      ...formData,
      subjects: [...formData.subjects, { name: "", score: 0, total: 100 }],
    });
  };

  const removeSubject = (index) => {
    const newSubjects = formData.subjects.filter((_, i) => i !== index);
    setFormData({ ...formData, subjects: newSubjects });
  };

  if (printMode && printStudent) {
    return (
      <ReportCardPrint
        printStudent={printStudent}
        setPrintMode={setPrintMode}
        setPrintStudent={setPrintStudent}
        printRecord={printRecord}
      />
    );
  }

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-6"
    >
      <div className="max-w-7xl mx-auto">
        <Header
          showForm={showForm}
          onToggleForm={() => setShowForm(!showForm)}
        />

        {showForm && (
          <StudentForm
            editingStudent={editingStudent}
            formData={formData}
            setFormData={setFormData}
            addSubject={addSubject}
            updateSubject={updateSubject}
            removeSubject={removeSubject}
            handleSubmit={handleSubmit}
            setEditingStudent={setEditingStudent}
            resetForm={resetForm}
            selectedTermId={selectedTermId}
            setSelectedTermId={setSelectedTermId}
          />
        )}

        <StudentList
          students={students}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onPrint={handlePrint}
        />
      </div>
    </div>
  );
};

export default ReportCardApp;
