// main.js — validação simples, toasts e modal
document.addEventListener('DOMContentLoaded', () => {
  // Formulário de cadastro (páginas que tiverem)
  const forms = document.querySelectorAll('form[novalidate]');
  const toastArea = document.getElementById('toast');
  const modal = document.getElementById('modal');
  const modalClose = document.querySelector('.modal-close');

  function showToast(message, timeout = 3500) {
    if(!toastArea) return;
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.textContent = message;
    toastArea.appendChild(item);
    setTimeout(()=> item.remove(), timeout);
  }

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputs = Array.from(form.querySelectorAll('input, textarea, select'));
      let valid = true;
      inputs.forEach(i => {
        if(!i.checkValidity()){
          i.classList.add('invalid');
          valid = false;
        } else {
          i.classList.remove('invalid');
        }
      });
      if(!valid){
        showToast('Por favor corrija os campos em destaque.');
        return;
      }
      // Simular envio
      showToast('Formulário enviado com sucesso!');
      form.reset();
    });
  });

  // Modal
  if(modal && modalClose){
    modalClose.addEventListener('click', () => modal.setAttribute('aria-hidden','true'));
  }

  // Atualiza ano nos rodapés
  const yearEls = document.querySelectorAll('#year, #year2');
  yearEls.forEach(el => el.textContent = new Date().getFullYear());
});
