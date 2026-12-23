import { calculateAverage } from "./modules/calculateAverage.js";
import { findTopStudent } from "./modules/findTopStudent.js";
import { filterFailed } from "./modules/filterFailed.js";
import { addLetterGrade } from "./modules/addLetterGrade.js";

const grades = [
    { name: "Макар", score: 85 },
    { name: "Денис", score: 92 },
    { name: "Анна", score: 78 },
    { name: "Даша", score: 88 },
    { name: "Студент_X", score: 45 }
];

const passScore = 60;

console.log("Средний балл группы:", calculateAverage(grades));
console.log("Лучший студент:", findTopStudent(grades));
console.log("Список должников:", filterFailed(grades, passScore));
console.log("Итоговый массив с буквенными оценками:");
console.log(addLetterGrade(grades));
