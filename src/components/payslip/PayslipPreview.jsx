import { X, Download } from 'lucide-react'
import { formatCurrency } from '../../utils/formatCurrency'
import { amountToWords } from '../../utils/numberToWords'
import { companyConfig } from '../../data/companyConfig'

export default function PayslipPreview({ data, onClose, onDownload }) {
  const { employee, month, year, earnings, deductions, totalEarnings, totalDeductions, netPay } = data
  const today = new Date()
  const dateStr = `${String(today.getDate()).padStart(2, '0')}-${String(today.getMonth() + 1).padStart(2, '0')}-${today.getFullYear()}`

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">
            Payslip Preview
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onDownload(data)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary-700 rounded-lg hover:bg-primary-800"
            >
              <Download size={16} />
              Download PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Payslip Content */}
        <div className="p-8" style={{ fontFamily: 'Arial, sans-serif' }}>
          {/* Company Header */}
          <div className="text-center mb-6">
            <h1 className="text-base font-bold">{companyConfig.name}</h1>
            {companyConfig.address.split('\n').map((line, i) => (
              <p key={i} className="text-xs text-gray-700">
                {line}
              </p>
            ))}
          </div>

          {/* Title */}
          <h2 className="text-center text-sm font-bold mb-4">
            Pay Slip for the Month of {month} {year}
          </h2>

          {/* Employee Info Table */}
          <table className="w-full border-collapse border border-black text-xs mb-4">
            <tbody>
              <tr>
                <td className="border border-black p-2 font-bold w-[15%]">Emp Code</td>
                <td className="border border-black p-2 w-[20%]">{employee.empCode}</td>
                <td className="border border-black p-2 font-bold w-[15%]">Emp Name</td>
                <td className="border border-black p-2 font-bold w-[28%]">{employee.empName}</td>
                <td className="border border-black p-2 w-[10%]"></td>
                <td className="border border-black p-2 w-[12%]"></td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-bold">Department</td>
                <td className="border border-black p-2">{employee.department}</td>
                <td className="border border-black p-2 font-bold">Cost Center</td>
                <td className="border border-black p-2">{employee.costCenter || '-'}</td>
                <td className="border border-black p-2 font-bold">PF No.</td>
                <td className="border border-black p-2">{employee.pfNo || '-'}</td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-bold">Location</td>
                <td className="border border-black p-2">{employee.location}</td>
                <td className="border border-black p-2 font-bold">Designation</td>
                <td className="border border-black p-2">{employee.designation}</td>
                <td className="border border-black p-2 font-bold">ESI No.</td>
                <td className="border border-black p-2">{employee.esiNo || '-'}</td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-bold">Bank</td>
                <td className="border border-black p-2">{employee.bank || '-'}</td>
                <td className="border border-black p-2 font-bold">Bank A/c No.</td>
                <td className="border border-black p-2">{employee.bankAccNo || '-'}</td>
                <td className="border border-black p-2 font-bold">EPS No.</td>
                <td className="border border-black p-2">{employee.epsNo || '-'}</td>
              </tr>
            </tbody>
          </table>

          {/* Earnings & Deductions Table */}
          <table className="w-full border-collapse border border-black text-xs mb-0">
            <thead>
              <tr>
                <th className="border border-black p-2 text-left w-[30%]">Earnings</th>
                <th className="border border-black p-2 text-right w-[20%]">Amount</th>
                <th className="border border-black p-2 text-left w-[30%]">Deductions</th>
                <th className="border border-black p-2 text-right w-[20%]">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-black p-2">Basic</td>
                <td className="border border-black p-2 text-right">{formatCurrency(earnings.basic)}</td>
                <td className="border border-black p-2">TDS</td>
                <td className="border border-black p-2 text-right">{formatCurrency(deductions.tds)}</td>
              </tr>
              <tr>
                <td className="border border-black p-2">HRA</td>
                <td className="border border-black p-2 text-right">{formatCurrency(earnings.hra)}</td>
                <td className="border border-black p-2">Professional Tax</td>
                <td className="border border-black p-2 text-right">{formatCurrency(deductions.professionalTax)}</td>
              </tr>
              <tr>
                <td className="border border-black p-2">Special Allowance</td>
                <td className="border border-black p-2 text-right">{formatCurrency(earnings.specialAllowance)}</td>
                <td className="border border-black p-2">Provident Fund – ER</td>
                <td className="border border-black p-2 text-right">{formatCurrency(deductions.pfER)}</td>
              </tr>
              <tr>
                <td className="border border-black p-2">City Compensatory Allowance</td>
                <td className="border border-black p-2 text-right">{formatCurrency(earnings.cca)}</td>
                <td className="border border-black p-2">Provident Fund – EE</td>
                <td className="border border-black p-2 text-right">{formatCurrency(deductions.pfEE)}</td>
              </tr>
              <tr>
                <td className="border border-black p-2">&nbsp;</td>
                <td className="border border-black p-2">&nbsp;</td>
                <td className="border border-black p-2">&nbsp;</td>
                <td className="border border-black p-2">&nbsp;</td>
              </tr>
              <tr>
                <td className="border border-black p-2">&nbsp;</td>
                <td className="border border-black p-2">&nbsp;</td>
                <td className="border border-black p-2">&nbsp;</td>
                <td className="border border-black p-2">&nbsp;</td>
              </tr>
              <tr className="font-bold">
                <td className="border border-black p-2">Total Earnings</td>
                <td className="border border-black p-2 text-right">{formatCurrency(totalEarnings)}</td>
                <td className="border border-black p-2">Total Deductions</td>
                <td className="border border-black p-2 text-right">{formatCurrency(totalDeductions)}</td>
              </tr>
            </tbody>
          </table>

          {/* Net Pay */}
          <table className="w-full border-collapse border border-black border-t-0 text-xs">
            <tbody>
              <tr>
                <td className="border border-black border-t-0 p-2 font-bold">
                  Net Pay&nbsp;&nbsp;&nbsp;Rs. {formatCurrency(netPay)}
                </td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-bold">
                  In Words {amountToWords(netPay)}
                </td>
              </tr>
              <tr>
                <td className="border border-black p-2 text-xs italic">
                  Note: This is computer generated bill hence doesn't required any sign
                </td>
              </tr>
            </tbody>
          </table>

          {/* Footer */}
          <div className="flex justify-between mt-16 text-xs">
            <div>
              <p className="font-medium">{employee.location || companyConfig.location}</p>
              <p>Date: {dateStr}</p>
            </div>
            <div className="text-right">
              <p className="font-bold">Manager</p>
              <p>Accounts & HR</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
