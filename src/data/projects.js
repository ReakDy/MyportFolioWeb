import trustRepairImage from '../assets/trust-repair-team.jpg'
import studentManagementImage from '../assets/student-management-system.png'
import srdStoreImage from '../assets/srd-store-ecommerce.png'

const ph = (t, a, b) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='640' height='400'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='640' height='400' fill='url(#g)'/><text x='50%' y='52%' fill='white' font-size='38' font-family='sans-serif' text-anchor='middle'>${t}</text></svg>`)}`
export const projects = [
  { title: 'Trust Repair', category: 'Web', desc: 'Repair service booking platform where customers book and track repairs online.', tags: ['React.js','Tailwind CSS','JavaScript'], image: trustRepairImage, live: '#', github: 'https://github.com/' },
  { title: 'E-Commerce Project', category: 'Web', desc: 'Modern e-commerce website with product listing, cart and responsive layout.', tags: ['React.js','Vite','CSS'], image: srdStoreImage, live: '#', github: 'https://github.com/' },
  { title: 'Student Management System', category: 'Desktop', desc: 'Application to manage student information, records and search.', tags: ['Java','MySQL'], image: studentManagementImage, live: '#', github: 'https://github.com/' },
]
