import legacyProjects from './projects.js'

export const graduationYear = 2028
export const links = { email: 'mailto:tppatel003@gmail.com', github: 'https://github.com/tarunpatel03', linkedin: 'https://linkedin.com/in/tarunpatel03', resume: '/resume.pdf' }
export const experience = [
  { company: 'Sunburnt Space', role: 'Electronics Engineer', date: 'August 2026 – December 2026', description: 'Electronics development, hardware testing, preliminary modular hardware-in-the-loop system architecture and systems integration.' },
  { company: 'Vaylo Technologies', role: 'Founder', date: 'January 2026 – Present', description: 'Software development, system architecture, product development, customer discovery and technical leadership.' },
  { company: 'Beachware', role: 'DevOps Engineer Intern', date: 'July 2025 – November 2025', description: 'Infrastructure, cloud deployment, networking, CI/CD and technical troubleshooting.' },
  { company: 'Sydney Light Rail · ABC Services', role: 'Safety Officer', date: 'October 2024 – January 2026', description: 'Site safety and professional responsibility in a construction and operational environment.' },
  { company: 'Engineers Without Borders · UTS', role: 'Team Management', date: 'February 2024 – November 2024', description: 'Led a student team through research and deliverables for the Engineers Without Borders Challenge.' },
]
export const capabilities = {
  'Electronics & embedded systems': 'PCB design, STM32, ESP32, Arduino, Embedded C/C++, UART, I2C, SPI, CAN and CAN-FD, sensor integration, hardware testing, FPGA and digital logic',
  'Software engineering': 'Python, C/C++, Java, JavaScript, React, Node.js, SQL, Supabase, REST APIs, Linux, Git, DevOps, CI/CD, AWS, Docker',
  'Mechanical & mechatronics': 'Fusion 360, mechanical CAD, additive manufacturing, design for assembly, physical prototyping, electromechanical integration',
  'Systems engineering': 'System architecture, hardware-software integration, hardware-in-the-loop architecture, technical documentation, requirements development, networking, engineering testing',
}
// Add only public, approved material to these entries. Optional case-study fields are rendered when present.
const selected = [
  { slug: 'modular-hil-architecture', title: 'Modular Hardware-in-the-Loop System Architecture', description: 'Preliminary architecture for a modular hardware-in-the-loop system, considered in the context of electronics development and integration.', categories: ['Systems Engineering', 'Electronics'], technologies: ['Hardware-in-the-loop', 'System architecture'], status: 'Preliminary architecture', featured: true },
  { slug: 'uts-rocketry', title: 'UTS Rocketry Engineering', description: 'University rocketry involvement spanning launch and landing PCBs and related software.', categories: ['Aerospace', 'Electronics', 'Embedded Systems'], technologies: ['PCB design', 'Embedded systems'], status: 'University involvement', featured: true },
  { slug: 'stm32-usb-c-control-pcb', title: 'Custom STM32 USB-C Control PCB', description: 'A custom control PCB project centred on an STM32 and USB-C.', categories: ['Electronics', 'Embedded Systems'], technologies: ['STM32', 'USB-C', 'PCB design'], status: 'Details forthcoming', featured: true },
  { slug: 'fpga-speed-detection', title: 'FPGA Bidirectional Speed Detection System', description: 'A digital logic project exploring bidirectional speed detection on an FPGA.', categories: ['Electronics', 'Embedded Systems'], technologies: ['FPGA', 'Digital logic'], status: 'Details forthcoming', featured: true },
  { slug: 'helix-29', title: 'HELIX-29 Mechanical Design and Prototyping', description: 'Mechanical design and prototyping work for HELIX-29.', categories: ['Mechanical'], technologies: ['Mechanical CAD', 'Prototyping'], status: 'Details forthcoming', featured: true },
  { slug: 'accelerometer-data-acquisition', title: 'Embedded Accelerometer Data Acquisition', description: 'An embedded project focused on acquiring accelerometer data.', categories: ['Embedded Systems', 'Electronics'], technologies: ['Sensors', 'Embedded systems'], status: 'Details forthcoming', featured: true },
  { slug: 'vaylo-technologies', title: 'Vaylo Technologies', description: 'Software and product development across application architecture, customer discovery and technical leadership.', categories: ['Software', 'Systems Engineering'], technologies: ['React', 'Node.js', 'Supabase'], status: 'Product development', featured: true },
  { slug: 'ml-model-optimisation', title: 'Machine Learning Model Optimisation', description: 'Work exploring the optimisation of machine learning models.', categories: ['AI and Machine Learning', 'Software'], technologies: ['Machine learning'], status: 'Details forthcoming', featured: true },
]
// Replace these illustrative photographs with project-owned images when available.
const illustrativeImages = {
  'modular-hil-architecture': ['systems', 'A circuit board with electronic components and connectors', 'EnCata PD', 'green-circuit-board-with-electronic-components-and-connectors-miFQkCY21Vk'],
  'uts-rocketry': ['rocket', 'A Soyuz rocket launching from Baikonur', 'NASA', 'soyuz-rocket-launches-from-baikonur-launch-pad-JkaKy_77wF8'],
  'stm32-usb-c-control-pcb': ['pcb', 'A close view of an electronic circuit board', 'Laurens van der Drift', 'a-close-up-view-of-a-circuit-board-eEsPIoTSBz8'],
  'fpga-speed-detection': ['fpga', 'Electronic circuit board with components', 'Bartosz Kwitkowski', 'electronic-circuit-board-with-various-components-wtgQhNER5og'],
  'helix-29': ['mechanical', 'A designer working beside a 3D printer', 'Snapmaker 3D Printer', 'man-working-at-a-desk-with-3d-printer-4p6OpfEf1yM'],
  'accelerometer-data-acquisition': ['sensor', 'A close-up of electronic circuitry', 'Tim Käbel', 'closeup-photo-of-circuit-board-FCrYdP8gohg'],
  'vaylo-technologies': ['software', 'A laptop displaying programming code', 'Dawit', 'turned-on-laptop-with-computer-programming-codes-display-2b_CoiuZCKI'],
  'ml-model-optimisation': ['ml', 'A laptop displaying code on a desk', 'Bernd Dittrich', 'a-laptop-computer-sitting-on-top-of-a-desk-jG-jFEyKnqY'],
}
selected.forEach(project => {
  const [file, alt, credit, slug] = illustrativeImages[project.slug]
  Object.assign(project, { coverImage: `/images/illustrative/${file}.jpg`, imageAlt: alt, imageCredit: credit, imageSource: `https://unsplash.com/photos/${slug}` })
})
const legacyCategories = { 'beachware-devops': ['Systems Engineering', 'Software'], 'vulnerability-scanner': ['Software'], trackflow: ['Software'], 'password-auditor': ['Software'], 'ai-trading-bot': ['AI and Machine Learning', 'Software'], 'market-data-analytics': ['AI and Machine Learning', 'Software'], 'iot-access-control': ['Electronics', 'Embedded Systems', 'Software'] }
export const projects = [...selected, ...legacyProjects.map(p => ({ ...p, categories: legacyCategories[p.slug] || ['Software'], technologies: p.tech, coverImage: p.image === '/images/beachware.png' ? null : p.image, githubUrl: p.repo, documentationUrl: p.demo, legacy: true }))].map(p => ({ id: p.slug, ...p }))
export const categories = ['All Projects', 'Electronics', 'Embedded Systems', 'Mechanical', 'Aerospace', 'Software', 'AI and Machine Learning', 'Systems Engineering']
