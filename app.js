const student = {
    id: 102,
    name: "Sara Khan",
    course: "Software Engineering",
    semester: 6
};

function getStudentInfo(student) {
    return {
        id: student.id,
        name: student.name,
        course: student.course,
        semester: student.semester
    };
}

function displayStudent(student) {
    console.log("================================");
    console.log("     STUDENT MANAGEMENT APP");
    console.log("================================");

    const info = getStudentInfo(student);

    console.log("Student ID: " + info.id);
    console.log("Student Name: " + info.name);
    console.log("Course: " + info.course);
    console.log("Semester: " + info.semester);

    console.log("================================");
    console.log("Application executed successfully!");
}

function getGrade(marks) {
    if (marks >= 80) return "A";
    if (marks >= 70) return "B";
    if (marks >= 60) return "C";
    if (marks >= 50) return "D";
    return "F";
}

if (require.main === module) {
    displayStudent(student);
}

module.exports = {
    getStudentInfo,
    displayStudent,
    getGrade
};