import StudentCard from './StudentCard';

const StudentList = ({ students, onEdit, onDelete, onPrint }) => (
  <div className="bg-white rounded-lg shadow-lg p-6">
    <h2 className="text-2xl font-bold mb-4">
      قائمة الطلاب ({students.length})
    </h2>

    <div className="grid gap-4">
      {students.map(student => (
        <StudentCard
          key={student.id}
          student={student}
          onEdit={onEdit}
          onDelete={onDelete}
          onPrint={onPrint}
        />
      ))}
    </div>
  </div>
);

export default StudentList;
