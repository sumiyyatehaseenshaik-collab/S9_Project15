import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

function UserId({ setRole }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const API_URL =
    "https://api.open-meteo.com/v1/forecast?latitude=17.9&longitude=79.6&current_weather=true";

  const fetchWeather = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setWeather(data.current_weather);
    } catch (error) {
      console.error("Failed to fetch weather:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  const logout = () => {
    localStorage.removeItem("role");
    if (setRole) setRole(null);
    navigate("/");
  };

  const getTempClass = (temp) => {
    if (temp > 30) return "bg-warning-subtle border-warning";
    if (temp < 20) return "bg-info-subtle border-info";
    return "bg-light";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f766e, #14b8a6)",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6">

            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="fw-bold mb-0" style={{ color: "white" }}>
                User Dashboard
              </h2>
              <button
                className="btn btn-sm btn-light"
                onClick={logout}
              >
                Logout
              </button>
            </div>

            {/* Weather Card */}
            <div
              className={`card shadow-lg border-2 ${
                weather ? getTempClass(weather.temperature) : ""
              }`}
              style={{ borderRadius: "15px" }}
            >
              <div className="card-body text-center p-5">
                <h4 className="text-muted mb-4">Current Weather</h4>

                {loading ? (
                  <div
                    className="spinner-border"
                    style={{ color: "#0f766e" }}
                    role="status"
                  ></div>
                ) : weather ? (
                  <>
                    <h1 className="display-1 fw-bold mb-0">
                      {weather.temperature}°C
                    </h1>

                    <p className="lead text-capitalize mb-4">
                      Wind: {weather.windspeed} km/h
                    </p>

                    <button
                      className="btn text-white"
                      style={{ backgroundColor: "#0f766e" }}
                      onClick={fetchWeather}
                    >
                      Refresh Data
                    </button>
                  </>
                ) : (
                  <p className="text-danger">
                    Unable to load weather data.
                  </p>
                )}
              </div>

              <div className="card-footer text-muted text-center small">
                Location: 17.9°N, 79.6°E
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default UserId;