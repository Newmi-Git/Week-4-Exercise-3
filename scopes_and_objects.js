
let globalCount = 0;


function demonstrateLocalScope() {
    let localCount = 5;
    
    console.log("Inside demonstrateLocalScope:");
    console.log("  localCount:", localCount);
    console.log("  globalCount:", globalCount);
  
}

function tryModifyVariables() {
    console.log("\nInside tryModifyVariables (before modifications):");
    console.log("  globalCount:", globalCount);
    
    globalCount = 20;
    
    let localCount = 99; 
    console.log("  New local localCount:", localCount);
    
    console.log("  globalCount after modification:", globalCount);
    }

function Student(name, age, grade) {
    this.name = name;
    this.age = age;
    this.grade = grade;
    
    this.introduce = function() {
        return `Hi, I'm ${this.name}, ${this.age} years old, in grade ${this.grade}.`;
    };
}

const student1 = new Student("Yaghya", 20, "11");
const student2 = new Student("Bob", 21, "12");
const student3 = new Student("Charlie", 19, "8");

const university = {
    name: "Tech University",
    location: "Cape Town",
    departments: ["Computer Science", "Engineering", "Arts"],
    stats: {
        founded: 1985,
        studentCount: 15000,
        ranking: {
        national: 12,
        global: 45
        }
    },
    contact: {
        email: "info@techuni.edu",
        phone: "555-199-9999"
    }
};

console.log("Scope Demonstration");
demonstrateLocalScope();
tryModifyVariables();
console.log("Global count after tryModifyVariables:", globalCount);

console.log("--- Student Instances ---");
console.log(student1.introduce());
console.log(student2.introduce());
console.log(student3.introduce());

console.log("--- Object Literal ---");
console.log(`University: ${university.name}`);
console.log(`National Ranking: ${university.stats.ranking.national}`);
console.log(`Contact Email: ${university.contact.email}`);