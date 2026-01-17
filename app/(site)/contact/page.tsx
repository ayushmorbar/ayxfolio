import { Card, CardContent, CardHeader } from '@/components/ui';
import { siteConfig } from '@/lib/config/site';
import { getAllSocialLinks } from '@/lib/utils/social-links';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: `Contact | ${siteConfig.title}`,
    description: 'Get in touch for collaborations, questions, or just to say hello',
};

export default function ContactPage() {
    const socialLinks = getAllSocialLinks();

    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl">
            <header className="mb-8 text-center">
                <h1 className="text-4xl font-bold mb-4">Get in Touch</h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                    Feel free to reach out for collaborations, questions, or just to say hello!
                </p>
            </header>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Contact Information */}
                <Card variant="elevated">
                    <CardHeader>
                        <h2 className="text-xl font-semibold">Contact Information</h2>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {siteConfig.socials.email && (
                                <div className="flex items-start gap-3">
                                    <i className="ti ti-mail text-xl text-orange-color mt-1" />
                                    <div>
                                        <p className="font-medium">Email</p>
                                        <a
                                            href={`mailto:${siteConfig.socials.email}`}
                                            className="text-gray-600 dark:text-gray-400 hover:text-orange-color"
                                        >
                                            {siteConfig.socials.email}
                                        </a>
                                    </div>
                                </div>
                            )}

                            {siteConfig.contactNote && (
                                <div className="flex items-start gap-3">
                                    <i className="ti ti-info-circle text-xl text-orange-color mt-1" />
                                    <div>
                                        <p className="font-medium">Note</p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">{siteConfig.contactNote}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Social Links */}
                <Card variant="elevated">
                    <CardHeader>
                        <h2 className="text-xl font-semibold">Connect on Social Media</h2>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-3">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.platform}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                    aria-label={link.ariaLabel}
                                >
                                    <i className={`${link.icon} text-xl`} />
                                    <span className="text-sm font-medium">{link.name}</span>
                                </a>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Office Hours */}
                <Card variant="elevated" className="md:col-span-2">
                    <CardHeader>
                        <h2 className="text-xl font-semibold">Response Time</h2>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-600 dark:text-gray-400">
                            I typically respond to emails within 2-3 business days. For urgent matters, please mention "URGENT" in the subject line.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
