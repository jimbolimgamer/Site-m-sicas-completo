const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Você prefere escutar música ao vivo ou em estúdios/gravações?",
        alternativas: [
            {
                texto: "Ao vivo",
                afirmacao: "Você gosta de estravazar "
            },
            {
                texto: "Em estúdios/gravações",
                afirmacao: "Você prefere algo mais contido "
            }
        ]
    },
    {
        enunciado: "Qual estilo musical você prefere?",
        alternativas: [
            {
                texto: "Rock.",
                afirmacao: " , letras mais profundas"
            },
            {
                texto: "Pop.",
                afirmacao: ",batidas mais animadas."
            }
        ]
    },
    {
        enunciado: "Você curte mais ouvir música enquanto faz outras atividades ou quando está totalmente focado nela?",
        alternativas: [
            {
                texto: "Enquanto faço outras atividades.",
                afirmacao: ", as música te faz se sentir bem"
            },
            {
                texto: "Totalmente focado.",
                afirmacao: ", as música te ajuda a se concentrar"
            }
        ]
    },
    {
        enunciado: "Você prefere ouvir músicas antigas ou as mais recentes?",
        alternativas: [
            {
                texto: ", músicas antigas.",
                afirmacao: ", gosta de músicas antigas pelo que elas representam."
            },
            {
                texto: "Músicas recentes.",
                afirmacao: ", está sempre atualizado com as músicas."
            }
        ]
    },
    {
        enunciado: "Você prefere ouvir músicas com letras mais profundas ou com uma batida animada? ",
        alternativas: [
            {
                texto: "Letras profundas.",
                afirmacao: ", gosta de refletir sobre a vida."
            },
            {
                texto: "Batida animada.",
                afirmacao: ", prefere uma música divertida. "
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "O que seus gostos dizem sobre você...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();