const DashboardCard = ({ title, count, color }) => {
  return (
    <div className="dashboard-card" style={{ backgroundColor: color }}>
      <h3>{title}</h3>
      <h1>{count}</h1>
    </div>
  );
};

export default DashboardCard;
