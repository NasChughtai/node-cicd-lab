const { getStudentInfo, getGrade } = require('./app');
const test = require('node:test');
const assert = require('node:assert');

const { getStudentInfo } = require('./app');


test('Grade A for 80 and above', () => {
    assert.strictEqual(getGrade(80), 'A');
    assert.strictEqual(getGrade(90), 'A');
});

test('Grade B for 70 to 79', () => {
    assert.strictEqual(getGrade(79), 'B');
    assert.strictEqual(getGrade(75), 'B');
});

test('Grade C for 60 to 69', () => {
    assert.strictEqual(getGrade(65), 'C');
});

test('Grade D for 50 to 59', () => {
    assert.strictEqual(getGrade(55), 'D');
});

test('Grade F below 50', () => {
    assert.strictEqual(getGrade(49), 'F');
});



test('Student ID should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };
    const result = getStudentInfo(student);
    assert.strictEqual(result.id, 102);
});

test('Student name should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };
    const result = getStudentInfo(student);
    assert.strictEqual(result.name, 'Sara Khan');
});

test('Student course should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };
    const result = getStudentInfo(student);
    assert.strictEqual(result.course, 'Computer Science');
});

test('Student semester should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };
    const result = getStudentInfo(student);
    assert.strictEqual(result.semester, 6);


});