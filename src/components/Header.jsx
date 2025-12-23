import { GraduationCap, Plus } from 'lucide-react';

const Header = ({ showForm, onToggleForm }) => (
  <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <GraduationCap className="w-10 h-10 text-blue-600" />
        <h1 className="text-3xl font-bold">نظام بطاقات التقرير المدرسي</h1>
      </div>

      <button
        onClick={onToggleForm}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2"
      >
        <Plus className="w-5 h-5" />
        {showForm ? 'إلغاء' : 'إضافة طالب جديد'}
      </button>
    </div>
  </div>
);

export default Header;
