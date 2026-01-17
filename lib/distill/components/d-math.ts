import katex from 'katex';
import 'katex/dist/katex.min.css';

export class DMath extends HTMLElement {
  static get is() {
    return 'd-math';
  }

  constructor() {
    super();
  }

  connectedCallback() {
    this.renderContent();
  }

  get options() {
    return {
      displayMode: this.hasAttribute('block'),
      throwOnError: false,
      macros: {
        '\\R': '\\mathbb{R}',
        '\\E': '\\mathbb{E}',
        '\\x': '\\mathbf{x}',
        '\\y': '\\mathbf{y}',
      },
    };
  }

  renderContent() {
    if (!this.textContent) return;

    // Check if we should render into Shadow DOM or directly.
    // Legacy Distill used Shadow DOM but KaTeX styles might need to leak in or be included.
    // Next.js app has global styles.
    // For simplicity and compatibility with React/Tailwind, we will render closely to the element.
    // However, Custom Elements usually benefit from Shadow DOM isolation.
    // Legacy implementation used Shadow DOM with inserted styles.

    // We will render directly into innerHTML for now as it's easier to style with global KaTeX CSS.
    // If we used Shadow DOM we'd need to inject the CSS link into the shadow root every time.

    try {
      const span = document.createElement('span');
      katex.render(this.textContent, span, this.options);

      // Clear text content (raw tex) and append the rendered span
      // But wait, if we clear textContent, React might get confused if it manages children?
      // In Distill usage, d-math usually wraps raw text via markdown.

      this.innerHTML = '';
      this.appendChild(span);
      this.style.visibility = 'visible'; // Show after render
    } catch (e) {
      console.error('KaTeX render error', e);
      this.innerHTML = `<span style="color:red; font-family:monospace;">KaTeX Error: ${e}</span>`;
    }
  }
}
