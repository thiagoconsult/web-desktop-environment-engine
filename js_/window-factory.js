export function criar_janela() {
    let janela = criar_elemento({ elemento: "div", classes: ["janela"] });

    let janela_header = criar_elemento({
        elemento: "div",
        classes: ["janela-header"],
    });
    let janela_header_titulo = criar_elemento({
        elemento: "span",
        classes: ["janela-header-title"],
        conteudo: "Janela",
    });
    let janela_header_icones = criar_elemento({
        elemento: "span",
        classes: ["janela-header-icones"],
    });

    let icone_minimizar = criar_elemento({
        elemento: "img",
        src: "../images/assets/icons/window-minimize.svg",
        classes: ["icon"],
    });

    let icone_maximizar = criar_elemento({
        elemento: "img",
        src: "../images/assets/icons/window-maximize.svg",
        classes: ["icon"],
    });

    let icone_fechar = criar_elemento({
        elemento: "img",
        src: "../images/assets/icons/window-close.svg",
        classes: ["icon", "icon-close"],
    });

    let btn_minimizar = criar_elemento({
        elemento: "button",
        classes: ["btn", "btn-icon", "btn-minimize"],
        aria_label: "Minimizar Janela",
    });

    let btn_maximizar = criar_elemento({
        elemento: "button",
        classes: ["btn", "btn-icon", "btn-maximize"],
        aria_label: "Maximizar Janela",
    });

    let btn_fechar = criar_elemento({
        elemento: "button",
        classes: ["btn", "btn-icon", "btn-close"],
        aria_label: "Fechar Janela",
    });

    btn_minimizar.appendChild(icone_minimizar);
    btn_maximizar.appendChild(icone_maximizar);
    btn_fechar.appendChild(icone_fechar);

    let janela_content = criar_elemento({
        elemento: "div",
        classes: ["janela-content"],
    });

    let content_titulo = criar_elemento({
        elemento: "span",
        classes: ["janela-content-title"],
        conteudo: "Conteúdo da Rotina",
    });
    janela_content.appendChild(content_titulo);
    janela_header.appendChild(janela_header_titulo);
    janela_header_icones.appendChild(btn_minimizar);
    janela_header_icones.appendChild(btn_maximizar);
    janela_header_icones.appendChild(btn_fechar);
    janela_header.appendChild(janela_header_icones);
    janela.appendChild(janela_header);
    janela.appendChild(janela_content);
    janela.style.setProperty("top", "0px");
    janela.style.setProperty("left", "0px");
    // janela.style.setProperty("width", "500px");
    // janela.style.setProperty("height", "300px");

    return janela;
}

function criar_elemento({
    elemento = null,
    classes = [],
    conteudo = null,
    src = null,
    aria_label = null,
} = {}) {
    let new_elemento = document.createElement(elemento);

    if (classes.length > 0) {
        new_elemento.classList.add(...classes);
    }

    if (conteudo !== null) {
        new_elemento.textContent = conteudo;
    }

    if (src !== null) {
        new_elemento.src = src;
    }

    if (aria_label !== null) {
        new_elemento.setAttribute("aria-label", aria_label);
    }

    return new_elemento;
}
