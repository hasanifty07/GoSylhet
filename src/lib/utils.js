export const taka = (n) => `৳${Number(n || 0).toLocaleString('en-BD')}`
export const VEHICLE_TYPES = ['Car', 'Microbus', 'SUV', 'Bike', 'Bus', 'CNG']
// Inclusive day count: pickup and return on the same day = 1 day
export const rentalDays = (start, end) => {
  if (!start || !end) return 0
  const d = Math.round((new Date(end) - new Date(start)) / 86400000) + 1
  return d > 0 ? d : 0
}
// Local date (toISOString is UTC, which is yesterday until 6 AM in Bangladesh)
export const today = () => {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}
