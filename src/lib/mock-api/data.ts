/* eslint-disable @typescript-eslint/no-explicit-any */
// Dummy data for the demo. Everything here is fictional.

const flag = (code: string, color: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="30"><rect width="60" height="30" fill="${color}"/><text x="30" y="20" text-anchor="middle" font-family="Arial" font-weight="700" font-size="14" fill="#fff">${code}</text></svg>`,
  )}`

// [id, code, name, color, price multiplier]
const COUNTRY_SEED: [string, string, string, string, number][] = [
  ['1', 'US', 'United States', '#1D4ED8', 1.8],
  ['2', 'SG', 'Singapore', '#BE123C', 1.0],
  ['3', 'MY', 'Malaysia', '#B45309', 0.9],
  ['4', 'JP', 'Japan', '#4B5563', 1.6],
  ['5', 'AU', 'Australia', '#0F766E', 1.5],
  ['6', 'DE', 'Germany', '#7C3AED', 1.9],
  ['7', 'NL', 'Netherlands', '#EA580C', 1.9],
  ['8', 'GB', 'United Kingdom', '#1E3A8A', 1.8],
  ['9', 'PH', 'Philippines', '#0369A1', 0.95],
  ['10', 'TH', 'Thailand', '#9D174D', 0.9],
  ['11', 'KR', 'South Korea', '#374151', 1.5],
  ['12', 'AE', 'United Arab Emirates', '#15803D', 1.4],
]

export const countries = COUNTRY_SEED.map(([id, code, name, color]) => ({
  id,
  alpha2code: code,
  name,
  phone_number_code: '+0',
  currency_code: 'USD',
  currency_name: 'US Dollar',
  currency_symbol: '$',
  image: flag(code, color),
  flag: flag(code, color),
  deleted_at: '',
  created_at: '2025-01-01T00:00:00Z',
  updated_at: '2025-01-01T00:00:00Z',
}))

const multiplier = (id: string) => COUNTRY_SEED.find((c) => c[0] === id)?.[4] ?? 1
const countryById = (id: string) => countries.find((c) => c.id === id) ?? countries[0]

// Forwarding partners ("transhippers")
export const transhippers = countries.flatMap((country, i) => [
  {
    id: `${country.id}01`,
    user_id: 1,
    country_id: Number(country.id),
    status: 'Active',
    name: `${country.name} Gateway Partner`,
    address: `${10 + i} Harbor Street, ${country.name}`,
    user: { id: 1, name: 'Partner', email: 'partner@example.com' },
    country,
    deleted_at: '',
    created_at: '',
    updated_at: '',
  },
  {
    id: `${country.id}02`,
    user_id: 2,
    country_id: Number(country.id),
    status: 'Active',
    name: `${country.alpha2code} Express Hub`,
    address: `${20 + i} Dock Avenue, ${country.name}`,
    user: { id: 2, name: 'Partner', email: 'partner2@example.com' },
    country,
    deleted_at: '',
    created_at: '',
    updated_at: '',
  },
])

const BAGS = [
  { id: 1, en: 'Small Package', id_: 'Paket Kecil', den: 'Up to 5 kg, 30 x 20 x 15 cm', did: 'Hingga 5 kg, 30 x 20 x 15 cm', base: 45 },
  { id: 2, en: 'Medium Package', id_: 'Paket Sedang', den: 'Up to 10 kg, 45 x 30 x 25 cm', did: 'Hingga 10 kg, 45 x 30 x 25 cm', base: 80 },
  { id: 3, en: 'Large Package', id_: 'Paket Besar', den: 'Up to 20 kg, 60 x 40 x 35 cm', did: 'Hingga 20 kg, 60 x 40 x 35 cm', base: 140 },
]
const BOXES = [
  { id: 1, en: 'Crate S', id_: 'Peti S', den: 'Max 30 kg, 60 x 40 x 40 cm', did: 'Maks 30 kg, 60 x 40 x 40 cm', weight: 30000, base: 210 },
  { id: 2, en: 'Crate M', id_: 'Peti M', den: 'Max 60 kg, 80 x 60 x 50 cm', did: 'Maks 60 kg, 80 x 60 x 50 cm', weight: 60000, base: 390 },
  { id: 3, en: 'Crate L', id_: 'Peti L', den: 'Max 120 kg, 120 x 80 x 70 cm', did: 'Maks 120 kg, 120 x 80 x 70 cm', weight: 120000, base: 720 },
]

const bagObj = (b: (typeof BAGS)[number]) => ({
  id: b.id, name: b.en, description: b.den, name_english: b.en, name_indonesia: b.id_,
  description_english: b.den, description_indonesia: b.did, type_payment: 'Volume',
  length: '60', width: '40', volume: '84000', weight: '20000', deleted_at: '', created_at: '', updated_at: '',
})
const boxObj = (b: (typeof BOXES)[number]) => ({
  id: b.id, name: b.en, description: b.den, name_english: b.en, name_indonesia: b.id_,
  description_english: b.den, description_indonesia: b.did, length: '80', width: '60', height: '50',
  volume: '240000', weight: String(b.weight), max_weight: String(b.weight), deleted_at: '', created_at: '', updated_at: '',
})

export const checkRates = (countryId: string) => {
  const m = multiplier(countryId)
  const country = countryById(countryId)
  return {
    bag_price: BAGS.map((b) => ({
      id: b.id, bag_id: b.id, country_id: Number(countryId), price: String(Math.round(b.base * m * 15000)),
      other_charge: [], bag: bagObj(b), country, deleted_at: '', created_at: '', updated_at: '',
    })),
    box_price: BOXES.map((b) => ({
      id: b.id, box_id: b.id, country_id: Number(countryId), price: String(Math.round(b.base * m * 15000)),
      other_charge: [], box: boxObj(b), country, deleted_at: '', created_at: '', updated_at: '',
    })),
  }
}

export const otherCharges = [
  { id: 1, other_charge_category_id: 1, bag_id: 1, box_id: 0, name: 'Insurance', type: 'Fixed', name_english: 'Insurance', name_indonesia: 'Asuransi', price: '25000', bag: bagObj(BAGS[0]), box: null },
  { id: 2, other_charge_category_id: 1, bag_id: 2, box_id: 0, name: 'Insurance', type: 'Fixed', name_english: 'Insurance', name_indonesia: 'Asuransi', price: '40000', bag: bagObj(BAGS[1]), box: null },
  { id: 3, other_charge_category_id: 2, bag_id: 0, box_id: 1, name: 'Special Handling', type: 'Fixed', name_english: 'Special Handling', name_indonesia: 'Penanganan Khusus', price: '150000', bag: null, box: boxObj(BOXES[0]) },
  { id: 4, other_charge_category_id: 2, bag_id: 0, box_id: 2, name: 'Special Handling', type: 'Fixed', name_english: 'Special Handling', name_indonesia: 'Penanganan Khusus', price: '250000', bag: null, box: boxObj(BOXES[1]) },
]

const addDays = (n: number) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10)

