Attempting to perform the InitializeDefaultDrives operation on the 'FileSystem' provider failed.

(function(){
  var d = document.documentElement;
  d.classList.add('js');
  var q = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  if(!q || !q.matches) d.classList.add('motion');
  /* si el script principal no llega a ejecutarse, se muestra todo sin animación */
  setTimeout(function(){ if(d.getAttribute('data-rv') !== 'ready') d.classList.remove('motion'); }, 3500);
})();

