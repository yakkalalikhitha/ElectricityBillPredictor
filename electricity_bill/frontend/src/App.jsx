import { useEffect, useState } from "react";
import Login from "./Login";
import axios from "axios";

function App() {
  const [device, setDevice] = useState("");
  const [hours, setHours] = useState("");
  const [estimatedCost, setEstimatedCost] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  const handlePredict = async () => {
    try {
      const response = await axios.post(
        "http://localhost:8000/api/predict/",
        { device, hours },
        {
          headers: { Authorization: `Token ${token}` },
        }
      );
      setEstimatedCost(response.data.estimated_cost);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken("");
  };

  if (!token) {
    return <Login setToken={setToken} />;
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-100 to-purple-200 p-4 flex flex-col justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          ⚡ Electricity Bill Predictor
        </h2>

        <input
          type="text"
          placeholder="Enter Device (e.g., Fan)"
          value={device}
          onChange={(e) => setDevice(e.target.value)}
          className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-lg bg-black text-white"
        />

        <input
          type="number"
          placeholder="Enter Usage Hours"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
          className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-lg bg-black text-white"
        />

        <button
          onClick={handlePredict}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Predict
        </button>

        {estimatedCost !== null && (
          <div className="mt-6 p-4 bg-green-100 border border-green-400 rounded-lg text-green-800 font-medium">
            Estimated Cost: ${estimatedCost.toFixed(2)}
          </div>
        )}

        <button
          onClick={handleLogout}
          className="mt-6 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default App;
