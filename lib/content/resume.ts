import { CVSection } from './cv';

export interface JsonResume {
  basics?: {
    name?: string;
    label?: string;
    summary?: string;
    location?: {
      city?: string;
      region?: string;
    };
  };
  work?: {
    name?: string;
    position?: string;
    startDate?: string;
    endDate?: string;
    summary?: string;
    highlights?: string[];
  }[];
  education?: {
    institution?: string;
    area?: string;
    studyType?: string;
    startDate?: string;
    endDate?: string;
    score?: string;
    courses?: string[];
  }[];
  publications?: {
    name?: string;
    publisher?: string;
    releaseDate?: string;
    url?: string;
    summary?: string;
  }[];
  awards?: {
    title?: string;
    date?: string;
    awarder?: string;
    summary?: string;
  }[];
  skills?: {
    name?: string;
    level?: string;
    keywords?: string[];
  }[];
}

/**
 * Format date string (YYYY-MM-DD) to Year or Month Year
 */
function formatDate(dateStr?: string): string {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.getFullYear().toString();
}

/**
 * Convert JSON Resume to CVSection[]
 */
export function parseJsonResume(resume: JsonResume): CVSection[] {
  const sections: CVSection[] = [];

  // Work Experience -> "Experience"
  if (resume.work && resume.work.length > 0) {
    sections.push({
      title: 'Experience',
      type: 'nested_list',
      contents: resume.work.map((w) => ({
        title: w.position,
        institution: w.name,
        year: `${formatDate(w.startDate)} - ${w.endDate ? formatDate(w.endDate) : 'Present'}`,
        description: w.summary,
        items: w.highlights,
      })),
    });
  }

  // Education -> "Education"
  if (resume.education && resume.education.length > 0) {
    sections.push({
      title: 'Education',
      type: 'time_table',
      contents: resume.education.map((e) => ({
        title: e.studyType ? `${e.studyType}, ${e.area}` : e.area,
        institution: e.institution,
        year: `${formatDate(e.startDate)} - ${e.endDate ? formatDate(e.endDate) : 'Present'}`,
        description: e.score ? `Grade: ${e.score}` : undefined,
        items: e.courses,
      })),
    });
  }

  // Publications (if any)
  if (resume.publications && resume.publications.length > 0) {
    sections.push({
      title: 'Publications',
      type: 'list',
      contents: resume.publications.map((p) => ({
        title: p.name,
        year: formatDate(p.releaseDate),
        description: p.summary,
      })),
    });
  }

  return sections;
}
