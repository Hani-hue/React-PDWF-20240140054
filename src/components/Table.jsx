const data = [
  { id: 1, name: "Alice Johnson", email: "alice@email.com", status: "Active", role: "Admin" },
  { id: 2, name: "Bob Smith", email: "bob@email.com", status: "Inactive", role: "User" },
  { id: 3, name: "Carol White", email: "carol@email.com", status: "Active", role: "Editor" },
  { id: 4, name: "David Brown", email: "david@email.com", status: "Active", role: "User" },
  { id: 5, name: "Eva Green", email: "eva@email.com", status: "Inactive", role: "User" },
]

function Table() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">User List</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="pb-3 text-gray-500 font-medium">No</th>
              <th className="pb-3 text-gray-500 font-medium">Name</th>
              <th className="pb-3 text-gray-500 font-medium">Email</th>
              <th className="pb-3 text-gray-500 font-medium">Role</th>
              <th className="pb-3 text-gray-500 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((user) => (
              <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 text-gray-600">{user.id}</td>
                <td className="py-3 font-medium text-gray-800">{user.name}</td>
                <td className="py-3 text-gray-600">{user.email}</td>
                <td className="py-3 text-gray-600">{user.role}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    user.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}>
                    {user.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Table