const nameBox = document.querySelector('.name');

const colorClasses = [
  'name--white',
  'name--red',
  'name--blue',
  'name--green',
  'name--yellow'
];

let currentIndex = 0;

function cycleColor() {
 
  nameBox.classList.remove(colorClasses[currentIndex]);


  currentIndex = (currentIndex + 1) % colorClasses.length;


  nameBox.classList.add(colorClasses[currentIndex]);
}


nameBox.addEventListener('click', cycleColor);


nameBox.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    cycleColor();
  }
});

//

const images = ['ekre-valituim-meeskandidaat-v0-v4rm9023whma1(1).jpg', '2.jpg', '33.jpg'];
const targetImage = document.querySelector('.image-container img');
let i = 1;

targetImage.addEventListener('click', () => {

    targetImage.style.opacity = '0';

    setTimeout(() => {

        targetImage.src = 'images/' + images[i];
        i = (i + 1) % images.length;

        targetImage.style.opacity = '1';

    }, 200);

});