export const checkSchedule = (countryId: string, transhipperId: string) => {
  const country = countryById(countryId)
  const t = transhippers.find((x) => x.id === transhipperId) ?? transhippers.find((x) => x.country_id === Number(countryId))!
  const hub = countryById('2')
  const mk = (i: number, type: string, transit: boolean) => ({
    id: i, transhipper_id: Number(t.id), airlane_id: 1, country_id: Number(countryId), type,
    closing_date: addDays(3 + i * 7), shipping_date: addDays(5 + i * 7), arrival_date: addDays(9 + i * 7),
    transhipper: t, airlane: { id: 1, name: 'Demo Air Cargo', link: '#', image: '', image_url: '' }, country,
    schedule_transit: transit ? { id: i, transit_date: addDays(7 + i * 7), country: hub } : null,
  })
  return {
    id: Number(t.id), user_id: 1, country_id: Number(countryId), status: 'Active', name: t.name, address: t.address,
    transhipper: { ...t, transhipper_coverage_area: [], transhipper_fish: [] },
    schedule: [mk(1, 'Air Freight', false), mk(2, 'Air Freight', true), mk(3, 'Sea Freight', true), mk(4, 'Air Freight', false)],
    deleted_at: '', created_at: '', updated_at: '',
  }
}

// FAQ
export const faqCategories = [
  { id: 1, name: 'My Account', name_english: 'My Account', name_indonesia: 'Akun Saya' },
  { id: 2, name: 'My Order', name_english: 'My Order', name_indonesia: 'Pesanan Saya' },
  { id: 3, name: 'Payment', name_english: 'Payment', name_indonesia: 'Pembayaran' },
  { id: 4, name: 'Delivery', name_english: 'Delivery', name_indonesia: 'Pengiriman' },
]
const faq = (id: number, cat: number, ten: string, tid: string, cen: string, cid: string) => ({
  id, faq_category_id: cat, title: ten, content: cen, status: 'Active',
  title_english: ten, title_indonesia: tid, content_english: cen, content_indonesia: cid,
  faq_category: faqCategories.find((c) => c.id === cat), deleted_at: '', created_at: '', updated_at: '',
})
export const faqs = [
  faq(1, 1, 'How do I create an account?', 'Bagaimana cara membuat akun?', '<p>This is a demo site, so account features are disabled.</p>', '<p>Ini adalah situs demo, sehingga fitur akun dinonaktifkan.</p>'),
  faq(2, 2, 'How do I track my shipment?', 'Bagaimana cara melacak kiriman saya?', '<p>Open <b>Track Package</b> and enter your receipt number, for example <b>DH-DEMO-001</b>.</p>', '<p>Buka <b>Lacak Paket</b> lalu masukkan nomor resi, misalnya <b>DH-DEMO-001</b>.</p>'),
  faq(3, 2, 'Can I change the destination after booking?', 'Apakah tujuan bisa diubah setelah pemesanan?', '<p>Destination changes are possible before the closing date of the schedule.</p>', '<p>Perubahan tujuan dapat dilakukan sebelum tanggal closing jadwal.</p>'),
  faq(4, 3, 'Which payment methods are accepted?', 'Metode pembayaran apa saja yang diterima?', '<p>Bank transfer and major e-wallets (demo information).</p>', '<p>Transfer bank dan e-wallet utama (informasi demo).</p>'),
  faq(5, 4, 'How long does delivery take?', 'Berapa lama pengiriman?', '<p>Air freight usually takes 3-5 days; sea freight takes 2-4 weeks.</p>', '<p>Pengiriman udara biasanya 3-5 hari; laut 2-4 minggu.</p>'),
  faq(6, 4, 'What items are not allowed?', 'Barang apa yang tidak diperbolehkan?', '<p>Hazardous, flammable and illegal goods are not accepted.</p>', '<p>Barang berbahaya, mudah terbakar, dan ilegal tidak diterima.</p>'),
]

