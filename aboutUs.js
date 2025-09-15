let title = document.getElementById('title');
let element = document.getElementById('element');
let stage = document.getElementById('stage');
let kpop3 = document.getElementById('kpop3');
let kpop4 = document.getElementById('kpop4');

window.addEventListener('scroll', () => {
    let value = window.scrollY;

    title.style.marginTop = value * 2.5 + 'px';
    elment.style.top = value * -1.5 + 'px';
    elment.style.left = value * 1.5 + 'px';
    kpop4.style.left = value * 1.5 + 'px';
    kpop3.style.left = value * -1.5 + 'px';
    stage.style.top = value * 1 + 'px';
});