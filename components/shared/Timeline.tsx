'use client';

import { cn } from '@/lib/utils/cn';
import { useState } from 'react';

export interface TimelineEvent {
    id: string;
    title: string;
    subtitle?: string;
    date: string;
    description?: string;
    type: 'education' | 'work' | 'award' | 'publication' | 'project' | 'milestone';
    icon?: string;
    link?: string;
}

interface TimelineProps {
    events: TimelineEvent[];
    className?: string;
}

const typeConfig = {
    education: {
        icon: 'ti ti-school',
        color: 'bg-blue-500',
        label: 'Education',
    },
    work: {
        icon: 'ti ti-briefcase',
        color: 'bg-green-500',
        label: 'Work',
    },
    award: {
        icon: 'ti ti-trophy',
        color: 'bg-yellow-500',
        label: 'Award',
    },
    publication: {
        icon: 'ti ti-file-text',
        color: 'bg-purple-500',
        label: 'Publication',
    },
    project: {
        icon: 'ti ti-code',
        color: 'bg-orange-500',
        label: 'Project',
    },
    milestone: {
        icon: 'ti ti-star',
        color: 'bg-pink-500',
        label: 'Milestone',
    },
};

/**
 * Interactive Timeline Component
 * Displays career/education journey with filterable events
 */
export function Timeline({ events, className }: TimelineProps) {
    const [filter, setFilter] = useState<TimelineEvent['type'] | 'all'>('all');

    const filteredEvents = filter === 'all'
        ? events
        : events.filter(e => e.type === filter);

    const eventTypes = [...new Set(events.map(e => e.type))];

    return (
        <div className={cn('relative', className)}>
            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 mb-8 justify-center">
                <button
                    onClick={() => setFilter('all')}
                    className={cn(
                        'px-4 py-2 rounded-full text-sm font-medium transition-colors',
                        filter === 'all'
                            ? 'bg-orange-color text-white'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    )}
                >
                    All
                </button>
                {eventTypes.map((type) => (
                    <button
                        key={type}
                        onClick={() => setFilter(type)}
                        className={cn(
                            'px-4 py-2 rounded-full text-sm font-medium transition-colors inline-flex items-center gap-2',
                            filter === type
                                ? 'bg-orange-color text-white'
                                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        )}
                    >
                        <i className={typeConfig[type].icon} />
                        {typeConfig[type].label}
                    </button>
                ))}
            </div>

            {/* Timeline */}
            <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 transform md:-translate-x-1/2" />

                {/* Events */}
                <div className="space-y-8">
                    {filteredEvents.map((event, index) => {
                        const config = typeConfig[event.type];
                        const isEven = index % 2 === 0;

                        return (
                            <div
                                key={event.id}
                                className={cn(
                                    'relative flex items-start gap-4 md:gap-8',
                                    'pl-12 md:pl-0',
                                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                                )}
                            >
                                {/* Dot & Icon */}
                                <div
                                    className={cn(
                                        'absolute left-2 md:left-1/2 w-6 h-6 rounded-full flex items-center justify-center transform md:-translate-x-1/2 z-10',
                                        config.color
                                    )}
                                >
                                    <i className={cn(event.icon || config.icon, 'text-white text-sm')} />
                                </div>

                                {/* Content Card */}
                                <div
                                    className={cn(
                                        'flex-1 max-w-full md:max-w-[calc(50%-3rem)] bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md border border-gray-100 dark:border-gray-700',
                                        'hover:shadow-lg transition-shadow'
                                    )}
                                >
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                                            {event.link ? (
                                                <a href={event.link} className="hover:text-orange-color transition-colors">
                                                    {event.title}
                                                </a>
                                            ) : (
                                                event.title
                                            )}
                                        </h3>
                                        <span className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                                            {event.date}
                                        </span>
                                    </div>

                                    {event.subtitle && (
                                        <p className="text-sm text-orange-color mb-2">{event.subtitle}</p>
                                    )}

                                    {event.description && (
                                        <p className="text-sm text-gray-600 dark:text-gray-400">{event.description}</p>
                                    )}
                                </div>

                                {/* Spacer for alternating layout */}
                                <div className="hidden md:block flex-1" />
                            </div>
                        );
                    })}
                </div>
            </div>

            {filteredEvents.length === 0 && (
                <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                    No events found for this filter.
                </p>
            )}
        </div>
    );
}
