export function filterFailed(data, passScore = 60) {
    const names = [];
    for (const student of data) {
        if (student.score < passScore) {
            names.push(student.name);
        }
    }

    return names;
}
