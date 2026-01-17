export class DFigure extends HTMLElement {
  static get is() {
    return 'd-figure';
  }
  constructor() {
    super();
  }
  connectedCallback() {
    this.style.display = 'block';
    this.style.marginBottom = '2em';
    this.style.marginTop = '2em';
  }
}
