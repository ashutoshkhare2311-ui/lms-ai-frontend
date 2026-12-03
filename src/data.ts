export type Course = {
  id: string; title: string; category: string; level: string; instructor: string;
  duration: string; lessons: number; rating: number; students: string; progress?: number;
  color: string; icon: string; description: string; nextLesson: string;
};
export const courses: Course[] = [
  { id:"react", title:"Complete React Developer", category:"Development", level:"Intermediate", instructor:"Sarah Johnson", duration:"18h 20m", lessons:42, rating:4.9, students:"2.4k", progress:68, color:"violet", icon:"⚛️", description:"Build modern, production-ready interfaces with React, hooks, routing and state management.", nextLesson:"React Query & Server State" },
  { id:"python", title:"Python for Everybody", category:"Development", level:"Beginner", instructor:"David Miller", duration:"12h 10m", lessons:36, rating:4.8, students:"1.8k", progress:34, color:"amber", icon:"🐍", description:"Learn Python fundamentals, data structures and practical problem solving.", nextLesson:"Working with Functions" },
  { id:"uiux", title:"UI/UX Design Fundamentals", category:"Design", level:"Beginner", instructor:"Olivia Chen", duration:"9h 45m", lessons:28, rating:4.9, students:"980", color:"pink", icon:"🎨", description:"Understand user research, wireframing, visual hierarchy and prototyping.", nextLesson:"Building a Design System" },
  { id:"data", title:"Data Analytics with SQL", category:"Data", level:"Intermediate", instructor:"Marcus Lee", duration:"15h 30m", lessons:31, rating:4.7, students:"1.2k", color:"blue", icon:"📊", description:"Query, clean and analyze datasets using practical SQL techniques.", nextLesson:"Joins and Aggregations" },
  { id:"node", title:"Node.js & Express Masterclass", category:"Development", level:"Advanced", instructor:"James Wilson", duration:"21h 05m", lessons:48, rating:4.8, students:"1.5k", color:"green", icon:"🟢", description:"Design REST APIs, middleware, authentication and scalable backend services.", nextLesson:"Express Middleware" },
  { id:"product", title:"Product Thinking Essentials", category:"Business", level:"Beginner", instructor:"Priya Kapoor", duration:"6h 40m", lessons:19, rating:4.6, students:"760", color:"orange", icon:"💡", description:"Turn customer problems into clear product opportunities and roadmaps.", nextLesson:"Writing Better User Stories" }
];
export const initialMessages = [
  { role:"assistant", text:"Hi Ashutosh! I'm your course AI tutor. Ask me anything about the React lessons. I'll help explain concepts and point you to relevant material." }
];
