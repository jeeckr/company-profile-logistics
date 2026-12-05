// Language
const LANGUAGE_KEY = 'logistics-demo-language'

export const getLanguage = () => localStorage.getItem(LANGUAGE_KEY) as string
export const setLanguage = (val: string) => localStorage.setItem(LANGUAGE_KEY, val)
