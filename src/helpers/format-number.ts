export const numberFormat = (value: number) =>
  value.toLocaleString('id-ID', { maximumFractionDigits: 0 });

export const currencyFormat = (value: number) => {
  const number = value.toLocaleString('id-ID', { maximumFractionDigits: 0 })

  return `Rp. ${number}`
}
