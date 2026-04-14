//  Делаем так, чтобы при клике на ответ он выделялся
const allOptions = document.querySelectorAll('.option');

allOptions.forEach(option => {
    option.addEventListener('click', function() {
        // Находим родительский вопрос
        const questionCard = this.closest('.question-card');
        
        // Убираем выделение у всех в этом вопросе
        questionCard.querySelectorAll('.option').forEach(opt => {
            opt.classList.remove('selected');
        });
        
        // Выделяем нажатый вариант
        this.classList.add('selected');
        
        // Отмечаем радиокнопку
        this.querySelector('input').checked = true;
    });
});

// Функция проверки теста
function checkTest() {
    // Правильные ответы
    const correctAnswers = {
        'q1': 'b', // Вопрос 1 - правильный ответ 'б'
        'q2': 'a', // Вопрос 2 - правильный ответ 'а'
        'q3': 'b', // Вопрос 3 - правильный ответ 'б'
        'q4': 'b', // Вопрос 4 - правильный ответ 'б'
        'q5': 'b'  // Вопрос 5 - правильный ответ 'б'
    };
    
    let score = 0;
    let resultHTML = '';
    
    // Проверяем 5 вопросов
    for(let i = 1; i <= 5; i++) {
        const questionName = 'q' + i;
        const selected = document.querySelector(`input[name="${questionName}"]:checked`);
        
        if(selected) {
            const userAnswer = selected.value;
            const isCorrect = userAnswer === correctAnswers[questionName];
            
            if(isCorrect) {
                score++;
                resultHTML += `<p style="color: green;">✓ Вопрос ${i}: Правильно!</p>`;
            } else {
                resultHTML += `<p style="color: red;">✗ Вопрос ${i}: Неправильно</p>`;
            }
        } else {
            resultHTML += `<p style="color: orange;">⏺ Вопрос ${i}: Не отвечено</p>`;
        }
    }
    
    // Показываем результат
    document.getElementById('score').innerHTML = 
        `Правильных ответов: ${score} из 5`;
    document.getElementById('answers').innerHTML = resultHTML;
    document.getElementById('result').style.display = 'block';
    
    // Прокручиваем к результатам
    document.getElementById('result').scrollIntoView();
}

//  Функция сброса теста
function resetTest() {
    // Снимаем выделение
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Снимаем выбор с кнопок
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.checked = false;
    });
    
    // Прячем результаты
    document.getElementById('result').style.display = 'none';
}