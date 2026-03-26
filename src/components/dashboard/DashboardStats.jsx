import { Users, FileText, Building2, MapPin } from 'lucide-react'

const statCards = [
  {
    key: 'employees',
    label: 'Total Employees',
    icon: Users,
    color: 'bg-blue-50 text-blue-700',
    iconBg: 'bg-blue-100',
  },
  {
    key: 'payslips',
    label: 'Payslips Generated',
    icon: FileText,
    color: 'bg-green-50 text-green-700',
    iconBg: 'bg-green-100',
  },
  {
    key: 'departments',
    label: 'Departments',
    icon: Building2,
    color: 'bg-purple-50 text-purple-700',
    iconBg: 'bg-purple-100',
  },
  {
    key: 'locations',
    label: 'Locations',
    icon: MapPin,
    color: 'bg-orange-50 text-orange-700',
    iconBg: 'bg-orange-100',
  },
]

export default function DashboardStats({ stats }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map(({ key, label, icon: Icon, color, iconBg }) => (
        <div
          key={key}
          className={`${color} rounded-xl p-5 border border-transparent`}
        >
          <div className="flex items-center gap-4">
            <div className={`${iconBg} w-12 h-12 rounded-lg flex items-center justify-center`}>
              <Icon size={22} />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats[key] ?? 0}</p>
              <p className="text-sm opacity-80">{label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
