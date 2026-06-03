export const computeCourseProgressLabel = ({ completedLectures, totalLectures, percentage }) => {
  const total = Number(totalLectures) || 0;
  const completed = Number(completedLectures) || 0;
  const pct = Number(percentage);

  if (total === 0) return { label: '0%', subLabel: `0/${total} lectures` };

  return {
    label: `${Number.isFinite(pct) ? pct : Math.round((completed / total) * 100)}%`,
    subLabel: `${completed}/${total} lectures`
  };
};

