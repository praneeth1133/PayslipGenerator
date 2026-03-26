import { useState } from 'react'
import { useEmployees } from '../hooks/useEmployees'
import EmployeeList from '../components/employees/EmployeeList'
import EmployeeForm from '../components/employees/EmployeeForm'

export default function Employees() {
  const { employees, addEmployee, updateEmployee, deleteEmployee } = useEmployees()
  const [showForm, setShowForm] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const handleSave = (data) => {
    if (editingEmployee) {
      updateEmployee(editingEmployee.id, data)
    } else {
      addEmployee(data)
    }
    setShowForm(false)
    setEditingEmployee(null)
  }

  const handleEdit = (emp) => {
    setEditingEmployee(emp)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    setDeleteConfirm(id)
  }

  const confirmDelete = () => {
    deleteEmployee(deleteConfirm)
    setDeleteConfirm(null)
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Employees</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage your employee records
        </p>
      </div>

      <EmployeeList
        employees={employees}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAdd={() => {
          setEditingEmployee(null)
          setShowForm(true)
        }}
      />

      {showForm && (
        <EmployeeForm
          employee={editingEmployee}
          onSave={handleSave}
          onClose={() => {
            setShowForm(false)
            setEditingEmployee(null)
          }}
        />
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Delete Employee
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete this employee? This action cannot
              be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
