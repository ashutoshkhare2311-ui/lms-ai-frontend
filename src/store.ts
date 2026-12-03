import { create } from "zustand";
import { persist } from "zustand/middleware";

type Role = "Student" | "Instructor" | "Admin";
type State = { role: Role; name: string; dark: boolean; enrolled: string[]; toggleTheme:()=>void; setRole:(role:Role)=>void; toggleEnroll:(id:string)=>void };
export const useAppStore = create<State>()(persist((set)=>({
  role:"Student", name:"Ashutosh Sharma", dark:false, enrolled:["react","python"],
  toggleTheme:()=>set(s=>({dark:!s.dark})),
  setRole:(role)=>set({role}),
  toggleEnroll:(id)=>set(s=>({enrolled:s.enrolled.includes(id)?s.enrolled.filter(x=>x!==id):[...s.enrolled,id]}))
}), {name:"learnly-app"}));
