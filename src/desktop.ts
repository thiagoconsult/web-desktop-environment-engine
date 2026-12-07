import { DESKTOP, BTN_NOVA_JANELA } from "./constants.js";
import { criar_janela } from "./window-factory.js";
import { criar_eventos_movimentacao } from "./window-drag.js";
import { registrar_janela } from "./window-manager.js";

criar_eventos_movimentacao();

BTN_NOVA_JANELA.addEventListener("click", () => {
    let nova_janela = criar_janela();
    let janela_registrada: HTMLElement = registrar_janela(nova_janela);
    DESKTOP.appendChild(janela_registrada);
});
