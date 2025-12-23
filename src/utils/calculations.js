export const calculatePercentage = (score, total) =>
  total > 0 ? ((score / total) * 100).toFixed(1) : 0;

export const calculateTotal = (subjects) =>
  subjects.reduce((sum, s) => sum + s.score, 0);

export const calculateOverallPercentage = (subjects) => {
  const totalScore = subjects.reduce((s, x) => s + x.score, 0);
  const totalMarks = subjects.reduce((s, x) => s + x.total, 0);
  return totalMarks > 0
    ? ((totalScore / totalMarks) * 100).toFixed(1)
    : 0;
};

export const getGrade = (percentage) => {
  if (percentage >= 90) return 'ممتاز';
  if (percentage >= 80) return 'جيد جداً';
  if (percentage >= 70) return 'جيد';
  if (percentage >= 60) return 'مقبول';
  return 'راسب';
};
