/** The sign of the site: loose points that have become a rising chart. */
export default function Mark() {
  return (
    <svg className="mark" viewBox="0 0 30 30" width="28" height="28" aria-hidden="true">
      {[[5, 25], [15, 25], [15, 15], [25, 25], [25, 15], [25, 5]].map(([x, y]) => (
        <circle key={x + "-" + y} cx={x} cy={y} r="4.2" />
      ))}
    </svg>
  );
}
