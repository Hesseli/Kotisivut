// Haetaan kaikki värilastut ja tallennetaan ne muuttujaan "colorChips"
const colorChips = document.querySelectorAll('.colorchips > div');

// Luodaan tyhjä taulukko nimeltä "colors" ja käydään läpi kaikki väripainikkeet sekä tallennetaan niiden taustavärit "colors"-taulukkoon
let colors = [];
colorChips.forEach(chip => {
  colors.push(getComputedStyle(chip, null).getPropertyValue("background-color"));
});

// Lisätään klikkaustapahtumat kaikille värilastuille, poistetaan "active" luokka kaikilta lastuilta sekä lisätään valittuun värilastuun "active" luokka
colorChips.forEach(chip => {
  chip.addEventListener('click', () => {
    colorChips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
  });
});

const colorChipsit = document.querySelectorAll('.colorchips > div');
const colorBtns = document.querySelectorAll('.color-btn');    
colorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
    const color = btn.getAttribute('data-color');
    const activeChip = document.querySelector('.colorchips > div.active');
        if (activeChip) {
          activeChip.style.backgroundColor = color;
          let hex = activeChip.querySelector('div.hex-code');
          if (!hex) {
            hex = document.createElement('div');
            hex.classList.add('color-code');
            activeChip.appendChild(hex);
          }
            hex.textContent = color;
        }
            colors = [];
            colorChips.forEach(chip => {
            colors.push(getComputedStyle(chip, null).getPropertyValue("background-color"));
            console.log('Koodi toimii')
        });
    });
});
// Palautetaan kaikki värilastut alkuperäiseen tilaan
function clearColorChips() {
    location.reload();
}