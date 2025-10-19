import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useLocation } from "react-router-dom";

export default function UpdateStudentPage() {
  const location = useLocation();
  const student = location.state;

  const [studentId, setStudentId] = useState(student.studentId);
  const [name, setName] = useState(student.name);
  const [dateOfBirth, setDateOfBirth] = useState(student.dateOfBirth || "");
  const [gradeLevel, setGradeLevel] = useState(student.gradeLevel || "Primary");
  const [gradeNumber, setGradeNumber] = useState(student.gradeNumber || "1");
  const [gradeType, setGradeType] = useState(student.gradeType || "A");
  const [gender, setGender] = useState(student.gender || "Male"); // 👈 NEW
  const [parent, setParent] = useState(student.parent || "");
  const [address, setAddress] = useState(student.address || "");
  const [phoneNumber, setPhoneNumber] = useState(student.phoneNumber || "");
  const [isActive, setIsActive] = useState(student.isActive);

  const navigate = useNavigate();

  const handleSubmit = async () => {
    const studentData = {
      studentId,
      name,
      dateOfBirth,
      gradeLevel,
      gradeNumber,
      gradeType,
      gender, // 👈 NEW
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
      await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/students/${studentId}`,
        studentData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Student updated successfully");
      navigate("/admin/students");
    } catch (error) {
      console.error("Error updating student:", error);
      toast.error("Failed to update student");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-100 to-blue-200 p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-10 flex flex-col gap-6">
        <h1 className="text-3xl font-extrabold text-center text-blue-700">
          Update Student
        </h1>

        {/* Student ID */}
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">Student ID</label>
          <input
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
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

        {/* Grade */}
        <div className="flex gap-4">
          {/* Level */}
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

          {/* Number */}
          <div className="flex-1 flex flex-col gap-1">
            <label className="font-medium text-gray-700">Grade Number</label>
            <select
              value={gradeNumber}
              onChange={(e) => setGradeNumber(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              {Array.from({ length: 13 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </div>

          {/* Type */}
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

        {/* Buttons */}
        <div className="flex justify-center gap-6 mt-6">
          <button
            onClick={() => navigate("/admin/students")}
            className="w-[200px] h-[50px] bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="w-[200px] h-[50px] bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 shadow-md transition"
          >
            Update Student
          </button>
        </div>
      </div>
    </div>
  );
}
