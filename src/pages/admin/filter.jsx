import { useState, useEffect } from "react";
import axios from "axios";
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

export default function Filter() {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [filters, setFilters] = useState({
    gradeLevel: "",
    gradeNumber: "",
    gradeType: "",
    gender: "",
    isActive: "",
  });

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
      setFilteredStudents(res.data);
    } catch (error) {
      console.error("Error fetching students", error);
      toast.error("Failed to load students");
    }
  }

  // Apply filters
  function applyFilters() {
    let data = [...students];

    if (filters.gradeLevel) {
      data = data.filter((s) => s.gradeLevel === filters.gradeLevel);
    }
    if (filters.gradeNumber) {
      data = data.filter((s) => s.gradeNumber.toString() === filters.gradeNumber);
    }
    if (filters.gradeType) {
      data = data.filter((s) => s.gradeType === filters.gradeType);
    }
    if (filters.gender) {
      data = data.filter((s) => s.gender === filters.gender);
    }
    if (filters.isActive) {
      data = data.filter(
        (s) =>
          (filters.isActive === "true" && s.isActive) ||
          (filters.isActive === "false" && !s.isActive)
      );
    }

    setFilteredStudents(data);
  }

  // Stats
  const total = filteredStudents.length;
  const males = filteredStudents.filter((s) => s.gender === "Male").length;
  const females = filteredStudents.filter((s) => s.gender === "Female").length;
  const avgAge =
    total > 0
      ? (
          filteredStudents.reduce((sum, s) => sum + calculateAge(s.dateOfBirth), 0) /
          total
        ).toFixed(1)
      : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-8 font-sans">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-green-900 mb-12 drop-shadow-sm">
        Student Filter & Statistics
      </h1>

      {/* Filter Panel */}
      <div className="bg-white rounded-3xl shadow-lg p-8 mb-12 border border-gray-200">
        <h2 className="text-2xl font-bold text-green-800 mb-6">Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <select
            className="border border-gray-300 rounded-xl px-4 py-3"
            value={filters.gradeLevel}
            onChange={(e) => setFilters({ ...filters, gradeLevel: e.target.value })}
          >
            <option value="">All Levels</option>
            <option value="Primary">Primary</option>
            <option value="Secondary">Secondary</option>
          </select>

          <input
            type="number"
            placeholder="Grade No"
            className="border border-gray-300 rounded-xl px-4 py-3"
            value={filters.gradeNumber}
            onChange={(e) => setFilters({ ...filters, gradeNumber: e.target.value })}
          />

          <select
            className="border border-gray-300 rounded-xl px-4 py-3"
            value={filters.gradeType}
            onChange={(e) => setFilters({ ...filters, gradeType: e.target.value })}
          >
            <option value="">All Types</option>
            <option value="A">A</option>
            <option value="B">B</option>
          </select>

          <select
            className="border border-gray-300 rounded-xl px-4 py-3"
            value={filters.gender}
            onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
          >
            <option value="">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <select
            className="border border-gray-300 rounded-xl px-4 py-3"
            value={filters.isActive}
            onChange={(e) => setFilters({ ...filters, isActive: e.target.value })}
          >
            <option value="">All Status</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
        </div>

        <div className="mt-6">
          <button
            onClick={applyFilters}
            className="bg-gradient-to-r from-green-600 to-green-800 text-white font-semibold px-8 py-3 rounded-xl hover:scale-105 transform transition duration-300"
          >
            Apply Filters
          </button>
        </div>
      </div>

      {/* Statistics Panel */}
      <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-200 mb-12">
        <h2 className="text-2xl font-bold text-green-800 mb-6">
          Statistics for Filtered Students
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div className="bg-green-50 rounded-2xl shadow p-6">
            <h3 className="text-gray-600 font-medium mb-2">Total</h3>
            <p className="text-3xl font-extrabold text-green-700">{total}</p>
          </div>
          <div className="bg-blue-50 rounded-2xl shadow p-6">
            <h3 className="text-gray-600 font-medium mb-2">Male</h3>
            <p className="text-3xl font-extrabold text-blue-600">{males}</p>
          </div>
          <div className="bg-pink-50 rounded-2xl shadow p-6">
            <h3 className="text-gray-600 font-medium mb-2">Female</h3>
            <p className="text-3xl font-extrabold text-pink-600">{females}</p>
          </div>
          <div className="bg-yellow-50 rounded-2xl shadow p-6">
            <h3 className="text-gray-600 font-medium mb-2">Average Age</h3>
            <p className="text-3xl font-extrabold text-yellow-600">{avgAge}</p>
          </div>
        </div>
      </div>

      {/* Filtered Students Table */}
      <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-200">
        <h2 className="text-2xl font-bold text-green-800 mb-6">Filtered Students</h2>
        {filteredStudents.length === 0 ? (
          <p className="text-gray-600">No students found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 rounded-xl overflow-hidden">
              <thead className="bg-green-600 text-white">
                <tr>
                  <th className="px-4 py-2 text-left">ID</th>
                  <th className="px-4 py-2 text-left">Name</th>
                  <th className="px-4 py-2 text-left">Grade</th>
                  <th className="px-4 py-2 text-left">Gender</th>
                  <th className="px-4 py-2 text-left">DOB</th>
                  <th className="px-4 py-2 text-left">Age</th>
                  <th className="px-4 py-2 text-left">Parent</th>
                  <th className="px-4 py-2 text-left">Phone</th>
                  <th className="px-4 py-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((s) => (
                  <tr key={s.studentId} className="border-t">
                    <td className="px-4 py-2">{s.studentId}</td>
                    <td className="px-4 py-2">{s.name}</td>
                    <td className="px-4 py-2">
                      {s.gradeLevel}-{s.gradeNumber}
                      {s.gradeType}
                    </td>
                    <td className="px-4 py-2">{s.gender}</td>
                    <td className="px-4 py-2">
                      {new Date(s.dateOfBirth).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-2">{calculateAge(s.dateOfBirth)}</td>
                    <td className="px-4 py-2">{s.parent}</td>
                    <td className="px-4 py-2">{s.phoneNumber || "-"}</td>
                    <td
                      className={`px-4 py-2 font-semibold ${
                        s.isActive ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {s.isActive ? "Active" : "Inactive"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
