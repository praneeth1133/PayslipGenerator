import { useState, useEffect } from 'react'
import { getItems, setItems } from '../utils/storage'
import { sampleEmployees } from '../data/sampleEmployees'

const STORAGE_KEY = 'payslip_employees'

export function useEmployees() {
  const [employees, setEmployees] = useState(() => {
    const stored = getItems(STORAGE_KEY)
    if (stored.length === 0) {
      setItems(STORAGE_KEY, sampleEmployees)
      return sampleEmployees
    }
    return stored
  })

  useEffect(() => {
    setItems(STORAGE_KEY, employees)
  }, [employees])

  const addEmployee = (employee) => {
    const newEmployee = {
      ...employee,
      id: crypto.randomUUID(),
    }
    setEmployees((prev) => [...prev, newEmployee])
    return newEmployee
  }

  const updateEmployee = (id, updates) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === id ? { ...emp, ...updates } : emp))
    )
  }

  const deleteEmployee = (id) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id))
  }

  const getEmployee = (id) => {
    return employees.find((emp) => emp.id === id) || null
  }

  return { employees, addEmployee, updateEmployee, deleteEmployee, getEmployee }
}
