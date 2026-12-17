
import { Employee } from "./Employee";

export default class Manager extends Employee {

    teamSize: number;

    constructor(
        id: number,
        name: string,
        email: string,
        age: number,
        salary: number,
        department: string,
        teamSize: number
    ) {
        super(
            id,
            name,
            email,
            age,
            "HR",
            salary,
            department
        );

        this.teamSize = teamSize;
    }

    displayManager(): void {
        console.log("Manager Name:", this.name);
        console.log("Team Size:", this.teamSize);
        console.log("Department:", this.details.department);
    }
}
