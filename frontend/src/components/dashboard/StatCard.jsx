const StatCard = ({ label, value, accent = "green" }) => {
  return (
    <article className={`stat-card ${accent}`}>
      <h3>{label}</h3>
      <p>{value}</p>
    </article>
  );
};

export default StatCard;
