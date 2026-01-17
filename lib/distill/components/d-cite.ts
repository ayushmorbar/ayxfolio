import { State } from '../store';

export class DCite extends HTMLElement {
  static get is() {
    return 'd-cite';
  }

  constructor() {
    super();
  }

  connectedCallback() {
    const key = this.getAttribute('key');
    if (!key) return;

    const entries = State.frontMatter.bibliography;
    const entry = entries.get(key);

    // Find index of citation (1-based)
    // This is tricky because citations might not be ordered until processed.
    // Legacy Distill calculates indices during a "collection" phase.
    // For simplicity in this port, we might rely on the order in the bibliography
    // OR we need a mechanism to collect them.
    // Legacy: FrontMatter has 'citations' array which is populated in order of appearance.
    // We'll mimic this: if key not in citations list, add it.

    let index = State.frontMatter.citations.indexOf(key);
    if (index === -1) {
      State.frontMatter.citations.push(key);
      index = State.frontMatter.citations.length - 1;
    }

    const number = index + 1;

    this.innerHTML = `
        <style>
          d-cite { color: var(--global-theme-color); cursor: pointer; }
        </style>
        <span class="citation-number">[${number}]</span>
        `;

    this.addEventListener('mouseenter', () => {
      // Show popover/hover content
      // For now, we'll use a simple title attribute as MVP or a custom popup if needed
      // Legacy uses d-hover-box.
      if (entry) {
        this.title = `${entry.title} (${entry.year})`;
      }
    });
  }
}

export class DFootnote extends HTMLElement {
  static get is() {
    return 'd-footnote';
  }

  constructor() {
    super();
  }

  connectedCallback() {
    // Footnotes are usually auto-numbered based on DOM order.
    // We can use a simple counter if we process them sequentially or use CSS counters.
    // Distill uses a "FootnoteList" component to show them at the bottom.

    const _content = this.innerHTML;
    const number = document.querySelectorAll('d-footnote').length; // Naive counting, might be wrong if async

    this.innerHTML = `<sup style="color: var(--global-theme-color)">${number}</sup>`;

    // Append to d-footnote-list if exists?
    // Legacy logic moves content to bottom list.
  }
}
