import type { DetailedHTMLProps, HTMLAttributes } from 'react';

// Distill.pub custom elements for scientific articles
// These extend the standard JSX intrinsic elements

type DistillElementProps = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;

interface DistillBibliographyProps extends DistillElementProps {
  src?: string;
}

interface DistillContentsProps extends DistillElementProps {
  nav?: boolean;
  sidebar?: 'left' | 'right';
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'd-front-matter': DistillElementProps;
      'd-title': DistillElementProps;
      'd-byline': DistillElementProps;
      'd-article': DistillElementProps;
      'd-contents': DistillContentsProps;
      'd-appendix': DistillElementProps;
      'd-footnote-list': DistillElementProps;
      'd-citation-list': DistillElementProps;
      'd-bibliography': DistillBibliographyProps;
    }
  }
}

export {};
