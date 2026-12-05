import { criar_janela } from "./window-factory.js";
import { registrar_janela } from "./window-manager.js";
import { criar_eventos_movimentacao } from "./window-drag.js";
import { DESKTOP, BTN_NOVA_JANELA } from "./constants.js";

criar_eventos_movimentacao();

BTN_NOVA_JANELA.addEventListener("click", () => {
  let nova_janela = criar_janela();
  let janela_registrada = registrar_janela(nova_janela);
  DESKTOP.appendChild(janela_registrada);
});
