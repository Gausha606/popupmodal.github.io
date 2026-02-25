let modal = document.querySelector('.modal');
let openModal = document.querySelector('#openModal');
let modalContent = document.querySelector('.modal-content');

function OpenPopUp(){
  modal.classList.add('active');
}
function ClosePopUp(){
  modal.classList.remove('active');
}

openModal.addEventListener('click',OpenPopUp);


document.addEventListener('keydown',(e)=>{
  if(modal.classList.contains('active') && e.key === "Escape"){
    ClosePopUp();
  }
})

modal.addEventListener('click',(e)=>{
  if(e.target.classList.contains('modal-overlay') || e.target.closest("#closeModal") ||e.target.classList.contains('action-btn')){
    ClosePopUp();
  }
})