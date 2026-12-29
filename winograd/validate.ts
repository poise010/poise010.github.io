export const fields = [
  ['name', 'Name', 'text', 'name'],
  ['shop', 'Shop name', 'text', 'organization'],
  ['phone', 'Phone', 'tel', 'tel'],
  ['email', 'Email', 'email', 'email'],
  ['website', 'Website (optional)', 'url', 'url'],
]
export function validate(data: Record<string, unknown>) {
  for (const [key, label] of fields) {
    const v = data[key]
    if (
      typeof v !== 'string' ||
      v.length > 200 ||
      /[\r\n]/.test(v) ||
      (!v.trim() && key !== 'website')
    )
      return 'Check ' + label
    if (key === 'phone' && (!/^[+\d ().-]+$/.test(v) || !/^\d{7,15}$/.test(v.replace(/\D/g, ''))))
      return 'Check your phone number.'
    if (key === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return 'Check your email.'
    if (key === 'website' && v && (!URL.canParse(v) || !/^https?:\/\//i.test(v)))
      return 'Use a full website URL.'
  }
}
