import fs from 'fs';
import yaml from 'js-yaml';
import path from 'path';

const PEOPLE_PATH = path.join(process.cwd(), 'content', '_data', 'people.yml');

export interface Profile {
  name: string;
  position?: string;
  image?: string;
  email?: string;
  website?: string;
  description?: string;
  content?: string;
  align?: 'left' | 'right';
  image_circular?: boolean;
  more_info?: string;
}

export function getAllPeople(): Profile[] {
  if (!fs.existsSync(PEOPLE_PATH)) {
    return [];
  }

  const content = fs.readFileSync(PEOPLE_PATH, 'utf-8');
  const data = yaml.load(content);

  if (Array.isArray(data)) {
    return data.map((person: Partial<Profile>) => {
      let contentHtml = '';
      if (person.content) {
        const contentPath = path.join(process.cwd(), 'content', 'pages', person.content);
        if (fs.existsSync(contentPath)) {
          // Read content and just use the body, ignoring frontmatter as it's likely empty or same
          const fileContent = fs.readFileSync(contentPath, 'utf-8');
          // Simple markdown to html separate form loader to avoid circular deps if needed
          // But for now, let's just return the raw markdown content to be handled by component
          // Or better, let's just return the raw content string. The component can render it.
          // Actually, let's strip frontmatter if present.
          contentHtml = fileContent.replace(/^---[\s\S]*?---\s*/, '');
        }
      }
      return {
        ...person,
        content: contentHtml || person.content, // Keep original filename if load fails or new content
      };
    }) as Profile[];
  }

  return [];
}
