const student = {
    id: 102,
    name: "Sara Khan",
    course: "Computer Science",
    semester: 6
};

function getStudentInfo(student) {
    return {
        id: student.id + 1,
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

if (require.main === module) {
    displayStudent(student);
}

module.exports = {
    getStudentInfo,
    displayStudent
};