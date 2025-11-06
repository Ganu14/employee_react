import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function EmployeeDashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  // Fetch all employees
  useEffect(() => {
    axios
      .get("https://employee-crud-c212.onrender.com/getAll")
      .then((response) => setEmployees(response.data))
      .catch((err) => {
        console.error("Error fetching employees:", err);
        setError(err.message || "Failed to load employees");
      })
      .finally(() => setLoading(false));
  }, []);

  // Delete employee by ID
  // Delete employee by ID
const deleteEmployee = (id) => {
  if (!window.confirm("Are you sure you want to delete this employee?")) return;

  axios
    .delete(`https://employee-crud-c212.onrender.com/delete?id=${id}`)
    .then((response) => {
      console.log("Delete response:", response.data);

      // ✅ Django returns { success: true }
      if (response.data.success === true) {
        alert("Employee deleted successfully");
        const remainingEmp = employees.filter((emp) => emp.id !== id);
        setEmployees(remainingEmp);
      } else {
        alert("Failed to delete employee");
      }
    })
    .catch((error) => {
      console.error("Delete error:", error);
      alert(error.message || "Something went wrong");
    });
};


  // Navigate to profile page
  const showEmployee = (id) => {
    navigate(`/employee-profile/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
      <div className="w-full max-w-5xl bg-white shadow-xl rounded-2xl p-6">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Employee Dashboard
        </h1>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 divide-y divide-gray-200">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">#</th>
                <th className="py-3 px-4 text-left">ID</th>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">Password</th>
                <th className="py-3 px-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-6 text-gray-500 italic"
                  >
                    Loading employees...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-6 text-red-500 italic"
                  >
                    {error}
                  </td>
                </tr>
              ) : employees.length > 0 ? (
                employees.map((emp, index) => (
                  <tr
                    key={emp.id}
                    className="hover:bg-blue-50 transition-colors duration-200"
                  >
                    <td className="py-3 px-4">{index + 1}</td>
                    <td className="py-3 px-4">{emp.id}</td>
                    <td className="py-3 px-4 font-medium text-gray-800">
                      {emp.name}
                    </td>
                    <td className="py-3 px-4">{emp.email}</td>
                    <td className="py-3 px-4 text-gray-600">••••••••</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => deleteEmployee(emp.id)}
                        className="bg-red-500 text-white px-3 py-1 mr-3 rounded-lg hover:bg-red-400 transition"
                      >
                        Delete
                      </button>

                      <button
                        onClick={() => showEmployee(emp.id)}
                        className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-400 transition"
                      >
                        Show
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-6 text-gray-500 italic"
                  >
                    No employees found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDashboard;
