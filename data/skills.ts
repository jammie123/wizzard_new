export interface SkillCategory {
  id: string
  name: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: "technology",
    name: "Technologie",
    skills: [
      "JavaScript", "TypeScript", "React", "Vue.js", "Angular", "Node.js", "Python", "Java", "C#", "PHP",
      "SQL", "MongoDB", "PostgreSQL", "MySQL", "Redis", "Docker", "Kubernetes", "AWS", "Azure", "GCP",
      "Git", "GitHub", "GitLab", "CI/CD", "Jenkins", "Jira", "Confluence", "Figma", "Adobe Creative Suite",
      "HTML", "CSS", "Sass", "Less", "Webpack", "Vite", "npm", "yarn", "Linux", "Windows", "macOS",
      "REST API", "GraphQL", "Microservices", "Agile", "Scrum", "Kanban", "TDD", "BDD", "Unit Testing",
      "Integration Testing", "E2E Testing", "Jest", "Cypress", "Selenium", "Performance Testing",
      "Machine Learning", "Artificial Intelligence", "Data Science", "Big Data", "Hadoop", "Spark",
      "TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn",
      "Blockchain", "Cryptocurrency", "Smart Contracts", "Solidity", "Web3", "Ethereum",
      "Mobile Development", "React Native", "Flutter", "iOS", "Android", "Swift", "Kotlin",
      "DevOps", "Terraform", "Ansible", "Prometheus", "Grafana", "ELK Stack", "Splunk"
    ]
  },
  {
    id: "management",
    name: "Management",
    skills: [
      "Leadership", "Team Management", "Project Management", "Product Management", "Program Management",
      "Strategic Planning", "Business Development", "Change Management", "Risk Management", "Quality Management",
      "Process Improvement", "Lean Six Sigma", "Agile Management", "Scrum Master", "Product Owner",
      "Stakeholder Management", "Vendor Management", "Budget Management", "Resource Planning", "Capacity Planning",
      "Performance Management", "Talent Management", "HR Management", "Recruitment", "Training & Development",
      "Employee Relations", "Compensation & Benefits", "Organizational Development", "Corporate Strategy",
      "Mergers & Acquisitions", "Business Analysis", "Requirements Gathering", "Process Mapping", "Workflow Design",
      "Data Analysis", "Business Intelligence", "Reporting", "KPI Management", "Metrics & Analytics",
      "Customer Success", "Account Management", "Sales Management", "Marketing Management", "Brand Management",
      "Digital Marketing", "Content Strategy", "Social Media Management", "SEO/SEM", "Email Marketing"
    ]
  },
  {
    id: "science",
    name: "Věda",
    skills: [
      "Research & Development", "Laboratory Management", "Scientific Method", "Data Analysis", "Statistical Analysis",
      "Biochemistry", "Molecular Biology", "Genetics", "Microbiology", "Immunology", "Pharmacology", "Toxicology",
      "Chemistry", "Organic Chemistry", "Inorganic Chemistry", "Analytical Chemistry", "Physical Chemistry",
      "Physics", "Quantum Physics", "Thermodynamics", "Mechanics", "Electromagnetism", "Optics", "Acoustics",
      "Mathematics", "Calculus", "Linear Algebra", "Statistics", "Probability", "Numerical Analysis",
      "Computer Science", "Algorithms", "Data Structures", "Software Engineering", "Database Design",
      "Materials Science", "Nanotechnology", "Biotechnology", "Pharmaceuticals", "Medical Devices",
      "Clinical Research", "Regulatory Affairs", "Quality Assurance", "Good Laboratory Practice (GLP)",
      "Good Manufacturing Practice (GMP)", "FDA Regulations", "ISO Standards", "Patent Law", "Intellectual Property",
      "Scientific Writing", "Technical Documentation", "Grant Writing", "Peer Review", "Conference Presentations"
    ]
  },
  {
    id: "industry",
    name: "Průmysl",
    skills: [
      "Manufacturing", "Production Management", "Supply Chain Management", "Logistics", "Inventory Management",
      "Quality Control", "Six Sigma", "Lean Manufacturing", "Process Engineering", "Industrial Engineering",
      "Mechanical Engineering", "Electrical Engineering", "Chemical Engineering", "Civil Engineering",
      "Automation", "PLC Programming", "SCADA Systems", "HMI Design", "Industrial Robotics", "CNC Programming",
      "CAD/CAM", "SolidWorks", "AutoCAD", "3D Modeling", "Prototyping", "Rapid Prototyping", "3D Printing",
      "Welding", "Machining", "CNC Machining", "Metalworking", "Plastics Processing", "Injection Molding",
      "Packaging", "Food Processing", "Pharmaceutical Manufacturing", "Chemical Processing", "Petroleum Refining",
      "Energy Management", "Renewable Energy", "Solar Power", "Wind Energy", "Nuclear Energy", "Power Systems",
      "Environmental Engineering", "Waste Management", "Water Treatment", "Air Pollution Control", "Sustainability",
      "Safety Management", "Occupational Safety", "Hazard Analysis", "Risk Assessment", "Emergency Response",
      "Maintenance Management", "Preventive Maintenance", "Predictive Maintenance", "Reliability Engineering"
    ]
  },
  {
    id: "automotive",
    name: "Automobilový průmysl",
    skills: [
      "Automotive Engineering", "Vehicle Design", "Chassis Design", "Powertrain Engineering", "Engine Design",
      "Transmission Systems", "Suspension Systems", "Brake Systems", "Steering Systems", "Electrical Systems",
      "Automotive Electronics", "ECU Programming", "CAN Bus", "LIN Bus", "FlexRay", "Automotive Software",
      "Embedded Systems", "Real-time Systems", "Control Systems", "Automotive Testing", "Durability Testing",
      "Crash Testing", "NVH Analysis", "Thermal Management", "Aerodynamics", "CFD Analysis", "FEA Analysis",
      "Hybrid Vehicles", "Electric Vehicles", "Battery Technology", "Battery Management Systems", "Charging Systems",
      "Autonomous Driving", "ADAS", "Sensor Fusion", "Computer Vision", "Machine Learning", "AI in Automotive",
      "Connected Vehicles", "V2X Communication", "Telematics", "Infotainment Systems", "Navigation Systems",
      "Automotive Manufacturing", "Assembly Line", "Quality Assurance", "Supplier Management", "Cost Engineering",
      "Regulatory Compliance", "Euro Standards", "Safety Standards", "Emissions Testing", "Homologation",
      "Aftermarket", "Service Management", "Parts Management", "Warranty Management", "Customer Support"
    ]
  }
]

export const getAllSkills = (): string[] => {
  return skillCategories.flatMap(category => category.skills)
}

export const getSkillsByCategory = (categoryId: string): string[] => {
  const category = skillCategories.find(cat => cat.id === categoryId)
  return category ? category.skills : []
} 