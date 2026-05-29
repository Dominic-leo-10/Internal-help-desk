export type UserRole = 'admin' | 'employee';

export interface User {
  id: string;
  email: string;   // ✅ changed
  role: UserRole;
}

export type TicketCategory = 'IT' | 'HR' | 'Admin';
export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type TicketStatus = 'Open' | 'In Progress' | 'Resolved';

export interface TicketComment {
  id: string;
  author: string;
  text: string;
  date: Date;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  assignedTo?: string;
  createdBy: string;
  createdDate: Date;
  comments: TicketComment[];
}
