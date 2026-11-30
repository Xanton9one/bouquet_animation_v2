const bouquet = document.getElementById('bouquet');
const revealButton = document.getElementById('revealButton');
const hint = document.getElementById('hint');

let isOpen = false;

function showBouquet() {
  bouquet.classList.remove('is-open');
  void bouquet.offsetWidth;
  bouquet.classList.add('is-open');
  isOpen = true;

  revealButton.querySelector('span:last-child').textContent = 'Показать ещё раз';
  hint.textContent = 'Пусть этот букет напоминает тебе, что я тебя все еще люблю ♥';
}

revealButton.addEventListener('click', showBouquet);

window.addEventListener('load', () => {
  document.querySelector('.intro').animate(
    [
        { opacity: 0, transform: 'translateY(12px)' },
        { opacity: 1, transform: 'translateY(0)' }
    ],
    { duration: 900, easing: 'ease-out', fill: 'both' }
  );
});
