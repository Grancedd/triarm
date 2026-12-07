(function(){
var $=function(s){return document.querySelector(s)},bg=$('#bg'),nav=$('#nav'),lb=$('#lb');
if(bg)bg.onclick=function(){var o=nav.classList.toggle('on');bg.setAttribute('aria-expanded',o)};
document.addEventListener('click',function(e){var b=e.target.closest('[data-open]');
 if(b){var im=b.querySelector('img');lb.querySelector('img').src=im.currentSrc||im.src;lb.querySelector('p').textContent=b.dataset.cap||'';lb.classList.add('on');return}
 if(lb.classList.contains('on'))lb.classList.remove('on')});
document.addEventListener('keydown',function(e){if(e.key=='Escape')lb.classList.remove('on')});
var fm=$('#fm');if(fm)fm.onsubmit=function(e){e.preventDefault();var f=e.target;
 location.href='mailto:orenpoint@gmail.com?subject='+encodeURIComponent('Заявка с сайта ТРИАРМ')+'&body='+encodeURIComponent('Имя: '+f.n.value+'\nТелефон: '+f.p.value+'\n\n'+f.m.value)};
})();
