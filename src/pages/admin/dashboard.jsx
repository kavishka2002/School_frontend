import { useState, useEffect } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import toast from "react-hot-toast";

// DOB → Age calculation
function calculateAge(dob) {
  const birthDate = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [searchId, setSearchId] = useState("");
  const [searchResult, setSearchResult] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        import.meta.env.VITE_BACKEND_URL + "/api/students",
        { headers: { Authorization: "Bearer " + token } }
      );
      setStudents(res.data);
    } catch (error) {
      console.error("Error fetching students", error);
      toast.error("Failed to load students");
    }
  }

  function handleSearch() {
    const student = students.find((s) => s.studentId.toString() === searchId);
    if (student) {
      setSearchResult(student);
    } else {
      setSearchResult(null);
      toast.error("Student not found");
    }
  }

  // Stats
  const totalStudents = students.length;
  const activeStudents = students.filter((s) => s.isActive).length;

  // Group by Class + Gender
  const classCounts = students.reduce((acc, s) => {
    const gradeLabel = `${s.gradeLevel}-${s.gradeNumber}${s.gradeType}`;
    if (!acc[gradeLabel]) {
      acc[gradeLabel] = { grade: gradeLabel, Male: 0, Female: 0 };
    }
    if (s.gender === "Male") {
      acc[gradeLabel].Male++;
    } else if (s.gender === "Female") {
      acc[gradeLabel].Female++;
    }
    return acc;
  }, {});

  const chartData = Object.values(classCounts);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-8 font-sans">
      {/* Header */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-blue-900 mb-12 drop-shadow-sm">
        MR Wilpita MV – School Dashboard
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white rounded-3xl shadow-lg p-8 flex flex-col items-center border-t-4 border-blue-500 hover:shadow-2xl transition duration-300">
          <h2 className="text-sm font-medium uppercase tracking-wide text-gray-600 mb-2">
            Total Students
          </h2>
          <p className="text-4xl font-extrabold text-blue-700">{totalStudents}</p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8 flex flex-col items-center border-t-4 border-green-500 hover:shadow-2xl transition duration-300">
          <h2 className="text-sm font-medium uppercase tracking-wide text-gray-600 mb-2">
            Active Students
          </h2>
          <p className="text-4xl font-extrabold text-green-600">{activeStudents}</p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8 flex flex-col items-center border-t-4 border-purple-500 hover:shadow-2xl transition duration-300">
          <h2 className="text-sm font-medium uppercase tracking-wide text-gray-600 mb-2">
            Classes
          </h2>
          <p className="text-4xl font-extrabold text-purple-600">
            {Object.keys(classCounts).length}
          </p>
        </div>
      </div>

      {/* Search Panel */}
      <div className="bg-white rounded-3xl shadow-lg p-8 mb-12 hover:shadow-xl transition duration-300 border border-gray-100">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-6">
          Search Student by ID
        </h2>
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="Enter Student ID"
            className="flex-1 border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
          />
          <button
            onClick={handleSearch}
            className="bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold px-8 py-3 rounded-xl hover:scale-105 transform transition duration-300"
          >
            Search
          </button>
        </div>

        {searchResult && (
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 border-l-4 border-blue-500 shadow">
            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-3">
              {searchResult.name}
            </h3>
            <ul className="space-y-1 text-gray-700">
              <li>
                <span className="font-semibold">Grade:</span>{" "}
                {searchResult.gradeLevel}-{searchResult.gradeNumber}
                {searchResult.gradeType}
              </li>
              <li>
                <span className="font-semibold">Date of Birth:</span>{" "}
                {searchResult.dateOfBirth}
              </li>
              <li>
                <span className="font-semibold">Age:</span>{" "}
                {calculateAge(searchResult.dateOfBirth)}
              </li>
              <li>
                <span className="font-semibold">Gender:</span>{" "}
                {searchResult.gender}
              </li>
              <li>
                <span className="font-semibold">Parent:</span>{" "}
                {searchResult.parent}
              </li>
              <li>
                <span className="font-semibold">Contact:</span>{" "}
                {searchResult.phoneNumber || "-"}
              </li>
              <li
                className={`font-semibold ${
                  searchResult.isActive ? "text-green-600" : "text-red-600"
                }`}
              >
                Status: {searchResult.isActive ? "Active" : "Inactive"}
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* Chart Panel */}
      <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-xl transition duration-300 border border-gray-100">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-6">
          Students per Class (Male vs Female)
        </h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={chartData}
            margin={{ top: 5, right: 30, left: 0, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="grade"
              angle={-20}
              textAnchor="end"
              height={60}
              stroke="#374151"
            />
            <YAxis stroke="#374151" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
              }}
            />
            <Legend />
            <Bar dataKey="Male" fill="#3b82f6" barSize={35} radius={[8, 8, 0, 0]} />
            <Bar dataKey="Female" fill="#ec4899" barSize={35} radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
