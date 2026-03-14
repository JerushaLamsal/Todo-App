import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="page-center">
      <h1>404</h1>
      <p>Page not found.</p>
      <Link className="primary-btn" to="/dashboard">
        Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFoundPage;
