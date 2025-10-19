import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { BiEdit, BiPlus, BiTrash } from "react-icons/bi";
import { Link, useNavigate } from "react-router-dom";
import Loader from "../../components/loader";

export default function StudentsAdminPage() {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoading) {
      axios
        .get(import.meta.env.VITE_BACKEND_URL + "/api/students")
        .then((res) => {
          setStudents(res.data);
          setIsLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching students:", err);
          toast.error("Failed to fetch students");
        });
    }
  }, [isLoading]);

  const handleDelete = (studentId) => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    axios
      .delete(import.meta.env.VITE_BACKEND_URL + "/api/students/" + studentId, {
        headers: { Authorization: "Bearer " + token },
      })
      .then(() => {
        toast.success("Student deleted successfully");
        setIsLoading(!isLoading);
      })
      .catch((err) => {
        console.error("Error deleting student:", err);
        toast.error("Failed to delete student");
      });
  };

  const calculateAge = (dob) => {
    if (!dob) return "-";
    const birth = new Date(dob);
    const diff = new Date() - birth;
    return Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
  };

  return (
    <div className="min-h-screen w-full flex bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 font-sans relative">
      {isLoading ? (
        <Loader />
      ) : (
        <div className="flex-1 p-6">
          {/* Header + Add Student */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 drop-shadow-lg">
              Students
            </h1>
            <Link
              to="/admin/newProduct"
              className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white px-5 py-2 rounded-xl shadow-lg hover:from-blue-600 hover:to-blue-800 transform hover:scale-105 transition"
            >
              <BiPlus className="text-xl" /> Add Student
            </Link>
          </div>

          {/* Students Table */}
          <div className="overflow-x-auto bg-white shadow-2xl rounded-3xl border border-gray-200">
            <table className="w-full text-left border-collapse rounded-3xl overflow-hidden">
              <thead className="bg-gradient-to-r from-blue-500 to-blue-700 text-white">
                <tr>
                  <th className="p-4 text-left">ID</th>
                  <th className="p-4 text-left">Name</th>
                  <th className="p-4 text-left">Parent</th>
                  <th className="p-4 text-left">Class</th>
                  <th className="p-4 text-left">Age</th>
                  <th className="p-4 text-left">Contact</th>
                  <th className="p-4 text-left">Status</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {students.map((student, index) => (
                  <tr
                    key={student.studentId}
                    className={`cursor-pointer transition-all duration-200 ${
                      index % 2 === 0 ? "bg-blue-50 hover:bg-blue-100" : "hover:bg-blue-100"
                    }`}
                    onClick={() => setSelectedStudent(student)}
                  >
                    <td className="p-4 font-medium">{student.studentId}</td>
                    <td className="p-4">{student.name}</td>
                    <td className="p-4">{student.parent}</td>
                    <td className="p-4">
                      {student.gradeLevel} {student.gradeNumber} {student.gradeType}
                    </td>
                    <td className="p-4">{calculateAge(student.dateOfBirth)}</td>
                    <td className="p-4">{student.phoneNumber || "-"}</td>
                    <td
                      className={`p-4 font-semibold ${
                        student.isActive ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {student.isActive ? "Active" : "Inactive"}
                    </td>
                    <td
                      className="p-4 flex justify-center items-center gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <BiTrash
                        className="bg-red-500 p-2 text-2xl rounded-full text-white cursor-pointer shadow-lg hover:scale-110 transition-transform"
                        onClick={() => handleDelete(student.studentId)}
                      />
                      <BiEdit
                        onClick={() =>
                          navigate("/admin/updateProduct", { state: student })
                        }
                        className="bg-gradient-to-r from-blue-500 to-blue-700 p-2 text-2xl rounded-full text-white shadow-lg cursor-pointer hover:scale-110 transition-transform"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Side Panel for Selected Student */}
      {selectedStudent && (
        <div className="absolute top-0 right-0 w-[400px] h-full bg-gradient-to-b from-white to-blue-50 shadow-2xl border-l p-6 overflow-y-auto z-30 transition-transform duration-300 rounded-l-3xl">
          <button
            className="absolute top-4 right-4 text-xl font-bold text-gray-600 hover:text-black"
            onClick={() => setSelectedStudent(null)}
          >
            ✕
          </button>
          <div className="mt-8 flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-gray-800">{selectedStudent.name}</h2>
            <div className="space-y-2 text-gray-700">
              <p>
                <span className="font-semibold">Student ID:</span> {selectedStudent.studentId}
              </p>
              <p>
                <span className="font-semibold">Parent:</span> {selectedStudent.parent}
              </p>
              <p>
                <span className="font-semibold">Class:</span> {selectedStudent.gradeLevel} {selectedStudent.gradeNumber} {selectedStudent.gradeType}
              </p>
              <p>
                <span className="font-semibold">Age:</span> {calculateAge(selectedStudent.dateOfBirth)}
              </p>
              <p>
                <span className="font-semibold">Date of Birth:</span> {selectedStudent.dateOfBirth ? new Date(selectedStudent.dateOfBirth).toLocaleDateString() : "-"}
              </p>
              <p>
                <span className="font-semibold">Contact:</span> {selectedStudent.phoneNumber || "-"}
              </p>
              <p>
                <span className="font-semibold">Address:</span> {selectedStudent.address || "-"}
              </p>
              <p>
                <span className="font-semibold">Status:</span> {selectedStudent.isActive ? "Active" : "Inactive"}
              </p>
              <p>
                <span className="font-semibold">Enrollment:</span> {new Date(selectedStudent.enrollmentDate).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
