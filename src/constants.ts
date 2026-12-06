export const DESKTOP = obter_elemento_obrigatorio("desktop");
export const BTN_NOVA_JANELA = obter_elemento_obrigatorio("btn-nova-janela");

function obter_elemento_obrigatorio(id: string): HTMLElement {
    const elemento_buscado = document.getElementById(id);
    if (elemento_buscado === null) {
        throw new Error(`Elemento id ${id} não encontrado`);
    }
    return elemento_buscado;
}
