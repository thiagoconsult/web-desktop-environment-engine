export class ElementBuilder<T extends keyof HTMLElementTagNameMap> {
    private readonly elemento: HTMLElementTagNameMap[T];

    constructor(elemento: T) {
        this.elemento = document.createElement(elemento);
    }

    com_classe(...classe: string[]): this {
        this.elemento.classList.add(...classe);
        return this;
    }

    com_atributo(nome: string, valor: string): this {
        this.elemento.setAttribute(nome, valor);
        return this;
    }

    com_conteudo(conteudo: string): this {
        this.elemento.textContent = conteudo;
        return this;
    }

    com_estilo(nome: string, valor: string): this {
        this.elemento.style.setProperty(nome, valor);
        return this;
    }

    com_filho(filho: HTMLElement): this {
        this.elemento.appendChild(filho);
        return this;
    }

    construir(): HTMLElementTagNameMap[T] {
        return this.elemento;
    }
}
