
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const closeBtn = document.getElementById('modalClose');

    function openModal(title, imgSrc, altText='Imagem ampliada do portfólio'){
      modalTitle.textContent = title;
      modalImg.src = imgSrc;
      modalImg.alt = altText;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
    }

    function closeModal(){
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden','true');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('.open-modal').forEach(item => {
      item.addEventListener('click', () => {
        openModal(item.dataset.title, item.dataset.img, item.querySelector('img')?.alt || 'Imagem ampliada do portfólio');
      });
      item.addEventListener('keydown', (event) => {
        if(event.key === 'Enter' || event.key === ' '){
          event.preventDefault();
          openModal(item.dataset.title, item.dataset.img, item.querySelector('img')?.alt || 'Imagem ampliada do portfólio');
        }
      });
      item.setAttribute('tabindex','0');
      item.setAttribute('role','button');
      item.setAttribute('aria-label', `${item.dataset.title} - abrir imagem ampliada`);
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
      if(event.target === modal) closeModal();
    });
    document.addEventListener('keydown', (event) => {
      if(event.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });

const characterVoices = {
    "#humanas": "assets/voices/ryuji.mp3",
    "#linguagens": "assets/voices/yusuke.mp3",
    "#matematica": "assets/voices/makoto.mp3",
    "#natureza": "assets/voices/morgana.mp3",
    "#senai": "assets/voices/futaba.mp3"
};

const characterAudio = new Audio();

characterAudio.volume = 0.8;

document.querySelectorAll(".subject-chip").forEach(card => {
    card.addEventListener("click", () => {
        const voice = characterVoices[card.getAttribute("href")];

        if (!voice) return;

        characterAudio.pause();
        characterAudio.src = voice;
        characterAudio.currentTime = 0;

        characterAudio.play().catch(error => {
            console.warn("Erro ao reproduzir a voz:", error);
        });
    });
});
  