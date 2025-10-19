import axios from "axios";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const grades = Array.from({ length: 13 }, (_, i) => i + 1);
  const gradeTypes = ["A", "B"];

  async function handlePromote(grade, type) {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login first");
      return;
    }

    try {
      const res = await axios.put(
        import.meta.env.VITE_BACKEND_URL +
          `/api/students/promote-class/${grade}/${type}`,
        {},
        { headers: { Authorization: "Bearer " + token } }
      );
      toast.success(res.data.message);
    } catch (err) {
      console.error(err);
      toast.error("Promotion failed");
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
        Grade Promotion Settings
      </h1>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Promote Students (Grade-wise)
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {grades.map((grade) =>
            gradeTypes.map((type) => (
              <button
                key={`${grade}-${type}`}
                onClick={() => handlePromote(grade, type)}
                className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700"
              >
                Promote Grade {grade} {type}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
