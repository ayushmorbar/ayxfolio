import { Badge, Card, CardContent } from '@/components/ui';
import { siteConfig } from '@/lib/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: `Awards & Honors | ${siteConfig.title}`,
    description: 'Recognition, grants, scholarships, and honors',
};

interface Award {
    title: string;
    organization: string;
    date: string;
    category: 'grant' | 'scholarship' | 'award' | 'honor' | 'certification';
    description?: string;
    link?: string;
}

// Example awards data - users can replace with their own
const awards: Award[] = [
    {
        title: 'Example Award Title',
        organization: 'Organization Name',
        date: '2024',
        category: 'award',
        description: 'Brief description of the award and its significance.',
    },
];

const categoryColors = {
    grant: 'primary',
    scholarship: 'success',
    award: 'warning',
    honor: 'default',
    certification: 'outline',
} as const;

export default function AwardsPage() {
    // Group by year
    const awardsByYear = awards.reduce((acc, award) => {
        const year = award.date.split('-')[0] || award.date;
        if (!acc[year]) acc[year] = [];
        acc[year]!.push(award);
        return acc;
    }, {} as Record<string, Award[]>);

    const years = Object.keys(awardsByYear).sort((a, b) => Number(b) - Number(a));

    return (
        <div className="container mx-auto px-4 py-12 max-w-5xl">
            <header className="mb-8">
                <h1 className="text-4xl font-bold mb-4">Awards & Honors</h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                    Recognition, grants, scholarships, and achievements
                </p>
            </header>

            {awards.length === 0 ? (
                <Card>
                    <CardContent>
                        <p className="text-center text-gray-600 dark:text-gray-400 py-8">
                            No awards added yet. Add your achievements to showcase your recognition and accomplishments.
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-8">
                    {years.map((year) => (
                        <div key={year}>
                            <h2 className="text-2xl font-semibold mb-4 text-orange-color">{year}</h2>
                            <div className="grid gap-4 md:grid-cols-2">
                                {awardsByYear[year]!.map((award, index) => (
                                    <Card key={index} variant="elevated" interactive={!!award.link}>
                                        <CardContent>
                                            <div className="flex items-start justify-between gap-4 mb-3">
                                                <h3 className="text-lg font-semibold">{award.title}</h3>
                                                <Badge variant={categoryColors[award.category]} size="sm">
                                                    {award.category}
                                                </Badge>
                                            </div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                                {award.organization}
                                            </p>
                                            {award.description && (
                                                <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                                                    {award.description}
                                                </p>
                                            )}
                                            {award.link && (
                                                <a
                                                    href={award.link}
                                                    className="text-sm text-orange-color hover:underline inline-flex items-center gap-1"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    Learn more
                                                    <i className="ti ti-external-link text-xs" />
                                                </a>
                                            )}
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
