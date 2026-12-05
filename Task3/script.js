const menu=document.getElementById('menu');
const navlinks=document.querySelector('.navlinks');
menu.addEventListener('click',()=>{
    navlinks.classList.toggle('show');
})