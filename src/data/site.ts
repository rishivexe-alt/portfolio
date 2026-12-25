import aerocrypt from '../assets/projects/aerocrypt.webp'
import aeronexus from '../assets/projects/aeronexus.webp'
import aerostack2 from '../assets/projects/aerostack2.webp'
import evCharging from '../assets/projects/ev-charging.webp'
import incept from '../assets/projects/incept-3.webp'
import mosfet from '../assets/projects/mosfet.webp'
import pcbInspector from '../assets/projects/pcb-inspector.webp'
import secureIot from '../assets/projects/secure-iot.webp'

export const links = {
  email: 'rishi1ga23ec135@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rishi-p2105/',
  github: 'https://github.com/rishivexe-alt',
}

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
]

export const about = [
  'I am an Electronics & Communication Engineering student with a knack for mastering complex concepts rather than relying on memorization.',
  'Driven by curiosity, I explore concepts ranging from RTL design and digital systems to embedded platforms and real-time communication, always aiming to understand the “why” behind each implementation.',
  'I adapt quickly to new tools and environments, collaborate effectively across disciplines, and leverage strong analytical, problem-solving, and communication skills to develop reliable, efficient solutions.',
]

export const process = [
  { step: 'Derive', text: 'Work out on paper what the circuit or protocol should do.' },
  { step: 'Implement', text: 'Build it in RTL, firmware, or a schematic.' },
  { step: 'Simulate', text: 'Run it under normal conditions, then under bad ones.' },
  { step: 'Compare', text: 'Check the result against the numbers from step one.' },
  { step: 'Refine', text: 'Fix what doesn’t match and go around again.' },
]

export interface Project {
  id: string
  title: string
  /** Short name used on the ribbon tiles. */
  short: string
  /** One line, shown beside the ribbon. */
  line: string
  summary: string
  facts?: [string, string][]
  tools: string[]
  image: string
  /** Pixel size of the image, so the page doesn't shift while it loads. */
  size: [number, number]
  alt: string
  caption: string
  repo: string
  demo?: string
}

const repo = (name: string) => `${links.github}/${name}`

