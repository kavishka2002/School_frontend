import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function AddStudentPage() {
  const [studentId, setStudentId] = useState("");
  const [name, setName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState(""); 
  const [gender, setGender] = useState("Male"); // <-- NEW FIELD
  const [gradeLevel, setGradeLevel] = useState("Primary"); 
  const [gradeNumber, setGradeNumber] = useState("1"); 
  const [gradeType, setGradeType] = useState("A"); 
  const [parent, setParent] = useState("");
  const [address, setAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isActive, setIsActive] = useState(true);

  const navigate = useNavigate();

  async function handleSubmit() {
    const studentData = {
      studentId,
      name,
      dateOfBirth,
      gender, // <-- ADD GENDER TO DATA
      gradeLevel,
      gradeNumber,
      gradeType,
      parent,
      address,
      phoneNumber,
      isActive,
    };

    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      await axios.post(
        import.meta.env.VITE_BACKEND_URL + "/api/students",
        studentData,
        { headers: { Authorization: "Bearer " + token } }
      );
      toast.success("Student added successfully");
      navigate("/admin/students");
    } catch (error) {
      console.error("Error adding student:", error);
      toast.error("Failed to add student");
    }
  }

  // 👉 Grade Number list depending on Level
  const gradeOptions =
    gradeLevel === "Primary"
      ? Array.from({ length: 5 }, (_, i) => i + 1) // 1–5
      : Array.from({ length: 8 }, (_, i) => i + 6); // 6–13

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-100 to-blue-200 p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-10 flex flex-col gap-6">
        <h1 className="text-3xl font-extrabold text-center text-blue-700">
          Add New Student
        </h1>

        {/* Student ID */}
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">Student ID</label>
          <input
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="Enter student ID"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Name */}
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter student name"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Date of Birth */}
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">Date of Birth</label>
          <input
            type="date"
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Gender */}
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">Gender</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        {/* Grade Selection */}
        <div className="flex gap-4">
          {/* Primary / Secondary */}
          <div className="flex-1 flex flex-col gap-1">
            <label className="font-medium text-gray-700">Level</label>
            <select
              value={gradeLevel}
              onChange={(e) => setGradeLevel(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="Primary">Primary</option>
              <option value="Secondary">Secondary</option>
            </select>
          </div>

          {/* Grade Number (dynamic) */}
          <div className="flex-1 flex flex-col gap-1">
            <label className="font-medium text-gray-700">Grade Number</label>
            <select
              value={gradeNumber}
              onChange={(e) => setGradeNumber(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              {gradeOptions.map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>

          {/* Grade A/B */}
          <div className="flex-1 flex flex-col gap-1">
            <label className="font-medium text-gray-700">Grade Type</label>
            <select
              value={gradeType}
              onChange={(e) => setGradeType(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="A">A</option>
              <option value="B">B</option>
            </select>
          </div>
        </div>

        {/* Parent */}
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">Parent Name</label>
          <input
            type="text"
            value={parent}
            onChange={(e) => setParent(e.target.value)}
            placeholder="Parent's full name"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Address */}
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">Address</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Student address"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Phone Number */}
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">Phone Number</label>
          <input
            type="text"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="Ex: 0771234567"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Status */}
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">Status</label>
          <select
            value={isActive}
            onChange={(e) => setIsActive(e.target.value === "true")}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-blue-700 transition"
        >
          Register Student
        </button>
      </div>
    </div>
  );
}
