// @ts-expect-error citation-js has no types
import { Cite } from 'citation-js';
import { FrontMatter } from './model';

export function normalizeTag(string: string): string {
  return string
    .replace(/[\t\n ]+/g, ' ')
    .replace(/{\\["^`.'acu~Hvs]( )?([a-zA-Z])}/g, (full, x, char) => char)
    .replace(/{\\([a-zA-Z])}/g, (full, char) => char);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function parseBibtex(bibtex: string): Map<string, any> {
  const bibliography = new Map();
  try {
    // citation-js parsing
    const citations = new Cite(bibtex);
    const data = citations.data;

    for (const entry of data) {
      // citation-js returns standard CSL-JSON
      // We need to map it to the structure Distill expects (loose object of tags)
      // Distill legacy parser put everything in entryTags.
      // standard CSL has 'id', 'type', 'title', 'author', etc.

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const entryTags: any = { ...entry };
      delete entryTags.id; // id is the key

      // Normalize values if they are strings
      for (const [key, value] of Object.entries(entryTags)) {
        if (typeof value === 'string') {
          entryTags[key.toLowerCase()] = normalizeTag(value);
        }
      }

      // Legacy compatibility: type field
      entryTags.type = entry.type;

      bibliography.set(entry.id, entryTags);
    }
  } catch (e) {
    console.error('Failed to parse BibTeX', e);
  }
  return bibliography;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function _moveLegacyAffiliationFormatIntoArray(frontMatter: any) {
  if (!frontMatter.authors) return frontMatter;

  for (const author of frontMatter.authors) {
    const hasOldStyle = Boolean(author.affiliation);
    const hasNewStyle = Boolean(author.affiliations);
    if (!hasOldStyle) continue;
    if (!hasNewStyle) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const newAffiliation: any = {
        name: author.affiliation,
      };
      if (author.affiliationURL) newAffiliation.url = author.affiliationURL;
      author.affiliations = [newAffiliation];
    }
  }
  return frontMatter;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function parseFrontmatter(element: Element): any {
  const scriptTag = element.querySelector('script');
  if (scriptTag) {
    const type = scriptTag.getAttribute('type');
    if (type && type.includes('json')) {
      try {
        const content = scriptTag.textContent || '{}';
        const parsed = JSON.parse(content);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return _moveLegacyAffiliationFormatIntoArray(parsed as any);
      } catch (e) {
        console.error('Failed to parse JSON frontmatter', e);
      }
    } else {
      console.warn(
        "Distill custom element found but script tag is not type='text/json' or similar"
      );
    }
  }
  return {};
}

export function ExtractFrontmatter(dom: ParentNode, data: FrontMatter) {
  const frontMatterTag = dom.querySelector('d-front-matter');
  if (!frontMatterTag) {
    // It is valid to not have front matter tag if passed via props
    return;
  }
  const extractedData = parseFrontmatter(frontMatterTag);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (data as any).assignToObject(extractedData); // Merge
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ExtractBibliography(dom: ParentNode): Map<string, any> | undefined {
  const bibliographyTag = dom.querySelector('d-bibliography');
  if (!bibliographyTag) return undefined;

  // We expect a script tag inside
  const scriptTag = bibliographyTag.querySelector('script');
  if (scriptTag) {
    if (scriptTag.type.includes('bibtex')) {
      return parseBibtex(scriptTag.textContent || '');
    } else if (scriptTag.type.includes('json')) {
      try {
        return new Map(Object.entries(JSON.parse(scriptTag.textContent || '{}')));
      } catch (e) {
        console.error('Failed to parse JSON bibliography', e);
      }
    }
  }
  return undefined;
}