/** The first four get the large layout. The order also sets the ribbon numbers. */
export const projects: Project[] = [
  {
    id: 'incept-3',
    title: 'INCEPT-3',
    short: 'INCEPT',
    line: 'A 15 V buck converter with selectable 3.3, 5 and 12 V outputs, built around a TLC555.',
    summary:
      'A buck converter that takes 15 V from USB-C and gives 3.3, 5 or 12 V at the turn of a switch. A TLC555 generates the PWM, a discrete P-channel MOSFET does the switching, and soft-start, undervoltage and overcurrent protection sit around it. I took it from the circuit idea to a two-layer PCB.',
    facts: [
      ['Output at 5 V setting', '4.966 V, 7 mV ripple'],
      ['Efficiency at 12 V', '86.8%'],
      ['Switching frequency', '25 kHz'],
    ],
    tools: ['KiCad', 'ngspice', 'NI Multisim', 'Python'],
    image: incept,
    size: [1400, 971],
    alt: 'Two-layer PCB layout of the INCEPT-3 converter in KiCad',
    caption: 'Board layout in KiCad. Figures are ngspice results at 15 V in, 10 Ω load.',
    repo: repo('INCEPT-3'),
  },
  {
    id: 'aerocrypt',
    title: 'AeroCrypt',
    short: 'CRYPT',
    line: 'Encrypted, authenticated telemetry over 433 MHz LoRa, with a live ground dashboard.',
    summary:
      'A telemetry link between a UAV sensor node and a ground station. Each packet is encrypted and authenticated with AES-128-GCM on an ESP32, sent over LoRa, and checked on the ground before anything reaches the dashboard. Packets that fail the check are rejected.',
    facts: [
      ['Radio', 'SX1278 LoRa, 433 MHz'],
      ['Encryption', 'AES-128-GCM'],
      ['Sensors', 'BMP280, MPU6050, NEO-6M'],
    ],
    tools: ['ESP32', 'LoRa', 'Embedded C', 'Python', 'Streamlit'],
    image: aerocrypt,
    size: [1050, 455],
    alt: 'AeroCrypt ground dashboard showing temperature, pressure and motion readings from the latest packet',
    caption: 'Packet 2276 on the ground station.',
    repo: repo('AeroCrypt'),
  },
  {
    id: 'aeronexus',
    title: 'AeroNexus',
    short: 'NEXUS',
    line: 'Five simulated drones that fly in formation, share survey work and elect their own leader.',
    summary:
      'Five simulated drones, each running as its own process, talking over ROS 2. They hold line and V formations, split a survey between them, and move unfinished waypoints to a spare drone when one falls behind. If the leader drops out, the others elect a new one.',
    facts: [
      ['Leader tracking', '20 Hz'],
      ['Election heartbeat', '10 Hz'],
      ['Leader chosen by', 'Battery, ID or position'],
    ],
    tools: ['ROS 2 Humble', 'AeroStack2', 'Gazebo', 'Python'],
    image: aeronexus,
    size: [1100, 600],
    alt: 'Five quadrotors flying in a V formation in the Gazebo simulator',
    caption: 'V formation behind an elected leader, in Gazebo.',
    repo: repo('AeroNexus'),
  },
  {
    id: 'pcb-inspector',
    title: 'PCB Defect Inspector',
    short: 'PCB EYE',
    line: 'A YOLOv8 model that finds six kinds of PCB defect, with a dashboard to review them.',
    summary:
      'Upload a photo of a bare board and a trained YOLOv8 model marks where the defects are and how confident it is. I built the dashboard around it so the results can be compared with the original, filtered and exported without touching a script.',
    facts: [
      ['Defect types', '6'],
      ['Model', 'YOLOv8, 640 px input'],
      ['Runs in', 'The browser'],
    ],
    tools: ['Python', 'YOLOv8', 'PyTorch', 'Streamlit'],
    image: pcbInspector,
    size: [1240, 820],
    alt: 'A green circuit board next to the same board with detected defects labelled',
    caption: 'Original board on the left, detections on the right.',
    repo: repo('PCB-AI-Defect-Inspector'),
    demo: 'https://pcb-ai-defect-inspector-rishi.streamlit.app',
  },
  {
    id: 'aerostack2',
    title: 'AeroStack2 Multi-Drone',
    short: 'SWARM',
    line: 'Three simulated quadrotors that hand unfinished survey work to a helper.',
    summary:
      'Three simulated drones survey an area each. When one stalls, a mission manager interrupts a busy helper, gives it the leftover waypoints, then sends it back to finish its own area.',
    tools: ['ROS 2 Humble', 'AeroStack2', 'Gazebo', 'Python'],
    image: aerostack2,
    size: [1000, 600],
    alt: 'Mission log showing waypoints being transferred from drone 0 to drone 2',
    caption: 'Mission log at the moment drone 2 takes over.',
    repo: repo('aerostack2-multi-drone-systems'),
  },
  {
    id: 'secure-iot',
    title: 'Secure IoT Monitor',
    short: 'SECURE IoT',
    line: 'An ESP8266 safety node that sends AES-encrypted readings over MQTT.',
    summary:
      'An ESP8266 node that watches temperature, humidity, gas and distance. It raises the alarm on the device itself, so safety never waits on the network, then sends encrypted readings over MQTT to a database and dashboard.',
    tools: ['ESP8266', 'AES-128-CBC', 'MQTT', 'SQLite', 'Streamlit'],
    image: secureIot,
    size: [1090, 700],
    alt: 'Monitoring dashboard showing device status and live sensor readings',
    caption: 'Live readings from the node.',
    repo: repo('AES-Enabled-Industrial-IoT-Monitoring-and-Safety-System'),
  },
  {
    id: 'mosfet',
    title: 'MOSFET in COMSOL',
    short: 'MOSFET',
    line: 'A 2D device simulation covering threshold, pinch-off and small-signal gain.',
    summary:
      'I wanted to see why a MOSFET’s I–V curve looks the way it does, so I simulated an n-channel device in 2D, from doping and channel formation to pinch-off, then extracted its transconductance and gain.',
    tools: ['COMSOL 6.2', 'Semiconductor Module'],
    image: mosfet,
    size: [1300, 650],
    alt: 'Plots of electron concentration and electric potential across the MOSFET',
    caption: 'Electron concentration and potential at two drain voltages.',
    repo: repo('Mosfet-Comsol-DC-Simulation'),
  },
  {
    id: 'ev-charging',
    title: 'Wireless EV Charging',
    short: 'WPT',
    line: 'A 30 kHz resonant inductive charger, tested against air gap and misalignment.',
    summary:
      'A 30 kHz resonant charger modelled in Simulink. Coils are never perfectly aligned in real life, so I also studied how power and efficiency change with air gap, sideways shift, frequency and compensation type.',
    tools: ['MATLAB', 'Simulink', 'Simscape Electrical', 'Python'],
    image: evCharging,
    size: [960, 410],
    alt: 'Charts of coil coupling and output power against air gap',
    caption: 'Coupling and output power as the air gap grows.',
    repo: repo('Robust-Inductive-Wireless-Electric-Vehicle-Charging'),
  },
]

