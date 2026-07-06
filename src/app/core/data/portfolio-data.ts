export interface NavLink {
  label: string;
  href: string;
}

export interface ExperienceEntry {
  company: string;
  location: string;
  role: string;
  start: string;
  end: string;
  responsibilities: string[];
  environment: string[];
  featured?: {
    name: string;
    description: string;
  };
}

export interface EducationEntry {
  degree: string;
  school: string;
  start: string;
  end: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export const personalInfo = {
  name: 'Alekya Kurapati',
  role: '.NET Developer',
  shortRole: 'Software Developer',
  tagline: 'Building scalable web applications with .NET, Angular, and Azure.',
  location: 'Urbandale, Iowa, USA',
  email: 'alekyak89@gmail.com',
  phone: '+1 217-953-5385',
  linkedin: 'https://www.linkedin.com/in/alekya-kurapati-81259b338/',
  // TODO(alekya): add your GitHub username once your profile is ready, then re-enable
  // the commented GitHub block in contact.component.html and footer.component.html.
  github: '',
  responseTime: 'I typically respond within 24 hours.',
  resumeFile: 'assets/alekya-kurapati-resume.pdf',
};

export const navLinks: NavLink[] = [
  { label: 'Home', href: 'home' },
  { label: 'About', href: 'about' },
  { label: 'Experience', href: 'experience' },
  { label: 'Skills', href: 'skills' },
  { label: 'Contact', href: 'contact' },
];

export const aboutStory = {
  paragraphs: [
    "I'm a full-stack developer who builds the backend systems and interfaces that keep real-world operations running — currently that means shipping software at Corteva Agriscience, and before that, cutting my teeth across TCS and Capgemini in Hyderabad. My stack of choice is .NET and Angular, backed by SQL Server and deployed through Azure, but what actually keeps me at the keyboard is the problem-solving, not the syntax.",
    "The clearest example of that is OneShip, the system I work on today: it coordinates worldwide seed shipments for Corteva, using FedEx as the primary carrier. That sounds simple until you sit with the actual problem — every shipment has to be checked against country-specific restrictions, sample requirements, and recipient eligibility before it can move. Shipments get consolidated, labeled, and documented, then tracked through sent, received, and exception states like damage. It's a genuinely hard domain problem wrapped in a software problem, and getting it live took months of sustained, 80-hour-week effort. It's live now, and it still throws new edge cases at me daily — which, honestly, is exactly the kind of work I want.",
    "I care about clean code and scalable architecture because I've felt the cost of the alternative — brittle systems that break under real-world pressure. I lean on AI-assisted development to move faster and think more clearly about tradeoffs, not to skip understanding the problem. And I'm continuously picking up new tools and techniques, because the moment I stop learning is the moment I stop being useful on a team.",
    "What I bring to a team is reliability under pressure, a genuine curiosity about how things work end-to-end, and the willingness to sit inside a messy domain problem until it's actually solved — not just patched. Looking ahead, I want to keep deepening my backend and cloud architecture skills while staying hands-on with UI, because the best products I've worked on needed both done well.",
  ],
  strengths: [
    'Clean, maintainable code across the full stack',
    'Scalable architecture with .NET, Angular, and Azure',
    'Comfortable owning complex, rules-heavy domain logic',
    'Continuously learning new tools and technologies',
    'Applying AI-assisted workflows to move faster without cutting corners',
  ],
};

export const experiences: ExperienceEntry[] = [
  {
    company: 'Corteva Agriscience',
    location: 'United States',
    role: '.NET Developer',
    start: 'Feb 2025',
    end: 'Present',
    responsibilities: [
      'Design, develop, and maintain backend application components using C# and .NET 10.',
      'Develop frontend components using Angular 18 in accordance with defined application requirements.',
      'Implement Azure WebJobs to support background processing and automated system tasks.',
      'Integrate third-party APIs to support document processing and data exchange.',
      'Utilize .NET libraries, including BarcodeLib, GemBox.Spreadsheet, and iTextSharp for document generation and processing.',
      'Implement scalable background services using Microsoft.Extensions.Hosting and caching mechanisms.',
      'Perform unit and integration testing to ensure application functionality and reliability.',
      'Debug and resolve application issues related to performance, WebJob execution, and system stability.',
      'Participate in Agile ceremonies including sprint planning, daily stand-ups, and code reviews.',
      'Document technical workflows, deployment steps, and application functionality.',
    ],
    environment: ['C#', '.NET 10', 'ASP.NET Core', 'Angular 18', 'Azure WebJobs', 'BarcodeLib', 'GemBox.Spreadsheet', 'iTextSharp', 'SQL Server', 'Git', 'Microsoft Azure', 'Visual Studio'],
    featured: {
      name: 'OneShip — Global Seed Shipment Platform',
      description:
        "OneShip coordinates worldwide seed shipments for Corteva using FedEx as the primary carrier, going far beyond domestic logistics. Every shipment is evaluated against destination-country restrictions and sample requirements, routed to the correct recipient, and paired with the right documents and labels. Shipments are consolidated into larger combined shipments, then tracked through sent, received, and exception states such as damage. Getting the system live took sustained, high-intensity effort — including stretches of 80+ hour weeks — and it now runs in production while continuing to surface new edge cases to solve.",
    },
  },
  {
    company: 'Tata Consultancy Services (TCS)',
    location: 'Hyderabad, India',
    role: '.NET Developer',
    start: 'Aug 2021',
    end: 'Aug 2022',
    responsibilities: [
      'Developed web applications using .NET Core, ASP.NET MVC, and Angular 8.',
      'Implemented data access logic using Entity Framework and SQL Server.',
      'Supported CI/CD pipelines using Azure DevOps.',
      'Conducted unit testing using xUnit and frontend testing using Jasmine.',
      'Collaborated with QA teams to resolve defects and improve application quality.',
      'Implemented authentication and authorization using ASP.NET Identity.',
      'Optimized application performance through code refactoring and database tuning.',
      'Participated in Agile/Scrum development processes.',
    ],
    environment: ['.NET Core', 'ASP.NET MVC', 'Angular 8', 'Entity Framework', 'SQL Server', 'Azure DevOps', 'Git', 'Visual Studio', 'VS Code'],
  },
  {
    company: 'Capgemini',
    location: 'Hyderabad, India',
    role: 'Software Engineering Intern',
    start: 'May 2020',
    end: 'Jan 2021',
    responsibilities: [
      'Assisted in development and maintenance of .NET-based applications.',
      'Supported debugging, testing, and enhancement of existing software modules.',
      'Participated in Agile sprint meetings and development activities.',
      'Collaborated with senior developers to implement application features.',
      'Learned and applied software development best practices.',
      'Adapted to a fast-paced and dynamic work environment, maintaining flexibility and professionalism.',
      'Worked in an Agile/Scrum development process, effectively handling work in sprints and participating in stand-ups and sprint planning sessions.',
    ],
    environment: ['.NET Framework', 'C#', 'ASP.NET', 'SQL Server', 'Visual Studio', 'Git', 'Agile/Scrum'],
  },
];

export const education: EducationEntry[] = [
  {
    degree: 'Master of Science in Management Information Systems',
    school: 'University of Illinois Springfield, U.S.A',
    start: 'Fall 2022',
    end: 'Spring 2023',
  },
];

export const skillCategories: SkillCategory[] = [
  { name: 'Programming Languages', skills: ['C#', 'JavaScript', 'TypeScript'] },
  { name: 'Backend', skills: ['.NET Framework', '.NET Core', 'ASP.NET MVC', 'ASP.NET Core', 'Entity Framework'] },
  { name: 'Frontend', skills: ['Angular (8, 14, 16, 18)', 'HTML', 'CSS'] },
  { name: 'Databases', skills: ['SQL Server'] },
  { name: 'Cloud & DevOps', skills: ['Microsoft Azure', 'Azure DevOps', 'CI/CD Pipelines', 'Azure WebJobs'] },
  { name: 'Testing', skills: ['xUnit', 'Jasmine'] },
  { name: 'Version Control', skills: ['Git'] },
  { name: 'Tools', skills: ['Visual Studio', 'Visual Studio Code', 'Azure Data Studio'] },
];
