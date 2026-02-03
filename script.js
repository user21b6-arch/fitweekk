function showDay(day) {
    const content = document.getElementById("content");

    if (day === "monday") {
        content.innerHTML = `
            <h2>Понеделник – Гърди</h2>

            <h3>🏋️ Фитнес</h3>
            <ul>
                <li>Лежанка – 4 × 10</li>
                <li>Кофички – 3 × 8</li>
                <li>Флайс – 3 × 12</li>
            </ul>

            <h3>🍽️ Хранене</h3>
            <p><strong>Закуска:</strong> Овесени ядки + банан</p>
            <p><strong>Обяд:</strong> Пилешко филе + ориз</p>
            <p><strong>Вечеря:</strong> Яйца + салата</p>
        `;
    }

    if (day === "tuesday") {
        content.innerHTML = `
            <h2>Вторник – Гръб</h2>

            <h3>🏋️ Фитнес</h3>
            <ul>
                <li>Набирания – 4 × 6</li>
                <li>Гребане – 3 × 10</li>
                <li>Скрипец – 3 × 12</li>
            </ul>

            <h3>🍽️ Хранене</h3>
            <p><strong>Закуска:</strong> Кисело мляко + мед</p>
            <p><strong>Обяд:</strong> Риба + картофи</p>
            <p><strong>Вечеря:</strong> Извара + зеленчуци</p>
        `;
    }

    if (day === "wednesday") {
        content.innerHTML = `
            <h2>Сряда – Почивка</h2>

            <h3>😌 Възстановяване</h3>
            <p>Лека разходка и стречинг</p>

            <h3>🍽️ Хранене</h3>
            <p>Балансирана и лека храна</p>
        `;
    }
}
