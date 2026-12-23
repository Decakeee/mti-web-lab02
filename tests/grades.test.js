import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { calculateAverage } from "../modules/calculateAverage.js";
import { findTopStudent } from "../modules/findTopStudent.js";
import { filterFailed } from "../modules/filterFailed.js";
import { addLetterGrade } from "../modules/addLetterGrade.js";

function group() {
    return [
        { name: "Макар", score: 85 },
        { name: "Денис", score: 92 },
        { name: "Анна", score: 78 },
        { name: "Даша", score: 88 },
        { name: "Студент_X", score: 45 }
    ];
}

test("Средний балл группы равен 77.6", () => {
    assert.equal(calculateAverage(group()), 77.6);
});

test("Для одного студента с нулём среднее равно нулю", () => {
    assert.equal(calculateAverage([{ name: "Иван", score: 0 }]), 0);
});

test("Лучший студент группы — Денис", () => {
    assert.equal(findTopStudent(group()), "Денис");
});

test("При равенстве максимальных баллов остаётся первый лидер", () => {
    const data = [
        { name: "Аня", score: 60 },
        { name: "Вера", score: 90 },
        { name: "Пётр", score: 90 }
    ];
    assert.equal(findTopStudent(data), "Вера");
});

test("При стандартном пороге должник только один", () => {
    assert.deepEqual(filterFailed(group()), ["Студент_X"]);
});

test("При пороге 60 студент с 59 баллами не сдал, с 60 и 61 сдал", () => {
    const data = [
        { name: "Иван", score: 59 },
        { name: "Анна", score: 60 },
        { name: "Даша", score: 61 }
    ];
    assert.deepEqual(filterFailed(data, 60), ["Иван"]);
});

test("Другой порог меняет список должников, сохраняя порядок имён", () => {
    assert.deepEqual(filterFailed(group(), 85), ["Анна", "Студент_X"]);
    assert.deepEqual(filterFailed(group(), 45), []);
});

test("Буквенные оценки исходной группы", () => {
    const result = addLetterGrade(group());
    assert.deepEqual(result.map(s => s.letter), ["B", "A", "B", "B", "C"]);
});

test("Границы буквенных оценок не зависят от проходного балла", () => {
    const data = [0, 59, 60, 74, 75, 89, 90, 100].map(score => ({ score }));
    addLetterGrade(data);
    assert.deepEqual(data.map(s => s.letter), ["C", "C", "C", "C", "B", "B", "A", "A"]);
});

test("Оценка записывается в исходный объект и обновляется при пересчёте", () => {
    const student = { name: "Денис", score: 92 };
    const data = [student];
    assert.equal(addLetterGrade(data), data);
    assert.deepEqual(student, { name: "Денис", score: 92, letter: "A" });
    student.score = 80;
    addLetterGrade(data);
    assert.equal(student.letter, "B");
});

test("Первые три функции не меняют исходные данные", () => {
    const data = group();
    calculateAverage(data);
    findTopStudent(data);
    filterFailed(data, 60);
    assert.deepEqual(data, group());
});

test("Пустая группа не имеет среднего и лидера, оба списка пусты", () => {
    assert.equal(calculateAverage([]), null);
    assert.equal(findTopStudent([]), null);
    assert.deepEqual(filterFailed([]), []);
    assert.deepEqual(addLetterGrade([]), []);
});

test("main.js выводит все четыре результата на исходных данных", () => {
    const main = fileURLToPath(new URL("../main.js", import.meta.url));
    const out = execFileSync(process.execPath, [main], { encoding: "utf8" });
    assert.match(out, /Средний балл группы: 77\.6/);
    assert.match(out, /Лучший студент: Денис/);
    assert.match(out, /Список должников: \[ 'Студент_X' \]/);
    const letters = ["B", "A", "B", "B", "C"];
    for (const [i, student] of group().entries()) {
        const row = `{ name: '${student.name}', score: ${student.score}, letter: '${letters[i]}' }`;
        assert.ok(out.includes(row));
    }
});
