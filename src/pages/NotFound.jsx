import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="page-center">
      <div className="not-found animate-fade-in">
        <h1>404</h1>
        <p>Page not found</p>
        <button className="btn btn-primary" onClick={() => navigate("/")}>Go Home</button>
      </div>
    </div>
  );
};

export default NotFound;
