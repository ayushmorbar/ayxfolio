export interface AuthorData {
  author: string;
  authorURL?: string;
  affiliation?: string;
  affiliationURL?: string;
  affiliations?: { name?: string; url?: string }[];
}

export class Author {
  name: string;
  personalURL?: string;
  affiliation?: string;
  affiliationURL?: string;
  affiliations: { name?: string; url?: string }[];

  constructor(object: AuthorData) {
    this.name = object.author;
    this.personalURL = object.authorURL;
    this.affiliation = object.affiliation;
    this.affiliationURL = object.affiliationURL;
    this.affiliations = object.affiliations || [];
  }

  get firstName(): string {
    const names = this.name.split(' ');
    // Handle single names gracefully
    if (names.length === 1) return names[0] || '';
    return names.slice(0, names.length - 1).join(' ');
  }

  get lastName(): string {
    const names = this.name.split(' ');
    return names[names.length - 1] || '';
  }
}

export interface JournalData {
  title?: string;
  full_title?: string;
  abbrev_title?: string;
  url?: string;
  doi?: string;
  publisherName?: string;
  publisherEmail?: string;
  issn?: string;
  // editors and committee omitted for brevity unless needed
}

export class FrontMatter {
  title: string = 'unnamed article';
  description: string = '';
  authors: Author[] = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  bibliography: Map<string, any> = new Map();
  citations: string[] = [];
  journal: JournalData = {};
  doi?: string;
  publishedDate?: Date;
  updatedDate?: Date;
  distillPath?: string;
  githubPath?: string;
  _url?: string;
  _previewURL?: string;

  constructor() {}

  set url(value: string | undefined) {
    this._url = value;
  }

  get url(): string | undefined {
    if (this._url) {
      return this._url;
    } else if (this.distillPath && this.journal.url) {
      return this.journal.url + '/' + this.distillPath;
    } else if (this.journal.url) {
      return this.journal.url;
    }
    return undefined;
  }

  get githubUrl(): string | undefined {
    if (this.githubPath) {
      return 'https://github.com/' + this.githubPath;
    }
    return undefined;
  }

  set previewURL(value: string | undefined) {
    this._previewURL = value;
  }

  get previewURL(): string | undefined {
    if (this._previewURL) return this._previewURL;
    const url = this.url;
    return url ? url + '/thumbnail.jpg' : undefined;
  }

  get publishedYear(): number | undefined {
    return this.publishedDate?.getFullYear();
  }

  get concatenatedAuthors(): string {
    if (this.authors.length > 2) {
      return this.authors[0]!.lastName + ', et al.';
    } else if (this.authors.length === 2) {
      return this.authors[0]!.lastName + ' & ' + this.authors[1]!.lastName;
    } else if (this.authors.length === 1) {
      return this.authors[0]!.lastName;
    }
    return '';
  }

  get bibtexAuthors(): string {
    return this.authors
      .map((author) => {
        return author.lastName + ', ' + author.firstName;
      })
      .join(' and ');
  }

  get slug(): string {
    let slug = '';
    if (this.authors.length) {
      slug += this.authors[0]!.lastName.toLowerCase();
      if (this.publishedYear) slug += this.publishedYear;
      slug += (this.title.split(' ')[0] ?? '').toLowerCase();
    }
    return slug || 'Untitled';
  }
}
