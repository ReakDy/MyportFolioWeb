import trustRepairImage from '../assets/trust-repair-team.jpg'
import studentManagementImage from '../assets/student-management-system.png'
import srdStoreImage from '../assets/srd-store-ecommerce.png'
import codeLearningImage from '../assets/code-learning-project.png'
import pg7Image from '../assets/pg7-mini-market.png'
import trustRepairUxUiImage from '../assets/trust-repair-ux-ui.png'

export const projects = [
  { title: 'Trust Repair', category: 'Web', desc: 'Repair service booking platform where customers book and track repairs online.', tags: ['React.js','Tailwind CSS','JavaScript'], image: trustRepairImage, live: '#', github: 'https://github.com/' },
  { title: 'E-Commerce Project', category: 'Web', desc: 'Modern e-commerce website with product listing, cart and responsive layout.', tags: ['React.js','Vite','CSS'], image: srdStoreImage, live: '#', github: 'https://github.com/' },
  { title: 'Student Management System', category: 'Desktop', desc: 'Application to manage student information, records and search.', tags: ['Java','MySQL'], image: studentManagementImage, live: '#', github: 'https://github.com/' },
  { title: 'Trust Repair UX/UI', category: 'Web', desc: 'UX/UI project for KE', tags: [], image: trustRepairUxUiImage, live: 'https://www.figma.com/proto/4ZrR5diGDLbDUWm7UF5vgF/Untitled?node-id=1010-2&starting-point-node-id=1012%3A1055', github: null },
  { title: 'PG7 mini Market', category: 'Web', desc: 'Project By KE top3', tags: ['HTML','CSS','JAVA'], image: pg7Image, live: 'https://web-beige-beta.vercel.app/', github: null },
  { title: 'Code Lernning Project', category: 'Web', desc: 'the app for by Mekong Laun Chang Even in RUPP', tags: ['Flotter'], image: codeLearningImage, live: 'https://www.figma.com/design/yc604wSvmwmd2uq4aV9F1H/Project?t=FYiJrA5wa1lqk2bo-1', github: null },
]
