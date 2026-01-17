import { State } from './store';
import { ExtractBibliography, ExtractFrontmatter } from './transforms';

// Components
import { DAppendix, DArticle, DByline, DTitle } from './components/d-article';
import { DCite, DFootnote } from './components/d-cite';
import { DFigure } from './components/d-figure';
import { DMath } from './components/d-math';
import { DSlider } from './components/d-slider';

export function initDistill() {
  if (typeof window === 'undefined') return;

  // Register Components
  const components = [
    DArticle,
    DAppendix,
    DByline,
    DTitle,
    DCite,
    DFootnote,
    DFigure,
    DMath,
    DSlider,
  ];

  components.forEach((C) => {
    if (!customElements.get(C.is)) {
      customElements.define(C.is, C);
    }
  });

  // Initialize logic
  // We need to parse frontmatter and bibliography from DOM
  // Standard Distill does this on DOMContentLoaded.
  // In React/Next.js, we should call this when the post component mounts.

  // Attempt extraction immediately (if script loaded late) or wait?
  // We'll export a function 'processPage()' to be called by DistillPost.
}

export function processPage() {
  if (typeof document === 'undefined') return;

  ExtractFrontmatter(document, State.frontMatter);
  const bib = ExtractBibliography(document);
  if (bib) {
    State.frontMatter.bibliography = bib;
  }

  // Trigger any global listeners
  // Controller.dispatch('distill-ready');
}
