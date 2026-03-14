const ProgressTracker = ({ completionRate }) => {
  return (
    <section className="progress-tracker">
      <div className="progress-header">
        <h3>Progress Tracker</h3>
        <span>{completionRate}% Complete</span>
      </div>
      <div className="progress-bar">
        <div style={{ width: `${completionRate}%` }} className="progress-fill" />
      </div>
    </section>
  );
};

export default ProgressTracker;
