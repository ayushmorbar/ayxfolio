/**
 * Teaching Page
 * Displays courses and teaching materials
 */

import { siteConfig } from '@/lib/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Teaching | ${siteConfig.title}`,
  description: 'Courses and teaching materials',
};

export default function TeachingPage() {
  return (
    <>
      <div className="border-b border-gray-200 dark:border-gray-700 text-center py-8 mb-8 bg-gray-50 dark:bg-gray-800">
        <h1 className="text-4xl md:text-5xl font-light text-orange-color mb-2">Teaching</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Materials for courses you taught. Replace this text with your description.
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-8">
        <div className="prose dark:prose-invert max-w-none hover:prose-a:text-orange-color prose-a:transition-colors prose-headings:text-gray-900 dark:prose-headings:text-gray-100">
          <p>
            For now, this page is assumed to be a static description of your courses. You can
            convert it to a collection similar to{' '}
            <code className="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-sm font-mono">
              _projects/
            </code>{' '}
            so that you can have a dedicated page for each course.
          </p>
          <p>Organize your courses by years, topics, or universities, however you like!</p>

          <h2>Example Courses</h2>

          <h3>Fall 2024</h3>
          <ul>
            <li>
              <strong>CS 101: Introduction to Computer Science</strong> - A foundational course
              covering programming basics, algorithms, and data structures.
            </li>
            <li>
              <strong>CS 201: Data Structures</strong> - Advanced data structures including trees,
              graphs, and hash tables.
            </li>
          </ul>

          <h3>Spring 2024</h3>
          <ul>
            <li>
              <strong>CS 301: Machine Learning</strong> - Introduction to machine learning
              algorithms and their applications.
            </li>
            <li>
              <strong>CS 401: Deep Learning</strong> - Neural networks, CNNs, RNNs, and
              transformers.
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
