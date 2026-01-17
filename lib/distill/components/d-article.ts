export class DArticle extends HTMLElement {
  static get is() {
    return 'd-article';
  }
  constructor() {
    super();
  }
}

export class DTitle extends HTMLElement {
  static get is() {
    return 'd-title';
  }
  constructor() {
    super();
  }
  connectedCallback() {
    this.style.display = 'block';
    if (this.querySelector('h1')) return;

    // If content is just text, wrap in h1
    const h1 = document.createElement('h1');
    h1.innerHTML = this.innerHTML;
    this.innerHTML = '';
    this.appendChild(h1);
  }
}

export class DByline extends HTMLElement {
  static get is() {
    return 'd-byline';
  }
  constructor() {
    super();
  }
  connectedCallback() {
    this.style.display = 'block';
    this.style.borderTop = '1px solid rgba(0, 0, 0, 0.1)';
    this.style.borderBottom = '1px solid rgba(0, 0, 0, 0.1)';
    this.style.padding = '15px 0';
    this.style.margin = '20px 0';
  }
}

export class DAppendix extends HTMLElement {
  static get is() {
    return 'd-appendix';
  }
  constructor() {
    super();
  }
  connectedCallback() {
    this.style.display = 'block';
    this.style.borderTop = '1px solid rgba(0, 0, 0, 0.1)';
    this.style.paddingTop = '20px';
    this.style.marginTop = '40px';
    this.style.color = 'rgba(0,0,0,0.6)';
  }
}
