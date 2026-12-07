import { DESKTOP } from "./constants.js";

let estado_move = false;
let janela_atual: HTMLElement | null = null;
let x_janela = 0;
let y_janela = 0;
let x_mouse = 0;
let y_mouse = 0;
let x_max = 0;
let y_max = 0;

export function criar_eventos_movimentacao() {
    DESKTOP.onpointerdown = downHandler;
    DESKTOP.onpointermove = moveHandler;
    DESKTOP.onpointerup = upHandler;
}

function downHandler(event: PointerEvent) {
    if (!(event.target instanceof HTMLElement)) {
        return;
    }

    capturar_janela_atual(event);

    if (janela_atual === null) {
        return;
    }

    if (janela_atual.classList.contains("janela-maximizada")) {
        return;
    }

    if (
        event.target.className === "janela-header" ||
        event.target.className === "janela-header-title"
    ) {
        DESKTOP.setPointerCapture(event.pointerId);
        let desktop_coord = DESKTOP.getBoundingClientRect();
        let janela_coord = janela_atual.getBoundingClientRect();

        estado_move = true;

        x_janela = Math.trunc(janela_coord.left - desktop_coord.left);
        y_janela = Math.trunc(janela_coord.top - desktop_coord.top);
        x_mouse = Math.trunc(event.clientX);
        y_mouse = Math.trunc(event.clientY);
        x_max = Math.trunc(desktop_coord.width - janela_coord.width);
        y_max = Math.trunc(desktop_coord.height - janela_coord.height);
    } else {
        return;
    }
}

function moveHandler(event: PointerEvent) {
    if (janela_atual === null) {
        return;
    }

    if (estado_move === true) {
        let x_mouse_deslocamento = Math.trunc(event.clientX) - x_mouse;
        let y_mouse_deslocamento = Math.trunc(event.clientY) - y_mouse;

        let x_nova_posicao = Math.min(x_janela + x_mouse_deslocamento, x_max);
        let y_nova_posicao = Math.min(y_janela + y_mouse_deslocamento, y_max);

        janela_atual.style.setProperty(
            "left",
            `${Math.max(x_nova_posicao, 0)}px`,
        );
        janela_atual.style.setProperty(
            "top",
            `${Math.max(y_nova_posicao, 0)}px`,
        );
    }
}

function upHandler(event: PointerEvent) {
    if (estado_move === true) {
        DESKTOP.releasePointerCapture(event.pointerId);
        estado_move = false;
    }
}

function capturar_janela_atual(event: PointerEvent) {
    if (!(event.target instanceof HTMLElement)) {
        return;
    }

    let elemento: HTMLElement | null = event.target.closest(".janela");

    if (elemento !== null) {
        janela_atual = elemento;
    } else {
        janela_atual = null;
    }
}
