/**
 * Custom 404 Not Found Page
 */

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-20 text-center flex flex-col items-center justify-center min-h-[60vh]">
      <h1 className="text-9xl font-bold text-orange-color mb-4 opacity-80">404</h1>
      <h2 className="text-3xl font-semibold text-gray-800 dark:text-gray-100 mb-6">
        Page Not Found
      </h2>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-lg">
        Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center px-6 py-3 bg-orange-color hover:bg-orange-600 text-white font-medium rounded-lg transition-colors shadow-sm hover:shadow-md"
      >
        <i className="ti ti-home me-2 text-xl" />
        Go Home
      </Link>
    </div>
  );
}
