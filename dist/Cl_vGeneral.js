export default class Cl_vGeneral {
    constructor({ formName }) {
        this.formName = formName;
    }
    crearHTMLElement({ elementName }) {
        return {
            innerHTML: "",
            value: "",
            hidden: false,
            tagName: elementName,
        };
    }
    crearHTMLInputElement({ elementName }) {
        return {
            innerHTML: "",
            value: "",
            hidden: false,
            tagName: elementName,
        };
    }
    crearHTMLButtonElement({ elementName, onclick, }) {
        return {
            innerHTML: "",
            value: "",
            hidden: false,
            tagName: elementName,
            onclick: onclick,
        };
    }
    // Método para mostrar/ocultar el formulario (simulado)
    show({ ver = true } = { ver: true }) {
        console.log(`[VISTA BASE] Formulario ${this.formName} - Visible: ${ver}`);
    }
}
