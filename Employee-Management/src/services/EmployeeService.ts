
import { Employee } from "../models/Employee";
import { LogMethod } from "../decorators/LogMethod";

export class EmployeeService {

    private employees: Employee[] = [];

    @LogMethod
    addEmployee(employee: Employee): void {

        this.employees.push(employee);

        console.log(
            `${employee.name} added successfully!`
        );
    }

    displayEmployees(): void {

        console.log("\n===== EMPLOYEE LIST =====");

        this.employees.forEach((employee: Employee) => {
            console.log(employee.displayEmployee());
        });
    }

  
    searchEmployee(id: number): Employee | undefined {

        return this.employees.find(
            (employee: Employee) => employee.id === id
        );
    }

   
    @LogMethod
    updateSalary(id: number, newSalary: number): void {

        const employee = this.searchEmployee(id);

        if (employee) {

            employee.salary = newSalary;

            console.log(
                `Salary updated for ${employee.name}`
            );

        } else {

            console.log("Employee not found!");
        }
    }

  
    deleteEmployee(id: number): void {

        const index = this.employees.findIndex(
            (employee: Employee) => employee.id === id
        );

        if (index !== -1) {

            const deletedEmployee = this.employees.splice(index, 1);

            console.log(
                `${deletedEmployee[0].name} deleted successfully!`
            );

        } else {

            console.log("Employee not found!");
        }
    }
}
