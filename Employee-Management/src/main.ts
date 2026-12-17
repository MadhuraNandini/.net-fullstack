
import { Employee } from "./models/Employee";

import Department from "./models/Department";

import Manager from "./models/Manager";

import { EmployeeService } from "./services/EmployeeService";
const employeeService = new EmployeeService();
const emp1 = new Employee(
    101,
    "Madhuri",
    "madhuri@gmail.com",
    22,
    "Developer",
    45000,
    "IT",
    "9876543210"
);

const emp2 = new Employee(
    102,
    "Srinivas",
    "srinivas@gmail.com",
    23,
    "Tester",
    40000,
    "Testing"
);


console.log("\n===== ADD EMPLOYEES =====");

employeeService.addEmployee(emp1);
employeeService.addEmployee(emp2);
employeeService.displayEmployees();


console.log("\n===== SEARCH EMPLOYEE =====");

const result = employeeService.searchEmployee(101);

if (result) {
    console.log(result.displayEmployee());
}

console.log("\n===== UPDATE SALARY =====");

employeeService.updateSalary(101, 55000);


employeeService.displayEmployees();


console.log("\n===== DEPARTMENT DETAILS =====");

const department = new Department(
    1,
    "Information Technology",
    "Hyderabad"
);

department.displayDepartment();


console.log("\n===== MANAGER DETAILS =====");

const manager = new Manager(
    201,
    "Ramesh",
    "ramesh@gmail.com",
    35,
    80000,
    "IT",
    10
);

manager.displayManager();

console.log("\n===== DELETE EMPLOYEE =====");

employeeService.deleteEmployee(102);


employeeService.displayEmployees();
