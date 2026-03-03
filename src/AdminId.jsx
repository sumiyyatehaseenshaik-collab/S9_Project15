import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function AdminId({ setRole }) {
  const [clothes, setClothes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    fetchClothing();
  }, []);

  const fetchClothing = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://fakestoreapi.com/products");
      setClothes(res.data);
    } catch (error) {
      console.error("Error fetching data", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredClothes = clothes.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      filterCategory === "all" || item.category === filterCategory;

    return matchesSearch && matchesCategory;
  });

  const deleteItem = (id) => {
    if (window.confirm("Are you sure to delete?")) {
      setClothes(clothes.filter((item) => item.id !== id));
    }
  };

  const logout = () => {
    localStorage.removeItem("role");
    if (setRole) setRole(null);
    navigate("/");
  };

  const categories = ["all", "men's clothing", "women's clothing"];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f766e, #14b8a6)",
        padding: "40px 0",
      }}
    >
      <div className="container bg-white p-4 rounded shadow">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold" style={{ color: "#0f766e" }}>
            Admin Dashboard
          </h2>
          <button
            className="btn text-white"
            style={{ backgroundColor: "#0f766e" }}
            onClick={logout}
          >
            Logout
          </button>
        </div>

        {/* Controls */}
        <div className="row mb-4">
          <div className="col-md-6 mb-2">
            <input
              type="text"
              className="form-control"
              placeholder="Search product..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="col-md-6">
            <select
              className="form-select"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Product Count */}
        <p className="text-muted">
          Total Products: {filteredClothes.length}
        </p>

        {/* Product Cards */}
        {loading ? (
          <div className="text-center">
            <div
              className="spinner-border"
              style={{ color: "#0f766e" }}
            ></div>
          </div>
        ) : (
          <div className="row">
            {filteredClothes.map((item) => (
              <motion.div
                key={item.id}
                className="col-md-4 mb-4"
                whileHover={{ scale: 1.05 }}
              >
                <div className="card h-100 shadow-sm">
                  <img
                    src={item.image}
                    className="card-img-top p-3"
                    alt={item.title}
                    style={{ height: "250px", objectFit: "contain" }}
                  />

                  <div className="card-body d-flex flex-column">
                    <h6 className="text-muted">{item.category}</h6>
                    <h5 className="card-title">{item.title}</h5>
                    <h4
                      className="fw-bold mb-3"
                      style={{ color: "#0f766e" }}
                    >
                      ${item.price}
                    </h4>

                    <div className="mt-auto d-flex gap-2">
                      <button
                        className="btn text-white w-50"
                        style={{ backgroundColor: "#14b8a6" }}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger w-50"
                        onClick={() => deleteItem(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminId;