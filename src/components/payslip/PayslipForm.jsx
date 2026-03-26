import { useState, useMemo } from 'react'
import { formatCurrency } from '../../utils/formatCurrency'

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const earningFields = [
  { key: 'basic', label: 'Basic' },
  { key: 'hra', label: 'HRA' },
  { key: 'specialAllowance', label: 'Special Allowance' },
  { key: 'cca', label: 'City Compensatory Allowance' },
]

const deductionFields = [
  { key: 'tds', label: 'TDS' },
  { key: 'professionalTax', label: 'Professional Tax' },
  { key: 'pfER', label: 'Provident Fund - ER' },
  { key: 'pfEE', label: 'Provident Fund - EE' },
]

export default function PayslipForm({ employees, onPreview, onDownload }) {
  const [selectedEmpId, setSelectedEmpId] = useState('')
  const [month, setMonth] = useState(months[new Date().getMonth()])
  const [year, setYear] = useState(new Date().getFullYear().toString())
  const [earnings, setEarnings] = useState({
    basic: '',
    hra: '',
    specialAllowance: '',
    cca: '',
  })
  const [deductions, setDeductions] = useState({
    tds: '',
    professionalTax: '',
    pfER: '',
    pfEE: '',
  })

  const selectedEmployee = employees.find((e) => e.id === selectedEmpId) || null

  const totalEarnings = useMemo(
    () => Object.values(earnings).reduce((sum, v) => sum + (Number(v) || 0), 0),
    [earnings]
  )

  const totalDeductions = useMemo(
    () => Object.values(deductions).reduce((sum, v) => sum + (Number(v) || 0), 0),
    [deductions]
  )

  const netPay = totalEarnings - totalDeductions

  const getPayslipData = () => ({
    employee: selectedEmployee,
    month,
    year,
    earnings,
    deductions,
    totalEarnings,
    totalDeductions,
    netPay,
  })

  const isValid = selectedEmployee && totalEarnings > 0

  return (
    <div className="space-y-6">
      {/* Employee & Period Selection */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">
          Employee & Pay Period
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Employee <span className="text-red-500">*</span>
            </label>
            <select
              value={selectedEmpId}
              onChange={(e) => setSelectedEmpId(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
            >
              <option value="">-- Select Employee --</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.empCode} - {emp.empName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Month
            </label>
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
            >
              {months.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Year
            </label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        {selectedEmployee && (
          <div className="mt-4 p-4 bg-primary-50 rounded-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div>
                <span className="text-gray-500">Code:</span>{' '}
                <span className="font-medium">{selectedEmployee.empCode}</span>
              </div>
              <div>
                <span className="text-gray-500">Dept:</span>{' '}
                <span className="font-medium">{selectedEmployee.department}</span>
              </div>
              <div>
                <span className="text-gray-500">Designation:</span>{' '}
                <span className="font-medium">{selectedEmployee.designation}</span>
              </div>
              <div>
                <span className="text-gray-500">Location:</span>{' '}
                <span className="font-medium">{selectedEmployee.location}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Earnings & Deductions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-green-700 mb-4">
            Earnings
          </h3>
          <div className="space-y-3">
            {earningFields.map(({ key, label }) => (
              <div key={key}>
                <label className="block text-sm text-gray-600 mb-1">
                  {label}
                </label>
                <input
                  type="number"
                  value={earnings[key]}
                  onChange={(e) =>
                    setEarnings((prev) => ({ ...prev, [key]: e.target.value }))
                  }
                  placeholder="0.00"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
            <span className="text-sm font-semibold text-gray-700">
              Total Earnings
            </span>
            <span className="text-lg font-bold text-green-700">
              {formatCurrency(totalEarnings)}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-red-700 mb-4">
            Deductions
          </h3>
          <div className="space-y-3">
            {deductionFields.map(({ key, label }) => (
              <div key={key}>
                <label className="block text-sm text-gray-600 mb-1">
                  {label}
                </label>
                <input
                  type="number"
                  value={deductions[key]}
                  onChange={(e) =>
                    setDeductions((prev) => ({ ...prev, [key]: e.target.value }))
                  }
                  placeholder="0.00"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
            <span className="text-sm font-semibold text-gray-700">
              Total Deductions
            </span>
            <span className="text-lg font-bold text-red-700">
              {formatCurrency(totalDeductions)}
            </span>
          </div>
        </div>
      </div>

      {/* Net Pay & Actions */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-500">Net Pay</p>
            <p className="text-3xl font-bold text-gray-900">
              Rs. {formatCurrency(netPay)}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => onPreview(getPayslipData())}
              disabled={!isValid}
              className="px-6 py-2.5 text-sm font-medium text-primary-700 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Preview
            </button>
            <button
              onClick={() => onDownload(getPayslipData())}
              disabled={!isValid}
              className="px-6 py-2.5 text-sm font-medium text-white bg-primary-700 rounded-lg hover:bg-primary-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
