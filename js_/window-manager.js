import { DESKTOP } from "./constants.js";

let contador_z_index = 1;
let janela_ativa = null;

export function registrar_janela(janela) {
    janela.style.zIndex = contador_z_index++;

    janela.addEventListener("mousedown", () => {
        janela.style.zIndex = contador_z_index++;
        ativar_janela(janela);
    });

    let btn_close = janela.querySelector(".btn-close");
    btn_close.addEventListener("click", () => {
        fechar_janela(janela);
        ativar_proxima_janela();
    });

    let btn_maximize = janela.querySelector(".btn-maximize");
    btn_maximize.addEventListener("click", () => {
        alternar_maximizacao(janela);
    });

    ativar_janela(janela);
    return janela;
}

function fechar_janela(janela) {
    janela.remove();
}

function alternar_maximizacao(janela) {
    if (janela.classList.contains("janela-maximizada")) {
        janela.classList.remove("janela-maximizada");
        janela.style.removeProperty("top");
        janela.style.removeProperty("left");
        janela.style.removeProperty("width");
        janela.style.removeProperty("height");
        janela.style.setProperty("left", `${janela.dataset.xJanela}px`);
        janela.style.setProperty("top", `${janela.dataset.yJanela}px`);
        janela.style.setProperty(
            "width",
            `${janela.dataset.widthJanelaPrev}px`,
        );
        janela.style.setProperty(
            "height",
            `${janela.dataset.heightJanelaPrev}px`,
        );
        return;
    }
    let x_janela = Math.trunc(
        janela.getBoundingClientRect().left -
            DESKTOP.getBoundingClientRect().left,
    );
    let y_janela = Math.trunc(
        janela.getBoundingClientRect().top -
            DESKTOP.getBoundingClientRect().top,
    );
    let width_janela_prev = Math.trunc(janela.getBoundingClientRect().width);
    let height_janela_prev = Math.trunc(janela.getBoundingClientRect().height);

    janela.dataset.xJanela = `${x_janela}`;
    janela.dataset.yJanela = `${y_janela}`;
    janela.dataset.widthJanelaPrev = `${width_janela_prev}`;
    janela.dataset.heightJanelaPrev = `${height_janela_prev}`;
    janela.style.removeProperty("top");
    janela.style.removeProperty("left");
    janela.style.removeProperty("width");
    janela.style.removeProperty("height");
    janela.classList.add("janela-maximizada");
}

function ativar_janela(janela) {
    if (janela_ativa !== null) {
        janela_ativa.classList.remove("janela-ativa");
    }
    janela.classList.add("janela-ativa");
    janela_ativa = janela;
}

function ativar_proxima_janela() {
    let janelas = [...document.querySelectorAll(".janela")];
    let maior_z_index = janelas.reduce((anterior, atual) => {
        let zAtual = parseInt(atual.style.zIndex) || 0;
        return zAtual > anterior ? zAtual : anterior;
    }, 0);

    let janela_maior_z_index = janelas.find(
        (janela) => parseInt(janela.style.zIndex) === maior_z_index,
    );
    if (janela_maior_z_index !== undefined) {
        ativar_janela(janela_maior_z_index);
    } else {
        janela_ativa = null;
    }
}
