const test = require('node:test');
const assert = require('node:assert');

const { getStudentInfo } = require('./app');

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