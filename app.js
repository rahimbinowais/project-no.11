const slide = document.querySelectorAll('.hero-slide');
let currentIndex = 0;

function showNextSlide() {

    slides[currentIndex].classList.remove('active');


    currentIndex = (currentIndex + 1) % slides.length;


    slides[currentIndex].classList.add('active');
}


setInterval(showNextSlide, 5000);



const slides = document.querySelectorAll('.hero-slide');
let i = 0;
setInterval(() => {
    slides[i].classList.remove('active');
    if(i===5){
        i=0;
        return i;
    }
    else{
    i = (i + 1) % slide.length;
    }
    slides[i].classList.add('active');

}, 2500);
