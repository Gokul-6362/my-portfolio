export const heroData = {
  hello: "Hello, I'm",
  name: "Gokul R",
  title: "Software & Communication Engineer",
  subtitle:
    "I design and develop scalable software solutions, industrial communication systems, and real-time data applications using Python, FastAPI, React, and PostgreSQL/TimescaleDB.",
};

export const cardData = [
  {
    icon: "👤",
    title: "About Me",
    text: "Software & Automation Engineer with hands-on experience building industrial software, real-time data systems, and machine connectivity solutions. I focus on creating systems that are reliable, scalable, and industry-ready."},
  {
    icon: "⭐",
    title: "What I Do",
    text: "I build full-stack industrial applications, automation workflows, communication engines, and dashboards that bring real-time visibility into machines and processes—helping organizations optimize operations and reduce downtime.",
  },
  {
    icon: "💜",
    title: "My Passion",
    text: "Exploring new technologies and developing software that transforms industrial workflows through automation.",
  },
];




// ===================== PROJECTS DATA ===================== //

export const companyProjects = [
  {
    id: 1,
    title: "Universal Machine Communication & Monitoring Platform",
    image: "/projects/universal-platform.png", // replace with actual image path
    description:
      "Full-stack industrial communication platform supporting Modbus RTU/TCP, PROFINET, S7, MQTT, CoAP, and custom protocol parsers. Built using Python, FastAPI, optimized threads, and a React + Tailwind CSS live dashboard.",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "Tailwind CSS",
      "Modbus",
      "PROFINET",
      "S7",
      "MQTT",
      "CoAP",
    ],
  },

  {
    id: 2,
    title: "Cost Estimation Software (Full Production Version)",
    image: "/projects/cost-estimation.png",
    description:
      "A desktop-ready full-stack cost-estimation platform with automated formula engines, workflow logic, React + Electron frontend, FastAPI backend, and Dockerized deployment for multiple clients.",
    technologies: [
      "FastAPI",
      "React",
      "Electron",
      "Docker",
      "PostgreSQL",
    ],
  },

  {
    id: 3,
    title: "Energy Monitoring Dashboard with Hardware Integration",
    image: "/projects/energy-monitor.png",
    description:
      "Real-time energy monitoring system integrating CT sensors, Modbus RTU energy meters, and Raspberry Pi. Built REST APIs, TimescaleDB storage, and a React dashboard for analytics.",
    technologies: [
      "Modbus RTU",
      "RS-485",
      "FastAPI",
      "React",
      "TimescaleDB",
      "PostgreSQL",
      "Raspberry Pi",
    ],
  },

  {
    id: 4,
    title: "Multi-Machine Energy Meter Integration for BEL",
    image: "/projects/bel-energy.png",
    description:
      "Integrated 14 industrial machines via Modbus RTU energy meters and PLC logic. Built a Python + PostgreSQL pipeline for continuous monitoring and centralized analytics.",
    technologies: [
      "PLC",
      "Modbus RTU",
      "Python",
      "PostgreSQL",
      "Industrial Automation",
    ],
  },

  {
    id: 5,
    title: "Vehicle Loading Optimization System with 3D Visualization",
    image: "/projects/vehicle-loading.png",
    description:
      "Developed custom bin-packing algorithm and 3D visualization to optimize vehicle loading, improving space utilization and planning efficiency for logistics workflows.",
    technologies: [
      "Python",
      "3D Visualization",
      "Algorithms",
      "React",
    ],
  },
];

export const personalProjects = [
  {
    id: 1,
    title: "Bank Management System — Java Full Stack",
    image: "/projects/bank-system.png",
    description:
      "Built a complete Java-based banking system using Java, J2EE, MySQL with JDBC, and a React frontend. Supports account management, transactions, authentication, and secure database workflows.",
    technologies: [
      "Java",
      "J2EE",
      "JDBC",
      "MySQL",
      "React",
      "HTML",
      "CSS",
      "JavaScript",
    ],
  },
];
