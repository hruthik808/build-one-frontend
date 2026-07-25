import axios from 'axios';

export const client = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080' });
client.interceptors.request.use((config) => { const token = localStorage.getItem('jwt'); if (token) config.headers.Authorization = `Bearer ${token}`; return config; });
const data = <T>(request: Promise<{ data: T }>) => request.then((response) => response.data);

export type Project = { id?: number; projectName?: string; clientName?: string; location?: string; budget?: number; status?: string };
export type Employee = { id?: number; name: string; email: string; department: string; salary?: number; project?: Project };
export type Task = { id?: number; taskName?: string; description?: string; priority?: 'LOW'|'MEDIUM'|'HIGH'; status?: 'TODO'|'IN_PROGRESS'|'COMPLETED'; dueDate?: string; assignedEmployee?: Employee; project?: Project };
export type Document = { id?: number; fileName?: string; fileType?: string; filePath?: string; project?: Project };
export type Dashboard = { totalProjects?: number; totalEmployees?: number; completedProjects?: number; ongoingProjects?: number; totalDocuments?: number; totalBudget?: number };
export type AuditLog = { id?: number; action?: string; username?: string; details?: string; timestamp?: string };
export type Page<T> = { content: T[]; totalElements: number; totalPages: number; number: number };

export const api = {
  login: (values: {email: string; password: string}) => data<string>(client.post('/api/auth/login', values)),
  register: (values: {name: string; email: string; password: string; role: 'ADMIN'|'MANAGER'|'EMPLOYEE'|'ENGINEER'|'CONTRACTOR'}) => data<string>(client.post('/api/auth/register', values)),
  dashboard: () => data<Dashboard>(client.get('/dashboard')),
  employees: () => data<Page<Employee>>(client.get('/employees', {params:{page:0,size:100}})), createEmployee:(v:Employee)=>data<Employee>(client.post('/employees',v)), updateEmployee:(id:number,v:Employee)=>data<Employee>(client.put(`/employees/${id}`,v)), deleteEmployee:(id:number)=>client.delete(`/employees/${id}`),
  projects:()=>data<Project[]>(client.get('/projects')), createProject:(v:Project)=>data<Project>(client.post('/projects',v)), updateProject:(id:number,v:Project)=>data<Project>(client.put(`/projects/${id}`,v)), deleteProject:(id:number)=>client.delete(`/projects/${id}`),
  tasks:()=>data<Task[]>(client.get('/tasks')), tasksByProject:(id:number)=>data<Task[]>(client.get(`/tasks/project/${id}`)), tasksByEmployee:(id:number)=>data<Task[]>(client.get(`/tasks/employee/${id}`)), createTask:(v:Task)=>data<Task>(client.post('/tasks',v)), updateTask:(id:number,v:Task)=>data<Task>(client.put(`/tasks/${id}`,v)), deleteTask:(id:number)=>client.delete(`/tasks/${id}`),
  documents:(projectId:number)=>data<Document[]>(client.get(`/documents/project/${projectId}`)), upload:(projectId:number,file:File,onProgress?:(percent:number)=>void)=>{const form=new FormData();form.append('file',file);return data<Document>(client.post(`/documents/upload/${projectId}`,form,{onUploadProgress:e=>onProgress?.(e.total?Math.round((e.loaded*100)/e.total):0)}));}, download:(id:number)=>client.get(`/documents/download/${id}`,{responseType:'blob'}), deleteDocument:(id:number)=>client.delete(`/documents/${id}`),
  reports:{department:()=>data<Record<string,unknown>[]>(client.get('/reports/employees/department')),status:()=>data<Record<string,unknown>[]>(client.get('/reports/projects/status')),employeeCount:()=>data<Record<string,unknown>[]>(client.get('/reports/project-employee-count')),progress:()=>data<Record<string,unknown>[]>(client.get('/reports/project-progress'))}, audit:()=>data<AuditLog[]>(client.get('/audit'))
};
