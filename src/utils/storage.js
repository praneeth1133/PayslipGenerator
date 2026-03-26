export const getItems = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]')
  } catch {
    return []
  }
}

export const setItems = (key, items) => {
  localStorage.setItem(key, JSON.stringify(items))
}

export const getValue = (key, defaultValue = null) => {
  try {
    const val = localStorage.getItem(key)
    return val ? JSON.parse(val) : defaultValue
  } catch {
    return defaultValue
  }
}

export const setValue = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}
