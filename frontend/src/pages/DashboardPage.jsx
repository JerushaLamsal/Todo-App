import { useEffect, useState } from "react";
import NotificationPanel from "../components/dashboard/NotificationPanel";
import ProgressTracker from "../components/dashboard/ProgressTracker";
import StatCard from "../components/dashboard/StatCard";
import {
  fetchNotificationsRequest,
  fetchStatsRequest,
  markNotificationReadRequest,
} from "../services/dashboardService";

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [notifications, setNotifications] = useState([]);

  const loadDashboard = async () => {
    const [statsResponse, notificationsResponse] = await Promise.all([
      fetchStatsRequest(),
      fetchNotificationsRequest(),
    ]);

    setStats(statsResponse.stats);
    setNotifications(notificationsResponse.notifications || []);
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleMarkRead = async (notificationId) => {
    await markNotificationReadRequest(notificationId);
    await loadDashboard();
  };

  if (!stats) {
    return <div className="page-center">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-grid">
      <div className="stats-grid">
        <StatCard label="Total Tasks" value={stats.totalTasks} />
        <StatCard label="Completed" value={stats.completedTasks} accent="blue" />
        <StatCard label="Pending" value={stats.pendingTasks} accent="amber" />
        <StatCard label="Overdue" value={stats.overdueTasks} accent="rose" />
      </div>

      <ProgressTracker completionRate={stats.completionRate} />

      <section className="quick-insights">
        <h3>Quick Insights</h3>
        <div className="insight-list">
          <article>
            <p>Due Today</p>
            <strong>{stats.dueTodayTasks}</strong>
          </article>
          <article>
            <p>High Priority</p>
            <strong>{stats.highPriorityTasks}</strong>
          </article>
          <article>
            <p>Unread Alerts</p>
            <strong>{stats.unreadNotifications}</strong>
          </article>
        </div>
      </section>

      <NotificationPanel notifications={notifications} onRead={handleMarkRead} />
    </div>
  );
};

export default DashboardPage;
