import { Timeline, type TimelineEvent } from '@/components/shared/Timeline';
import { siteConfig } from '@/lib/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: `Timeline | ${siteConfig.title}`,
    description: 'My professional journey - education, work experience, and milestones',
};

// Example timeline events - users should replace with their own
const timelineEvents: TimelineEvent[] = [
    {
        id: '1',
        title: 'Ph.D. in Your Field',
        subtitle: 'Your University',
        date: '2020 - Present',
        description: 'Research focus: Your research topic. Advised by Prof. Advisor Name.',
        type: 'education',
    },
    {
        id: '2',
        title: 'Research Internship',
        subtitle: 'Company / Lab Name',
        date: 'Summer 2022',
        description: 'Worked on exciting project related to your field.',
        type: 'work',
    },
    {
        id: '3',
        title: 'Best Paper Award',
        subtitle: 'Conference Name 2023',
        date: '2023',
        description: 'Received for paper titled "Your Paper Title".',
        type: 'award',
    },
    {
        id: '4',
        title: 'M.Sc. in Your Field',
        subtitle: 'Your Previous University',
        date: '2018 - 2020',
        description: 'Graduated with distinction. Thesis on "Your Thesis Topic".',
        type: 'education',
    },
    {
        id: '5',
        title: 'Published in Top Venue',
        subtitle: 'Journal / Conference Name',
        date: '2021',
        description: 'First-author publication on your research contribution.',
        type: 'publication',
    },
    {
        id: '6',
        title: 'Open Source Project',
        subtitle: 'github.com/you/project',
        date: '2020',
        description: 'Created and maintain a popular open source tool.',
        type: 'project',
        link: 'https://github.com/you/project',
    },
    {
        id: '7',
        title: 'B.Sc. in Computer Science',
        subtitle: 'Your Undergraduate University',
        date: '2014 - 2018',
        description: 'Foundation in algorithms, systems, and theory.',
        type: 'education',
    },
];

export default function TimelinePage() {
    return (
        <div className="container mx-auto px-4 py-12 max-w-5xl">
            <header className="mb-12 text-center">
                <h1 className="text-4xl font-bold mb-4">My Journey</h1>
                <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    A visual overview of my academic and professional path. Click on the filters to explore different aspects of my career.
                </p>
            </header>

            <Timeline events={timelineEvents} />

            <div className="mt-12 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg text-center">
                <h2 className="text-xl font-semibold mb-2">Customize Your Timeline</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                    Edit <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">app/(site)/timeline/page.tsx</code> to add your own milestones, education, and achievements.
                </p>
            </div>
        </div>
    );
}
