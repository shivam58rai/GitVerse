import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import { getMyRepositories } from "../../services/repoService";
import { Link } from "react-router-dom";
function Dashboard() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const data = await getMyRepositories();
        setRepos(data);
      } catch (err) {
        console.error("Repository Error:", err);
        setError(err.response?.data?.message || "Failed to load repositories");
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  return (
  <MainLayout>
    <div className="dashboard">
      <h1>Welcome to GitVerse 👋</h1>

      <div className="dashboard-header">
        <h2>Your Repositories</h2>

        <Link to="/repositories/create" className="create-repo-btn">
          + New Repository
        </Link>
      </div>

      {loading && <p>Loading repositories...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && repos.length === 0 && (
        <p>You don't have any repositories yet.</p>
      )}

      <div className="repo-grid">
        {repos.map((repo) => (
          <Link
            to={`/repository/${repo._id}`}
            className="repo-card"
            key={repo._id}
          >
            <h3>{repo.name}</h3>
            <p>{repo.description || "No description"}</p>
            <span>⭐ {repo.stars?.length || 0}</span>
          </Link>
        ))}
      </div>
    </div>
  </MainLayout>
);
}

export default Dashboard;