document.addEventListener('DOMContentLoaded', function() {
  const book = document.getElementById('book');
  const pages = document.querySelectorAll('.page');
  const frontCover = document.querySelector('.front-cover');
  const backCover = document.querySelector('.back-cover');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  const startBtn = document.getElementById('startBtn');
  
  let currentPageIndex = 0;
  const totalElements = pages.length + 2; // páginas + portada + contraportada

  // Agregar transiciones suaves
  [frontCover, ...pages, backCover].forEach(element => {
    element.style.transition = 'transform 0.6s ease-in-out, z-index 0.6s';
  });
  
  // Inicializar estado
  resetBook();
  
  function resetBook() {
    // Configurar portada
    frontCover.style.transform = 'rotateY(0deg)';
    frontCover.style.zIndex = totalElements;
    frontCover.style.visibility = 'visible';
    
    // Configurar páginas
    pages.forEach((page, index) => {
      page.style.transform = 'rotateY(0deg)';
      page.style.zIndex = totalElements - (index + 1);
      page.style.visibility = 'visible';
    });
    
    // Configurar contraportada - inicialmente oculta
    backCover.style.transform = 'rotateY(0deg)';
    backCover.style.zIndex = 0;
    backCover.style.visibility = 'hidden';
    
    currentPageIndex = 0;
    updateButtons();
  }
  
  nextBtn.addEventListener('click', () => {
    if (currentPageIndex < totalElements - 1) {
      if (currentPageIndex === 0) {
        // Girar portada
        frontCover.style.transform = 'rotateY(-180deg)';
        frontCover.style.zIndex = 0;
      } else if (currentPageIndex < pages.length) {
        // Girar página actual
        const pageToTurn = pages[currentPageIndex - 1];
        pageToTurn.style.transform = 'rotateY(-180deg)';
        pageToTurn.style.zIndex = currentPageIndex;
      } else if (currentPageIndex === pages.length) {
        // Última página, mostrar contraportada
        const lastPage = pages[pages.length - 1];
        lastPage.style.transform = 'rotateY(-180deg)';
        lastPage.style.zIndex = currentPageIndex;
        // Hacer visible la contraportada
        backCover.style.visibility = 'visible';
        backCover.style.transform = 'rotateY(0deg)';
        backCover.style.zIndex = totalElements;
      }
      currentPageIndex++;
      updateButtons();
    }
  });
  
  prevBtn.addEventListener('click', () => {
    if (currentPageIndex > 0) {
      currentPageIndex--;
      if (currentPageIndex === 0) {
        // Volver a la portada
        frontCover.style.transform = 'rotateY(0deg)';
        frontCover.style.zIndex = totalElements;
        backCover.style.visibility = 'hidden';
      } else if (currentPageIndex < pages.length) {
        // Volver página anterior
        const pageToReturn = pages[currentPageIndex - 1];
        pageToReturn.style.transform = 'rotateY(0deg)';
        pageToReturn.style.zIndex = totalElements - currentPageIndex;
        // Ocultar contraportada si no estamos en la última página
        if (currentPageIndex < pages.length - 1) {
          backCover.style.visibility = 'hidden';
        }
      } else if (currentPageIndex === pages.length) {
        // Volver desde la contraportada
        const lastPage = pages[pages.length - 1];
        lastPage.style.transform = 'rotateY(0deg)';
        lastPage.style.zIndex = totalElements - pages.length;
        backCover.style.transform = 'rotateY(0deg)';
        backCover.style.zIndex = 0;
      }
      updateButtons();
    }
  });
  
  startBtn.addEventListener('click', resetBook);
  
  function updateButtons() {
    prevBtn.disabled = currentPageIndex === 0;
    nextBtn.disabled = currentPageIndex === totalElements - 1;
    startBtn.disabled = currentPageIndex === 0;
    
    // Mostrar/ocultar botones según la posición
    prevBtn.style.display = currentPageIndex === 0 ? 'none' : 'inline-block';
    nextBtn.style.display = currentPageIndex === totalElements - 1 ? 'none' : 'inline-block';
  }
});
