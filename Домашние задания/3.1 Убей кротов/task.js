(() => {
  const deadCounter = document.getElementById('dead');
  const lostCounter = document.getElementById('lost');

  function getHole(index) {
    return document.getElementById(`hole${index}`);
  }

  function resetGame(message) {
    alert(message);
    deadCounter.textContent = '0';
    lostCounter.textContent = '0';
  }

  for (let i = 1; i <= 9; i += 1) {
    const hole = getHole(i);

    hole.onclick = function () {
      if (hole.classList.contains('hole_has-mole')) {
        deadCounter.textContent = Number(deadCounter.textContent) + 1;
        hole.classList.remove('hole_has-mole');
      } else {
        lostCounter.textContent = Number(lostCounter.textContent) + 1;
      }

      if (Number(deadCounter.textContent) === 10) {
        resetGame('Победа! Вы поймали 10 кротов.');
      } else if (Number(lostCounter.textContent) === 5) {
        resetGame('Вы проиграли: 5 промахов. Попробуйте ещё раз!');
      }
    };
  }
})();
