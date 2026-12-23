export function findTopStudent(data) {
    if (data.length === 0) {
        return null;
    }

    // При равных баллах сохраняем первого из лучших.
    let best = data[0];
    for (let i = 1; i < data.length; i++) {
        if (data[i].score > best.score) {
            best = data[i];
        }
    }

    return best.name;
}
