 import Cl_controlador from "./Cl_controlador";
 
 interface iHTMLElement {
  innerHTML: string;
  value: string;
  hidden: boolean;
  tagName: string;
  onclick?: () => void;
}

export default class Cl_vGeneral {
  public controlador: Cl_controlador | undefined;
  private formName: string;

  constructor({ formName }: { formName: string }) {
    this.formName = formName;
  }

  protected crearHTMLElement({ elementName }: { elementName: string }): HTMLElement {
    return {
      innerHTML: "",
      value: "",
      hidden: false,
      tagName: elementName,
    } as unknown as HTMLElement;
  }

  protected crearHTMLInputElement({ elementName }: { elementName: string }): HTMLInputElement {
    return {
      innerHTML: "",
      value: "",
      hidden: false,
      tagName: elementName,
    } as unknown as HTMLInputElement;
  }

  protected crearHTMLButtonElement({
    elementName,
    onclick,
  }: {
    elementName: string;
    onclick: () => void;
  }): HTMLButtonElement {
    return {
      innerHTML: "",
      value: "",
      hidden: false,
      tagName: elementName,
      onclick: onclick,
    } as unknown as HTMLButtonElement;
  }

  // Método para mostrar/ocultar el formulario (simulado)
  public show({ ver = true }: { ver?: boolean } = { ver: true }): void {
    console.log(`[VISTA BASE] Formulario ${this.formName} - Visible: ${ver}`);
  }
}