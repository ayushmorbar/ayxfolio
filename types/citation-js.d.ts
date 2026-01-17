// Type declaration for citation-js
// This module doesn't have @types, so we declare it here

declare module 'citation-js' {
  interface CiteData {
    id?: string;
    type?: string;
    title?: string;
    author?: Array<{ given?: string; family?: string }>;
    issued?: { 'date-parts'?: number[][] };
    'container-title'?: string;
    'event-title'?: string;
    volume?: string;
    issue?: string;
    page?: string;
    DOI?: string;
    publisher?: string;
    abstract?: string;
    [key: string]: unknown;
  }

  class Cite {
    data: CiteData[];
    constructor(data: string | object | object[]);
    format(format: string, options?: object): string;
    static async(data: string | object | object[]): Promise<Cite>;
  }

  export default Cite;
}
