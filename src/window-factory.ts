import { ElementBuilder } from "./element-builder.js";

export function criar_janela() {
    let icone_minimizar = new ElementBuilder("img")
        .com_classe("icon")
        .com_atributo("src", "./images/assets/icons/window-minimize.svg")
        .construir();

    let btn_minimizar = new ElementBuilder("button")
        .com_classe("btn", "btn-icon", "btn-minimize")
        .com_atributo("aria_label", "Minimizar Janela")
        .com_filho(icone_minimizar)
        .construir();

    let icone_maximizar = new ElementBuilder("img")
        .com_classe("icon")
        .com_atributo("src", "./images/assets/icons/window-maximize.svg")
        .construir();

    let btn_maximizar = new ElementBuilder("button")
        .com_classe("btn", "btn-icon", "btn-maximize")
        .com_filho(icone_maximizar)
        .construir();

    let icone_fechar = new ElementBuilder("img")
        .com_classe("icon")
        .com_atributo("src", "./images/assets/icons/window-close.svg")
        .construir();

    let btn_fechar = new ElementBuilder("button")
        .com_classe("btn", "btn-icon", "btn-close")
        .com_filho(icone_fechar)
        .construir();

    let janela_header_icones = new ElementBuilder("span")
        .com_classe("janela-header-icones")
        .com_filho(btn_minimizar)
        .com_filho(btn_maximizar)
        .com_filho(btn_fechar)
        .construir();

    let janela_header_titulo = new ElementBuilder("span")
        .com_classe("janela-header-title")
        .com_conteudo("Nova Janela")
        .construir();

    let janela_header = new ElementBuilder("div")
        .com_classe("janela-header")
        .com_filho(janela_header_titulo)
        .com_filho(janela_header_icones)
        .construir();

    let content_titulo = new ElementBuilder("span")
        .com_classe("janela-content-title")
        .com_conteudo("Novo Conteúdo da Rotina")
        .construir();

    let janela_content = new ElementBuilder("div")
        .com_classe("janela-content")
        .com_filho(content_titulo)
        .construir();

    let janela = new ElementBuilder("div")
        .com_classe("janela")
        .com_filho(janela_header)
        .com_filho(janela_content)
        .com_estilo("top", "0px")
        .com_estilo("left", "0px")
        .construir();

    return janela;
}

type Elemento = {
    tag: keyof HTMLElementTagNameMap;
    classes?: string[];
    conteudo?: string;
    src?: string;
    aria_label?: string;
};
