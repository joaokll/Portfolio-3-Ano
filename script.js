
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
    "#humanas": "ryuji",
    "#linguagens": "yusuke",
    "#matematica": "makoto",
    "#natureza": "morgana",
    "#senai": "futaba"
};

const characterAudio = new Audio();

document.querySelectorAll(".subject-chip").forEach(card => {
    card.addEventListener("click", () => {
        const character = characterVoices[card.getAttribute("href")];
        const voice = VOICE_CONFIG[character];

        if (!voice || !voice.enabled) return;

        characterAudio.pause();
        characterAudio.src = voice.file;
        characterAudio.volume = voice.volume;
        characterAudio.currentTime = 0;

        characterAudio.play().catch(error => {
            console.warn("Erro na voice line:", error);
        });
    });
});

  