"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayPerson() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}
class Student extends Person {
    constructor(name, age, rollNo, course) {
        super(name, age);
        this.rollNo = rollNo;
        this.course = course;
    }
    attendClass() {
        console.log("Roll Number:", this.rollNo);
        console.log("Course:", this.course);
    }
}
class GraduateStudent extends Student {
    constructor(name, age, rollNo, course, researchTopic) {
        super(name, age, rollNo, course);
        this.researchTopic = researchTopic;
    }
    submitThesis() {
        console.log("Research Topic:", this.researchTopic);
        console.log("Thesis Submitted");
    }
    publishPaper() {
        console.log("Research Paper Published");
    }
}
const obj = new GraduateStudent("Madhura", 21, 101, "Engineering", "Artificial Intelligence");
// Method Calling
obj.displayPerson();
obj.attendClass();
obj.submitThesis();
obj.publishPaper();
