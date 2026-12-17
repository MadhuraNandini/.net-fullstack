
import { LogClass } from "../decorators/LogClass";
import { Required } from "../decorators/Required";

export type EmployeeRole = "Developer" | "Tester" | "HR";

export interface EmployeeDetails {
    id: number;
    name: string;
    email: string;
    department: string;
}


export type EmployeeStatus = "Active" | "Inactive";


@LogClass
export class Employee {

    
    @Required
    id!: number;

    @Required
    name!: string;

    @Required
    email!: string;

    
    age: number;
    isActive: boolean;

    
    role: EmployeeRole;

   
    phone?: string;

    skills: string[];

    details: EmployeeDetails;

    salary: number;

    status: EmployeeStatus;

    constructor(
        id: number,
        name: string,
        email: string,
        age: number,
        role: EmployeeRole,
        salary: number,
        department: string,
        phone?: string
    ) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.age = age;
        this.role = role;
        this.salary = salary;
        this.phone = phone;

        this.isActive = true;
        this.skills = ["TypeScript", "JavaScript"];

        this.status = "Active";

        this.details = {
            id: id,
            name: name,
            email: email,
            department: department
        };
    }

    
    displayEmployee(): string {
        return `
        Employee ID: ${this.id}
        Name: ${this.name}
        Email: ${this.email}
        Age: ${this.age}
        Role: ${this.role}
        Salary: ${this.salary}
        Department: ${this.details.department}
        Status: ${this.status}
        `;
    }
}