const doc = (title: string, titleId: string, en: string, id: string) => ({
  id: '1', type: 'Doc', title, content: en, title_english: title, title_indonesia: titleId,
  content_english: en, content_indonesia: id, deleted_at: '', created_at: '', updated_at: '',
})
export const termCondition = doc('Terms & Conditions', 'Syarat & Ketentuan',
  '<p>This is a demo website. The company, prices, schedules and every piece of data shown are fictional.</p>',
  '<p>Ini adalah website demo. Perusahaan, harga, jadwal, dan seluruh data yang tampil bersifat fiktif.</p>')
export const privacyPolicy = doc('Privacy Policy', 'Kebijakan Privasi',
  '<p>This demo does not collect or store any personal information.</p>',
  '<p>Demo ini tidak mengumpulkan atau menyimpan informasi pribadi apa pun.</p>')

export const social = (name: string) => ({ id: name, name, type: name, content: '', url: '#' })

// Tracking
const history = (i: number, status: string) => ({
  id: i, buyer_id: 1, status_english: status, status_indonesia: status,
  status_datetime: addDays(-10 + i * 2), video_url: '', image: '', status, photo: '', bulk: [],
  created_at: `${addDays(-10 + i * 2)}T09:00:00Z`, updated_at: `${addDays(-10 + i * 2)}T09:00:00Z`,
})

