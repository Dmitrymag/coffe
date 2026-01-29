

let names=prompt('Как к вам обращаться?');
let titleText = 'Привет,' +names+'! Добро пожаловать на сайт группы отелей Selly Hotels!'
let promoTitle = document.getElementById('promoTitle'); // получаем заголовок страницы

promoTitle.innerText = titleText;                       // заменяем текст в заголовке