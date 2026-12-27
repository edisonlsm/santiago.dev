export function calculateAge(birthDate?: string, now = new Date()) {
  if (!birthDate) return null

  const today = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(now)

  const date = new Date(birthDate)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate) || Number.isNaN(date.getTime())
    || date.toISOString().slice(0, 10) !== birthDate || birthDate > today) {
    throw new Error('BIRTH_DATE must be a valid date in YYYY-MM-DD format, no later than today.')
  }

  const years = Number(today.slice(0, 4)) - date.getUTCFullYear()
  return today.slice(5) < birthDate.slice(5) ? years - 1 : years
}