export const trackPackage = (code: string) => {
  const c = code.trim().toUpperCase()
  if (c !== 'DH-DEMO-001' && c !== 'DH-DEMO-002') return null
  const isBox = c === 'DH-DEMO-002'
  const country = countryById('1')
  const t = transhippers.find((x) => x.country_id === 1)!
  const schedule = {
    id: 1, transhipper_id: 1, airlane_id: 1, country_id: 1, type: 'Air Freight',
    closing_date: addDays(-8), shipping_date: addDays(-6), arrival_date: addDays(-2),
    transhipper: t, airlane: { id: 1, name: 'Demo Air Cargo', link: '#', image: '', image_url: '' },
    country, schedule_transit: '',
  }
  const item = (n: string, cat: string) => ({
    id: 1, type: 'Item', status: 'Active', name: n, latin_name: cat, price: '0',
    lab_test: '', lab_test_price: '0', image: '', image_url: '',
  })
  const bagRow = (id: number, bag: number, name: string, cat: string, qty: string, weight: number) => ({
    id, buyer_id: 1, bag_id: BAGS[bag].id, bag_price_id: 1, fish_id: id, package_bag_code: `PB-${id}`,
    qty, length: '30', weight, male: 0, female: 0, color: '', note: '', image: '', image_url: '', video_url: '',
    bag: bagObj(BAGS[bag]), bag_price: {}, fish: item(name, cat),
  })
  const buyer: any = {
    id: 1, transaction_id: 1, schedule_id: 1, country_id: 1, tracking_code: c,
    package_type: isBox ? 'Box' : 'Bag', name: 'Demo Recipient', phone_number_code: '+0',
    phone_number: '0000000', address: '1 Demo Street', email: 'recipient@example.com',
    qrcode_text: c, schedule, country, phone_number_country: '', transaction_lab_test: [],
    track_package: [
      history(1, 'Shipment received at hub'),
      history(2, 'Cargo inspected and repacked'),
      history(3, 'Departed from origin'),
      history(4, 'Arrived at destination'),
    ],
    consignee: '', port_to_port_request: { id: 1, country },
    transhipper_send_package: { id: 1, buyer_id: 1, name: 'Demo Courier', recipt_number: 'DC-0001', url: '#' },
    package_bag: isBox ? [] : [
      bagRow(1, 1, 'Electronic Components', 'Electronics', '12', 8),
      bagRow(2, 0, 'Sample Textiles', 'Apparel', '4', 3),
    ],
    package_box: isBox
      ? [{ id: 1, buyer_id: 1, box_id: 2, box_price_id: 1, package_box_code: 'BX-1', image: '', video_url: '', image_url: '', box: boxObj(BOXES[1]), box_price: {}, fish: '' }]
      : [],
    package_fish_box: isBox
      ? [{ id: 1, buyer_id: 1, fish_id: 1, qty: '30', length: '', weight: '25', volume: '', male: 0, female: 0, color: '', note: '', fish: item('Machine Parts', 'Industrial') }]
      : [],
    transaction_other_charge: [], created_at: '', updated_at: '',
  }
  return {
    buyer,
    transaction: {
      id: 1, user_id: 1, hashed_id: 'demo', transaction_code: 'TRX-DEMO', transaction_date: addDays(-10),
      ref_code: '', type: 'Schedule', send_type: 'Office', status: 'Done', status_package: 'Delivered', url_invoice: '',
      seller: { id: 1, name: 'Demo Sender Co.', email: 'sender@example.com', address: '1 Demo Road', phone_number: '0000000', phone_number_code: '+0' },
    },
  }
}
