import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import StatCard from './components/StatCard'
import Table from './components/Table'

function App() {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <StatCard title="Total Users" value="1,234" color="bg-blue-500" />
            <StatCard title="Revenue" value="$5,678" color="bg-green-500" />
            <StatCard title="Orders" value="890" color="bg-yellow-500" />
            <StatCard title="Products" value="456" color="bg-red-500" />
          </div>
          <Table />
        </main>
      </div>
    </div>
  )
}

export default App