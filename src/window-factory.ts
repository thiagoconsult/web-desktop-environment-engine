export function criar_janela() {
    let janela = criar_elemento({
        elemento: "div",
        classes: ["janela"],
    });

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

type Elemento = {
    tag: string;
    classes?: string[];
    conteudo?: string;
    src?: string;
    aria_label?: string;
};

class Elemento {
    tag: HTMLElement | HTMLImageElement;
    name: string;
    classes?: string[];

    constructor(name: string) {
        this.name = name ;
        this.classes = [];
    }
    define_classes(classes: string[]) {
        this.classes = [...classes];
        return this;
    }
    build() {
        if (this.name === "img") {
            this.tag: HTMLImageElement = document.createElement("img");
      }
    }
}

// function criar_elemento(elemento: Elemento) {
//     let el = document.createElement(elemento.tag);
//
//     if (elemento.classes !== undefined) {
//         el.classList.add(...elemento.classes);
//     }
//
//     if (elemento.conteudo !== undefined) {
//         el.textContent = elemento.conteudo;
//     }
//
//     if (elemento.src !== undefined) {
//         el.src = elemento.src;
//     }
//
//     if (el.aria_label !== undefined) {
//         el.setAttribute("aria-label", el.aria_label);
//     }
//
//     return el;
// }
