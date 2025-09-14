document.addEventListener('DOMContentLoaded', function() {
  const book = document.getElementById('book');
  const pages = document.querySelectorAll('.page');
  const frontCover = document.querySelector('.front-cover');
  const backCover = document.querySelector('.back-cover');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  let currentPageIndex = 0;
  const totalPages = pages.length;
  
  // Inicializar estado
  updateButtons();
  positionElements();
  
  function positionElements() {
    frontCover.style.transform="rotateY(0deg)";
    frontCover.style.zIndex=totalPages + 3;
    frontCover.style.left = '0';
    
    pages.forEach((page, index) => {
      page.style.transform = 'rotateY(0deg)'; // Páginas visibles inicialmente
      page.style.zIndex = totalPages - index;
      page.style.left = '9rem';
    });

    backCover.style.transform = 'rotateY(180deg)';
    backCover.style.zIndex = currentPageIndex + 2;
    backCover.style.left = '9rem';
  }
  
  nextBtn.addEventListener('click', () => {
    if (currentPageIndex <= totalPages) {
      if (currentPageIndex === 0) {
        // Primera página - girar portada
        frontCover.style.transform = 'rotateY(-180deg)';
        frontCover.style.zIndex = 1;
      } else if (currentPageIndex < totalPages) {
        const currentPage = pages[currentPageIndex - 1];
        currentPage.style.transform = 'rotateY(-180deg)';
        currentPage.style.zIndex = totalPages - currentPageIndex;
      } else if (currentPageIndex=== pages.length){
        pages[currentPage + 1].style.transform = 'rotateY(-180deg)';
        pages[currentPage + 1].style.zIndex = 1;
      }
      currentPageIndex++;
      updateButtons();
    }
  });
  prevBtn.addEventListener('click', () => {
    if (currentPageIndex > 0) {
      currentPageIndex--;
      
      if (currentPageIndex === 0) {
        // Restaurar portada frontal
        frontCover.style.transform = 'rotateY(0deg)';
        frontCover.style.zIndex = totalPages + 1;
      } else if (currentPageIndex=== pages.length+1){
        // Restaurar página anterior
        pages[currentPage - 1].style.transform = 'rotateY(-180deg)';
        pages[currentPage - 1].style.zIndex = 1;
      }
      
      updateButtons();
    }
  });
  
  function updateButtons() {
    prevBtn.disabled = currentPageIndex === 0;
    nextBtn.disabled = currentPageIndex === totalPages + 1;
    
    prevBtn.style.display = currentPageIndex === 0 ? 'none' : 'inline-block';
    nextBtn.style.display = currentPageIndex === totalPages +1 ? 'none' : 'inline-block';
  }
});
