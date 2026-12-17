
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    displayPerson(): void {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

class Student extends Person {
    rollNo: number;
    course: string;

    constructor(
        name: string,
        age: number,
        rollNo: number,
        course: string
    ) {
        super(name, age);
        this.rollNo = rollNo;
        this.course = course;
    }

    attendClass(): void {
        console.log("Roll Number:", this.rollNo);
        console.log("Course:", this.course);
    }
}

class GraduateStudent extends Student {
    researchTopic: string;

    constructor(
        name: string,
        age: number,
        rollNo: number,
        course: string,
        researchTopic: string
    ) {
        super(name, age, rollNo, course);
        this.researchTopic = researchTopic;
    }

    submitThesis(): void {
        console.log("Research Topic:", this.researchTopic);
        console.log("Thesis Submitted");
    }

    publishPaper(): void {
        console.log("Research Paper Published");
    }
}


const obj = new GraduateStudent(
    "Madhura",
    21,
    101,
    "Engineering",
    "Artificial Intelligence"
);

// Method Calling
obj.displayPerson();
obj.attendClass();
obj.submitThesis();
obj.publishPaper();

export {};
