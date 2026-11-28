// Координаты центра (Кострома, мкр. Давыдовский-3, 28)
const CENTER = [57.742121, 41.006233];

const employees = [
  { name: "Петрова Анна Сергеевна", role: "Заведующая отделением", birth: "07.11.1990", address: "мкр. Давыдовский-3, 28", lat: 57.742121, lng: 41.006233 },
  { name: "Волкова Елена Андреевна", role: "Сотрудник кассы", birth: "18.04.1995", address: "мкр. Давыдовский-3, 28", lat: 57.742140, lng: 41.006250 },
  { name: "Сидоров Алексей Петрович", role: "Операционист", birth: "25.06.1988", address: "мкр. Давыдовский-3, 28", lat: 57.742100, lng: 41.006200 },
  { name: "Кузнецова Мария Владимировна", role: "Операционист", birth: "14.02.1992", address: "мкр. Давыдовский-3, 28", lat: 57.742150, lng: 41.006180 },
  { name: "Смирнов Дмитрий Олегович", role: "Операционист", birth: "30.09.1983", address: "мкр. Давыдовский-3, 28", lat: 57.742090, lng: 41.006270 },
  { name: "Морозов Сергей Николаевич", role: "Сотрудник кассы", birth: "02.12.1987", address: "мкр. Давыдовский-3, 28", lat: 57.742180, lng: 41.006300 },
  { name: "Зайцева Ольга Игоревна", role: "Сотрудник кассы", birth: "21.07.1991", address: "мкр. Давыдовский-3, 28", lat: 57.742070, lng: 41.006150 },
  { name: "Белова Наталья Сергеевна", role: "Операционист", birth: "05.09.1993", address: "мкр. Давыдовский-3, 28", lat: 57.742200, lng: 41.006100 },
  { name: "Орлов Виктор Павлович", role: "Сотрудник службы безопасности", birth: "11.01.1986", address: "мкр. Давыдовский-3, 28", lat: 57.742050, lng: 41.006320 }
];

// Ждем загрузки API Яндекс.Карт
ymaps.ready(init);

function init() {
    // Создаем карту
    const myMap = new ymaps.Map("map", {
        center: CENTER,
        zoom: 18,
        controls: ['zoomControl']
    }, {
        searchControlProvider: 'yandex#none'
    });

    // Добавляем желтую метку отделения банка
    const officePlacemark = new ymaps.Placemark(CENTER, {
        hintContent: 'Отделение банка',
        balloonContent: '<b>Отделение банка</b><br>мкр. Давыдовский-3, 28'
    }, {
        preset: 'islands#yellowIcon'
    });
    myMap.geoObjects.add(officePlacemark);

    const list = document.getElementById('list');
    const countEl = document.getElementById('count');
    if (countEl) countEl.textContent = employees.length;

    // Проходим по всем сотрудникам и добавляем красные метки
    employees.forEach((emp) => {
        const coords = [emp.lat, emp.lng];

        const placemark = new ymaps.Placemark(coords, {
            hintContent: emp.name,
            balloonContent: `
                <b>${emp.name}</b><br>
                <span style="color:#8a93a6">${emp.role}</span><br>
                <span style="color:#8a93a6">Дата рождения: ${emp.birth}</span><br>
                <span style="color:#8a93a6">Адрес: ${emp.address}</span>
            `
        }, {
            iconLayout: 'default#imageWithContent',
            iconImageHref: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"><circle cx="9" cy="9" r="9" fill="%23ff2d2d" stroke="white" stroke-width="2"/></svg>',
            iconImageSize: [18, 18],
            iconImageOffset: [-9, -9],
            iconContentOffset: [0, 0]
        });

        myMap.geoObjects.add(placemark);

        // Добавляем в левый список
        if (list) {
            const li = document.createElement('li');
            li.innerHTML = `<b>${emp.name}</b><span>${emp.role} · ${emp.address}</span>`;
            li.addEventListener('click', () => {
                myMap.setCenter(coords, 19);
                placemark.balloon.open();
            });
            list.appendChild(li);
        }
    });
}
