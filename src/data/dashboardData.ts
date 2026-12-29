export interface Project {
  id: number;
  name: string;
  description: string;
  progress: number; 
  status: 'In Progress' | 'Review' | 'Completed';
  dueDate: string;
  teamMembers: number;
}


export const projects: Project[] = [
  {
    id: 1,
    name: "Website Redesign",
    description: "Redesigning the company website",
    progress: 75,
    status: "In Progress",
    dueDate: "Jan 15, 2027",
    teamMembers: 4
  },
  {
    id: 2,
    name: "Mobile Application",
    description: "Building a mobile application",
    progress: 45,
    status: "In Progress",
    dueDate: "Jan 20, 2027",
    teamMembers: 6
  },
  {
    id: 3,
    name: "Marketing Campaign",
    description: "Launching a new marketing campaign",
    progress: 90,
    status: "Review",
    dueDate: "Jan 10, 2027",
    teamMembers: 3
  },
  {
    id: 4,
    name: "Admin Dashboard",
    description: "Creating an internal admin dashboard",
    progress: 100,
    status: "Completed",
    dueDate: "Jan 05, 2027",
    teamMembers: 5
  },
  {
  id: 5,
  name: "E-commerce Platform",
  description: "Building an online shopping platform",
  progress: 60,
  status: "In Progress",
  dueDate: "Feb 10, 2027",
  teamMembers: 7
}
];


export const activities = [
  {
    id: 1,
    user: "Rahul",
    action: "completed a task in",
    project: "Website Redesign",
    time: "10 minutes ago"
  },
  {
    id: 2,
    user: "Priya",
    action: "created a new project",
    project: "Mobile Application",
    time: "1 hour ago"
  },
  {
    id: 3,
    user: "Amit",
    action: "updated the progress of",
    project: "Marketing Campaign",
    time: "3 hours ago"
  }
];