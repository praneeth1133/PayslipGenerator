import { useState, useEffect } from 'react'
import { X } from 'lucide-react'

const emptyForm = {
  empCode: '',
  empName: '',
  department: '',
  costCenter: '',
  pfNo: '-',
  location: '',
  designation: '',
  esiNo: '-',
  bank: '',
  bankAccNo: '',
  epsNo: '-',
}

const fields = [
  { key: 'empCode', label: 'Employee Code', required: true },
  { key: 'empName', label: 'Employee Name', required: true },
  { key: 'department', label: 'Department', required: true },
  { key: 'designation', label: 'Designation', required: true },
  { key: 'costCenter', label: 'Cost Center' },
  { key: 'location', label: 'Location', required: true },
  { key: 'bank', label: 'Bank Name' },
  { key: 'bankAccNo', label: 'Bank A/c No.' },
  { key: 'pfNo', label: 'PF No.' },
  { key: 'esiNo', label: 'ESI No.' },
  { key: 'epsNo', label: 'EPS No.' },
]

export default function EmployeeForm({ employee, onSave, onClose }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (employee) {
      setForm({ ...emptyForm, ...employee })
    }
  }, [employee])

  const validate = () => {
    const errs = {}
    fields.forEach(({ key, required, label }) => {
      if (required && !form[key]?.trim()) {
        errs[key] = `${label} is required`
      }
    })
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      onSave(form)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">
            {employee ? 'Edit Employee' : 'Add Employee'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fields.map(({ key, label, required }) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {label}
                  {required && <span className="text-red-500 ml-1">*</span>}
                </label>
                <input
                  type="text"
                  value={form[key]}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, [key]: e.target.value }))
                  }
                  className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                    errors[key] ? 'border-red-400' : 'border-gray-300'
                  }`}
                />
                {errors[key] && (
                  <p className="text-red-500 text-xs mt-1">{errors[key]}</p>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-primary-700 rounded-lg hover:bg-primary-800 transition-colors"
            >
              {employee ? 'Update' : 'Add Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
