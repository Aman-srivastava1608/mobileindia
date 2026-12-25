import { siApple, siGoogle, siMotorola, siOneplus, siOppo, siSamsung, siVivo, siXiaomi } from 'simple-icons'
import nothingLogo from './brand-logos/nothing.svg'
import realmeLogo from './brand-logos/realme.svg'
import iqooLogo from './brand-logos/iqoo.svg'
import { business } from './business'

export const brands = [
  ['Apple', siApple], ['Samsung', siSamsung], ['Vivo', siVivo], ['Oppo', siOppo],
  ['OnePlus', siOneplus], ['realme', null, realmeLogo], ['Xiaomi', siXiaomi], ['Motorola', siMotorola],
  ['Nothing', null, nothingLogo], ['Google', siGoogle], ['iQOO', null, iqooLogo],
].map(([name, icon, wordmark]) => ({ name, path: icon?.path, wordmark }))

export const navigation = [
  ['Home', 'home'], ['Brands', 'brands'], ['Smartphones', 'smartphones'],
  ['Laptops', 'laptops'], ['Accessories', 'accessories'], ['About Us', 'about'], ['Contact', 'contact'],
]

export const laptopBrands = [
  { name: 'HP', families: 'Pavilion · Envy · Victus' },
  { name: 'Dell', families: 'Inspiron · XPS · Alienware' },
  { name: 'Lenovo', families: 'IdeaPad · Yoga · Legion' },
  { name: 'ASUS', families: 'Vivobook · Zenbook · ROG' },
  { name: 'Acer', families: 'Aspire · Swift · Nitro' },
  { name: 'MSI', families: 'Modern · Prestige · Stealth' },
  { name: 'Samsung', families: 'Galaxy Book · Galaxy Book Pro · Galaxy Book Ultra' },
  { name: 'Microsoft', families: 'Surface Laptop · Surface Laptop Go' },
  { name: 'LG', families: 'LG gram · LG gram Pro' },
  { name: 'Gigabyte', families: 'AORUS · AERO · G Series' },
  { name: 'Infinix', families: 'INBook · GT Book' },
]

export const store = {
  address: business.displayAddress,
  phone: business.phone,
  whatsapp: business.phone,
  email: '',
  socials: [],
  maps: business.maps,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${business.latitude},${business.longitude}`,
  mapEmbed: 'https://maps.google.com/maps?cid=2184000089549514015&z=16&output=embed',
}

export const phones = [
  { name: 'iPhone Pro', brand: 'Apple', image: 'iphone', description: 'Titanium finishes and the versatile Pro camera system.' },
  { name: 'Galaxy Ultra', brand: 'Samsung', image: 'galaxy', description: 'A big-screen flagship with an integrated S Pen.' },
  { name: 'Nothing Phone', brand: 'Nothing', image: 'nothing', description: 'Transparent design with a distinctive Glyph interface.' },
]

export const accessories = [
  { name: 'Personal audio', description: 'AirPods, earbuds & headphones', image: 'audio', alt: 'Wireless earbuds in a charging case beside over-ear headphones' },
  { name: 'Smartwatches', description: 'Connected wearables', image: 'watch', alt: 'Dark smartwatch with a blue watch face' },
  { name: 'Power essentials', description: 'Chargers & power banks', image: 'power', alt: 'Portable power bank, USB wall charger and charging cable' },
  { name: 'Mobile covers', description: 'Everyday protection', image: 'cases', alt: 'Dark protective smartphone cases in a studio arrangement' },
]

export const gallery = [
  { image: 'showroom', name: 'Showroom interior concept', placeholder: true },
  { image: 'showroom-phones', name: 'Smartphone display concept', placeholder: true },
  { image: 'showroom-accessories', name: 'Accessory display concept', placeholder: true },
]
