(function(){
  var tiles = [].slice.call(document.querySelectorAll('.t'));
  var z = 10;
  tiles.forEach(function(t){
    var ox = 0, oy = 0, sx = 0, sy = 0, lastX = 0, active = false, grip = t.querySelector('.grip');
    function apply(rot){ t.style.transform = 'translate3d('+ox+'px,'+oy+'px,0) rotate('+(rot||0)+'deg)'; }
    t._reset = function(){ ox = 0; oy = 0; t.classList.add('back'); apply(0); setTimeout(function(){ t.classList.remove('back'); }, 600); };
    grip.addEventListener('pointerdown', function(e){
      active = true; sx = e.clientX - ox; sy = e.clientY - oy; lastX = e.clientX;
      t.style.zIndex = ++z; t.classList.remove('back','rest'); t.classList.add('drag');
      grip.setPointerCapture(e.pointerId);
    });
    grip.addEventListener('pointermove', function(e){
      if(!active) return;
      ox = e.clientX - sx; oy = e.clientY - sy;
      var tilt = Math.max(-5, Math.min(5, (e.clientX - lastX) * 0.4)); lastX = e.clientX;
      apply(tilt);
    });
    function end(){
      if(!active) return; active = false;
      t.classList.remove('drag'); t.classList.add('rest'); apply(0);
      setTimeout(function(){ t.classList.remove('rest'); }, 320);
    }
    grip.addEventListener('pointerup', end);
    grip.addEventListener('pointercancel', end);
    grip.addEventListener('keydown', function(e){
      var s = 24, m = {ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,-s],ArrowDown:[0,s]}[e.key];
      if(m){ e.preventDefault(); ox += m[0]; oy += m[1]; t.style.zIndex = ++z; apply(0); }
    });
  });
  document.getElementById('reset').addEventListener('click', function(){ tiles.forEach(function(t){ t._reset(); }); });

  [].forEach.call(document.querySelectorAll('.thumb'), function(th){
    th.parentNode.addEventListener('pointermove', function(e){
      var r = th.getBoundingClientRect();
      th.style.setProperty('--x', ((e.clientX - r.left)/r.width - .5) * 22 + 'px');
      th.style.setProperty('--y', ((e.clientY - r.top)/r.height - .5) * 16 + 'px');
    });
    th.parentNode.addEventListener('pointerleave', function(){ th.style.setProperty('--x','0px'); th.style.setProperty('--y','0px'); });
  });
})();
