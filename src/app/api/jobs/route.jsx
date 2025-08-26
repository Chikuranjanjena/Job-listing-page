import { NextResponse } from "next/server";

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Gravity Labs",
    location: "Delhi",
    type: "Full-time",
    salary: "12–18 LPA",
    experience: "2–4 years",
    posted: "2 days ago",
    description:
      "Build beautiful UI with React and Next.js. Collaborate with design and backend teams. Write accessible, well-tested code and help shape our component library.",
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "DevSkiller",
    location: "Mumbai",
    type: "Full-time",
    salary: "15–22 LPA",
    experience: "3–6 years",
    posted: "5 days ago",
    description:
      "Design scalable Node.js services, craft PostgreSQL schemas, and build robust APIs. Bonus points for experience with queues and microservices.",
  },
  {
    id: 3,
    title: "Fullstack Engineer",
    company: "Nimbus",
    location: "Bengaluru",
    type: "Remote",
    salary: "18–28 LPA",
    experience: "4+ years",
    posted: "1 week ago",
    description:
      "Own features end-to-end across React, Next.js API routes, and databases. Strong product sense and curiosity are a must.",
  },
  {
  id: 4,
  title: "UI/UX Designer",
  company: "PixelWorks",
  location: "Pune",
  type: "Contract",
  salary: "8–12 LPA",
  experience: "1–3 years",
  posted: "3 days ago",
  description:
    "Work closely with developers and product managers to design intuitive interfaces. Create wireframes, prototypes, and user flows.",
},
{
  id: 5,
  title: "DevOps Engineer",
  company: "Cloudify",
  location: "Hyderabad",
  type: "Full-time",
  salary: "16–25 LPA",
  experience: "3–5 years",
  posted: "2 weeks ago",
  description:
    "Manage CI/CD pipelines, Kubernetes clusters, and cloud infrastructure. Ensure deployments are smooth and scalable.",
},
 {
    id: 7,
    title: "Mobile App Developer",
    company: "AppMakers",
    location: "Delhi",
    type: "Full-time",
    salary: "10–16 LPA",
    experience: "2–4 years",
    posted: "4 days ago",
    description:
      "Develop and maintain mobile apps using React Native. Collaborate with backend engineers and designers to deliver seamless user experiences.",
  },
  {
    id: 8,
    title: "Cybersecurity Analyst",
    company: "SecureNet",
    location: "Noida",
    type: "Full-time",
    salary: "14–20 LPA",
    experience: "2–5 years",
    posted: "1 week ago",
    description:
      "Monitor systems, detect threats, and implement security protocols to keep company infrastructure safe from attacks.",
  },
  {
    id: 9,
    title: "Cloud Architect",
    company: "SkyTech",
    location: "Bengaluru",
    type: "Full-time",
    salary: "25–40 LPA",
    experience: "6+ years",
    posted: "6 days ago",
    description:
      "Design and optimize large-scale cloud infrastructure solutions on AWS/Azure. Work with stakeholders to ensure scalability and cost-efficiency.",
  },
  {
    id: 10,
    title: "Product Manager",
    company: "NextGen Products",
    location: "Gurgaon",
    type: "Full-time",
    salary: "22–35 LPA",
    experience: "4–7 years",
    posted: "1 week ago",
    description:
      "Define product roadmaps, collaborate with engineering/design teams, and launch new features that solve real customer problems.",
  },

  {
    id: 11,
    title: "Product Manager",
    company: "NextGen Products",
    location: "Gurgaon",
    type: "Full-time",
    salary: "22–35 LPA",
    experience: "4–7 years",
    posted: "1 week ago",
    description:
      "Define product roadmaps, collaborate with engineering/design teams, and launch new features that solve real customer problems.",
  },
  {
    id: 12,
    title: "Backend Developer",
    company: "FinTechPro",
    location: "Chennai",
    type: "Full-time",
    salary: "12–18 LPA",
    experience: "2–5 years",
    posted: "3 days ago",
    description:
      "Work on payment gateways, microservices, and ensure secure transactions at scale in a high-growth fintech startup.",
  },
  {
    id: 13,
    title: "Frontend Developer",
    company: "EduTech",
    location: "Hyderabad",
    type: "Internship",
    salary: "3–5 LPA",
    experience: "Fresher",
    posted: "2 weeks ago",
    description:
      "Assist in building education platforms using React. Great opportunity for freshers looking to learn frontend best practices.",
  },
  {
    id: 14,
    title: "UI/UX Designer",
    company: "Designify",
    location: "Mumbai",
    type: "Full-time",
    salary: "10–15 LPA",
    experience: "2–4 years",
    posted: "5 days ago",
    description:
      "Create visually appealing user journeys, conduct user research, and improve usability of our consumer apps.",
  },
  {
    id: 15,
    title: "Data Scientist",
    company: "HealthAI",
    location: "Delhi",
    type: "Full-time",
    salary: "18–30 LPA",
    experience: "3–6 years",
    posted: "1 week ago",
    description:
      "Use ML models to predict patient outcomes, improve diagnostics, and work with health experts on innovative solutions.",
  },
  {
    id: 16,
    title: "DevOps Engineer",
    company: "StartX",
    location: "Pune",
    type: "Full-time",
    salary: "12–20 LPA",
    experience: "2–4 years",
    posted: "6 days ago",
    description:
      "Manage AWS deployments, monitoring tools, and help automate release cycles for SaaS products.",
  },

];

export async function GET() {
  return NextResponse.json(jobs);
}
