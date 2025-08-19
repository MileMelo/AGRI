// script.js
const quiz = {
  enunciado: "Assim que saiu da escola você se depara com uma nova tecnologia...",
  alternativas: [
    {
      texto: "Isso é assustador!",
      afirmacao: "No início ficou com medo do que essa tecnologia pode fazer."
    },
    {
      texto: "Isso é maravilhoso!",
      afirmacao: "Quis saber como usar IA no seu dia a dia."
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  const enunciadoEl = document.getElementById("enunciado");
  const alternativasEl = document.getElementById("alternativas");
  const afirmacaoEl = document.getElementById("afirmacao");

  enunciadoEl.textContent = quiz.enunciado;

  quiz.alternativas.forEach((alt, index) => {
    const btn = document.createElement("button");
    btn.textContent = alt.texto;
    btn.onclick = () => {
      afirmacaoEl.textContent = alt.afirmacao;
    };
    alternativasEl.appendChild(btn);
  });
});
