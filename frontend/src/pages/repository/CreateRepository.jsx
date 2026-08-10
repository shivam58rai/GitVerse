import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import { createRepository } from "../../services/repoService";

function CreateRepository() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const repo = await createRepository(formData);
      navigate(`/repository/${repo._id}`);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to create repository"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="repo-form-page">
        <h1>Create Repository</h1>

        <form className="repo-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Repository Name</label>
            <input
              type="text"
              name="name"
              placeholder="my-project"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Describe your repository"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button
            type="submit"
            className="auth-btn"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Repository"}
          </button>
        </form>
      </div>
    </MainLayout>
  );
}

export default CreateRepository;