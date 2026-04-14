const allOptions = document.querySelectorAll('.option');
allOptions.forEach(option => {
    option.addEventListener('click', function(){
        const questionCard = this.closest('.question-card');
        questionCard.querySelectorAll('.option').forEach(opt => {
            opt.classList.remove('selected');
        });
        this.classList.add('selected');
        this.querySelector('input').checked=true;
    });
});
function checkTest(){
    const correctAnswers = {
        'q1' : 'b',
        'q2' : 'a',
        'q3' : 'b',
        'q4' : 'b',
        'q5' : 'c'
    };
    let score = 0;
    let resultHTML = '';
    for(let i = 1; i<=5; i++) {
        const questionName = 'q' + i;
        const selected = document.querySelector(`input[name="${questionName}"]:checked`);
        if (selected) {
            const userAnswer = selected.value;
            const isCorrect = userAnswer === correctAnswers[questionName];
            if (isCorrect) {
                score++;
                resultHTML += `<p style="color: green;">✓ Вопрос ${i}: Правильно!</p>`;
            } else {
                resultHTML += `<p style="color: red;">✗ Вопрос ${i}: Неправильно</p>`;
            }
        } else {
            resultHTML +=`<p style="color: orange;">⏺ Вопрос ${i}: Не отвечено</p>`;
        }
    }
    document.getElementById('score').innerHTML = 
        `Правильных ответов: ${score} из 5`;
    document.getElementById('answers').innerHTML = resultHTML;
    document.getElementById('result').style.display = 'block';
    document.getElementById('result').scrollIntoView();
}

function resetTest() {
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected');
    });
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.checked = false;
    });
    document.getElementById('result').style.display = 'none';
}