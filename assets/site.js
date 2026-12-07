document.querySelectorAll('[data-copy]').forEach(function(btn){
  btn.addEventListener('click',function(){
    var pre=btn.parentElement.querySelector('pre');
    var text=pre?pre.innerText:'';
    var done=function(){var o=btn.textContent;btn.textContent=btn.dataset.copied;setTimeout(function(){btn.textContent=o;},1600);};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){});}
    else{var t=document.createElement('textarea');t.value=text;document.body.appendChild(t);t.select();
      try{document.execCommand('copy');done();}catch(e){}document.body.removeChild(t);}
  });
});
