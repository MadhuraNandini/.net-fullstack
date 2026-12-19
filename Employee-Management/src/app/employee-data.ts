
export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
  salary: number;
}

export const EMPLOYEES: Employee[] = [
  {
    id: 1,
    name: 'Ravi Kumar',
    email: 'ravi@gmail.com',
    department: 'IT',
    designation: 'Developer',
    salary: 35000
  },
  {
    id: 2,
    name: 'Priya Sharma',
    email: 'priya@gmail.com',
    department: 'HR',
    designation: 'HR Executive',
    salary: 30000
  },
  {
    id: 3,
    name: 'Arjun Reddy',
    email: 'arjun@gmail.com',
    department: 'Finance',
    designation: 'Accountant',
    salary: 32000
  },
  {
    id: 4,
    name: 'Sneha',
    email: 'sneha@gmail.com',
    department: 'IT',
    designation: 'Tester',
    salary: 28000
  },
  {
    id: 5,
    name: 'Kiran',
    email: 'kiran@gmail.com',
    department: 'Marketing',
    designation: 'Marketing Executive',
    salary: 31000
  }
];
