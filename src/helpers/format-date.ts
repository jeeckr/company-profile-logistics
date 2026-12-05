export const dateFormat = (isoDate: string, lang: string, withTime: boolean = true) => {
  const date = new Date(isoDate);

  // Opsi nama bulan per bahasa
  const monthNames = {
    english: [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ],
    indonesia: [
      "Januari", "Februari", "Maret", "April", "Mei", "Juni",
      "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ]
  };

  const day = date.getDate().toString().padStart(2, '0');
  const month = monthNames[lang][date.getMonth()];
  const year = date.getFullYear();

  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');

  if (withTime) {
    return `${day} ${month} ${year} - ${hours}:${minutes}`;
  }

  return `${day} ${month} ${year}`;
}