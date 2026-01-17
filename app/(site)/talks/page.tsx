import { Card, CardContent, CardHeader } from '@/components/ui';
import { siteConfig } from '@/lib/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: `Talks | ${siteConfig.title}`,
    description: 'Conference talks, presentations, and workshops',
};

interface Talk {
    title: string;
    event: string;
    date: string;
    location: string;
    type: 'conference' | 'invited' | 'workshop' | 'webinar';
    slides?: string;
    video?: string;
    description?: string;
}

// Example talks data - users can replace with their own
const talks: Talk[] = [
    {
        title: 'Example Talk Title',
        event: 'Conference Name 2024',
        date: '2024-06-15',
        location: 'City, Country',
        type: 'conference',
        slides: '/slides/example.pdf',
        description: 'Brief description of the talk content and key takeaways.',
    },
];

export default function TalksPage() {
    return (
        <div className="container mx-auto px-4 py-12 max-w-5xl">
            <header className="mb-8">
                <h1 className="text-4xl font-bold mb-4">Talks & Presentations</h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                    Conference presentations, invited talks, workshops, and webinars
                </p>
            </header>

            {talks.length === 0 ? (
                <Card>
                    <CardContent>
                        <p className="text-center text-gray-600 dark:text-gray-400 py-8">
                            No talks added yet. Add your talks to showcase your conference presentations and public speaking.
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-6">
                    {talks.map((talk, index) => (
                        <Card key={index} variant="elevated">
                            <CardHeader>
                                <div className="flex justify-between items-start gap-4">
                                    <div>
                                        <h3 className="text-xl font-semibold mb-2">{talk.title}</h3>
                                        <p className="text-gray-600 dark:text-gray-400">{talk.event}</p>
                                    </div>
                                    <span className="px-3 py-1 bg-orange-color/10 text-orange-color rounded-full text-sm capitalize">
                                        {talk.type}
                                    </span>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                                    <div className="flex items-center gap-2">
                                        <i className="ti ti-calendar" />
                                        <span>{new Date(talk.date).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <i className="ti ti-map-pin" />
                                        <span>{talk.location}</span>
                                    </div>
                                </div>

                                {talk.description && (
                                    <p className="text-gray-700 dark:text-gray-300 mb-4">{talk.description}</p>
                                )}

                                <div className="flex gap-3">
                                    {talk.slides && (
                                        <a
                                            href={talk.slides}
                                            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <i className="ti ti-presentation" />
                                            <span>Slides</span>
                                        </a>
                                    )}
                                    {talk.video && (
                                        <a
                                            href={talk.video}
                                            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <i className="ti ti-video" />
                                            <span>Video</span>
                                        </a>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
