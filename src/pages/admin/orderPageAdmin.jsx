import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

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

export default function OrderPageAdmin() {
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/students`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStudents(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch students");
    } finally {
      setLoading(false);
    }
  }

  const filteredStudents = students.filter(
    (s) =>
      s.studentId.toString().includes(searchQuery) ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.parent.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const studentsByGrade = filteredStudents.reduce((acc, student) => {
    const gradeLabel = `${student.gradeLevel}-${student.gradeNumber}${student.gradeType}`;
    acc[gradeLabel] = acc[gradeLabel] || [];
    acc[gradeLabel].push(student);
    return acc;
  }, {});

  const totalStudents = students.length;
  const activeStudents = students.filter((s) => s.isActive).length;

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("MR Wilpita MV - Student List", 14, 20);

    Object.keys(studentsByGrade).forEach((grade, index) => {
      if (index !== 0) doc.addPage();
      let startY = 30;
      doc.setFontSize(14);
      doc.text(`Class ${grade} (${studentsByGrade[grade].length})`, 14, startY);
      startY += 6;

      const tableRows = studentsByGrade[grade].map((s) => [
        s.studentId,
        s.name,
        calculateAge(s.dateOfBirth),
        s.parent,
        s.phoneNumber || "-",
        s.isActive ? "Active" : "Inactive",
      ]);

      autoTable(doc, {
        head: [["ID", "Name", "Age", "Parent", "Phone", "Status"]],
        body: tableRows,
        startY,
        theme: "grid",
        styles: { fontSize: 10 },
        headStyles: { fillColor: [37, 99, 235], textColor: 255 },
      });
    });

    doc.save("Students_Report.pdf");
  };

  return (
    <div className="min-h-screen p-8 bg-gray-50 font-sans">
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-blue-900 mb-12">
        MR Wilpita MV – Student Dashboard
      </h1>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-2xl shadow-md p-8 flex flex-col items-center border-t-4 border-blue-500 hover:shadow-lg transition">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Total Students
          </h2>
          <p className="text-4xl font-extrabold text-blue-600">{totalStudents}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-md p-8 flex flex-col items-center border-t-4 border-green-500 hover:shadow-lg transition">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Active Students
          </h2>
          <p className="text-4xl font-extrabold text-green-600">{activeStudents}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-md p-8 flex flex-col items-center border-t-4 border-purple-500 hover:shadow-lg transition">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Classes
          </h2>
          <p className="text-4xl font-extrabold text-purple-600">
            {Object.keys(studentsByGrade).length}
          </p>
        </div>
      </div>

      {/* PDF Button */}
      <div className="mb-8 flex justify-center">
        <button
          onClick={generatePDF}
          className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 py-3 rounded-xl shadow-md hover:scale-105 transition-transform"
        >
          Export as PDF
        </button>
      </div>

      {/* Search Input */}
      <div className="mb-10 flex justify-center">
        <input
          type="text"
          placeholder="🔍 Search by ID, Name, or Parent..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full max-w-lg px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Students Table */}
      {loading ? (
        <p className="text-center text-gray-500">Loading students...</p>
      ) : Object.keys(studentsByGrade).length === 0 ? (
        <p className="text-center text-gray-500">No students found</p>
      ) : (
        Object.keys(studentsByGrade).map((grade) => (
          <div key={grade} className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Class {grade}{" "}
              <span className="text-blue-600 font-semibold">
                ({studentsByGrade[grade].length})
              </span>
            </h2>
            <div className="overflow-x-auto rounded-xl shadow-md border border-gray-200">
              <table className="w-full border-collapse">
                <thead className="bg-blue-600 text-white text-sm">
                  <tr>
                    <th className="p-4 text-left">ID</th>
                    <th className="p-4 text-left">Name</th>
                    <th className="p-4 text-left">Age</th>
                    <th className="p-4 text-left">Parent</th>
                    <th className="p-4 text-left">Phone</th>
                    <th className="p-4 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {studentsByGrade[grade].map((s, idx) => (
                    <tr
                      key={s.studentId}
                      className={`${
                        idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                      } hover:bg-blue-50 transition`}
                    >
                      <td className="p-4 font-medium text-gray-800">{s.studentId}</td>
                      <td className="p-4 text-gray-700">{s.name}</td>
                      <td className="p-4 text-gray-700">
                        {calculateAge(s.dateOfBirth)}
                      </td>
                      <td className="p-4 text-gray-700">{s.parent}</td>
                      <td className="p-4 text-gray-700">{s.phoneNumber || "-"}</td>
                      <td
                        className={`p-4 font-semibold ${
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
          </div>
        ))
      )}
    </div>
  );
}
