import { useState } from 'react'
import { useEmployees } from '../hooks/useEmployees'
import PayslipForm from '../components/payslip/PayslipForm'
import PayslipPreview from '../components/payslip/PayslipPreview'
import { generatePayslipPDF } from '../utils/generatePayslipPDF'
import { getValue, setValue } from '../utils/storage'

export default function GeneratePayslip() {
  const { employees } = useEmployees()
  const [previewData, setPreviewData] = useState(null)

  const handleDownload = (data) => {
    generatePayslipPDF(data)
    // Track payslip count
    const count = getValue('payslip_count', 0)
    setValue('payslip_count', count + 1)
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Generate Payslip</h1>
        <p className="text-sm text-gray-500 mt-1">
          Select an employee and fill in earnings & deductions
        </p>
      </div>

      <PayslipForm
        employees={employees}
        onPreview={(data) => setPreviewData(data)}
        onDownload={handleDownload}
      />

      {previewData && (
        <PayslipPreview
          data={previewData}
          onClose={() => setPreviewData(null)}
          onDownload={handleDownload}
        />
      )}
    </div>
  )
}
