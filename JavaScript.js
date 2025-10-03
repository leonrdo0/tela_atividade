const texts = {
  linguagens: "Texto de Linguagens, códigos e suas tecnologias.",
  humanas: "Texto de Ciências Humanas e suas tecnologias.",
  natureza: "Texto de Ciências da Natureza e suas tecnologias.",
  matematica: "Texto de Matemática e suas tecnologias.",
  redacao: "Texto de Redação."
};

document.querySelectorAll('.pill').forEach(button => {
  button.addEventListener('click', () => {
    const key = button.dataset.key;
    const contentDiv = button.nextElementSibling;

    if (contentDiv.classList.contains('hidden')) {
      contentDiv.innerHTML = texts[key] || "Sem conteúdo.";
      contentDiv.classList.remove('hidden');
    } else {
      contentDiv.classList.add('hidden');
    }
  });
});
