import { formatDistanceToNow } from "date-fns";

const NotificationPanel = ({ notifications, onRead }) => {
  return (
    <section className="notification-panel">
      <h3>Due Task Notifications</h3>

      {notifications.length === 0 ? (
        <p className="muted">No notifications right now.</p>
      ) : (
        <ul className="notification-list">
          {notifications.map((item) => (
            <li key={item._id} className={item.read ? "read" : ""}>
              <div>
                <p>{item.message}</p>
                <small>
                  {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
                </small>
              </div>
              {!item.read && (
                <button type="button" onClick={() => onRead(item._id)}>
                  Mark Read
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default NotificationPanel;
