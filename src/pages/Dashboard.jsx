import { useNavigate } from 'react-router-dom'
import { UserPlus, FileText } from 'lucide-react'
import { useEmployees } from '../hooks/useEmployees'
import { getValue } from '../utils/storage'
import DashboardStats from '../components/dashboard/DashboardStats'

export default function Dashboard() {
  const navigate = useNavigate()
  const { employees } = useEmployees()

  const departments = new Set(employees.map((e) => e.department)).size
  const locations = new Set(employees.map((e) => e.location)).size
  const payslipCount = getValue('payslip_count', 0)

  const stats = {
    employees: employees.length,
    payslips: payslipCount,
    departments,
    locations,
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Overview of your payslip management
        </p>
      </div>

      <DashboardStats stats={stats} />

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => navigate('/employees')}
          className="flex items-center gap-4 p-6 bg-white rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all text-left"
        >
          <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center text-primary-700">
            <UserPlus size={24} />
          </div>
          <div>
            <p className="font-semibold text-gray-900">Manage Employees</p>
            <p className="text-sm text-gray-500">Add, edit, or remove employees</p>
          </div>
        </button>

        <button
          onClick={() => navigate('/payslip')}
          className="flex items-center gap-4 p-6 bg-white rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all text-left"
        >
          <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center text-green-700">
            <FileText size={24} />
          </div>
          <div>
            <p className="font-semibold text-gray-900">Generate Payslip</p>
            <p className="text-sm text-gray-500">Create and download payslips as PDF</p>
          </div>
        </button>
      </div>

      {/* Recent Employees */}
      {employees.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Employees
          </h2>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Code
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Name
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">
                    Department
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">
                    Designation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {employees.slice(-5).reverse().map((emp) => (
                  <tr key={emp.id} className="hover:bg-gray-50">
                    <td className="px-6 py-3 text-sm font-medium text-primary-700">
                      {emp.empCode}
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-900">
                      {emp.empName}
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-600 hidden md:table-cell">
                      {emp.department}
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-600 hidden md:table-cell">
                      {emp.designation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