export const experience = [
  {
    role: 'Embedded Intern',
    place: 'Mistral Solutions',
    text: 'Built QGroundControl from source with Qt and CMake, validated MAVLink communication against PX4 SITL, and applied ROS 2 and AeroStack2 to simulated drones.',
  },
  {
    role: 'ECE Branch Representative',
    place: 'Global Academy of Technology, 2025 to present',
    text: 'The link between my branch and the department: passing on academic and campus information, and taking student concerns back.',
  },
  {
    role: 'Team Lead and Lead Developer',
    place: 'LoRa and smart irrigation prototypes',
    text: 'Owned the firmware and embedded architecture, and coordinated a small team from first build to demonstration.',
  },
  {
    role: 'Prototype demonstrations',
    place: 'Hackathons, including IBM-sponsored events',
    text: 'Built and demonstrated working hardware prototypes against the clock.',
  },
]

export const skills = [
  {
    group: 'RTL and digital design',
    items: ['Verilog', 'SystemVerilog', 'RTL design', 'RTL verification', 'SVA assertions', 'Functional coverage', 'Constrained-random testing', 'Cadence Genus', 'Vivado'],
  },
  {
    group: 'Embedded and communication',
    items: ['Embedded C', 'ESP32', 'ESP8266', 'STM32', 'UART', 'SPI', 'I²C', 'LoRa', 'MQTT'],
  },
  {
    group: 'Robotics and autonomy',
    items: ['ROS 2 Humble', 'AeroStack2', 'PX4', 'MAVLink', 'MAVSDK', 'QGroundControl', 'Gazebo'],
  },
  {
    group: 'Programming, simulation and tools',
    items: ['Python', 'Java', 'YOLOv8', 'MATLAB', 'Simulink', 'COMSOL', 'EasyEDA', 'KiCad', 'Git', 'Linux'],
  },
  {
    group: 'Learning now',
    items: ['Coverage-driven verification', 'Low-power RTL', 'Real-time scheduling', 'Multi-agent robotics'],
  },
]

export const education = [
  {
    course: 'B.E. Electronics & Communication Engineering',
    place: 'Global Academy of Technology, Bengaluru. VTU Honours programme.',
    years: '2023 to present',
    score: '9.48 CGPA',
  },
  {
    course: 'Pre-University, Science',
    place: 'RNS PU College, Bengaluru',
    years: '2023',
    score: '88%',
  },
  {
    course: 'ICSE, Class X',
    place: 'Aryan Presidency School, Bengaluru',
    years: '2021',
    score: '94%',
  },
]
