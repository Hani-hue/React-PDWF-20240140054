function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <h2 className="text-xl font-bold">MyDashboard</h2>
      </div>
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          <li>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-600 text-white">
              🏠 Dashboard
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 text-gray-300">
              👥 Users
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 text-gray-300">
              📦 Products
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 text-gray-300">
              📊 Reports
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 text-gray-300">
              ⚙️ Settings
            </a>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Sidebar