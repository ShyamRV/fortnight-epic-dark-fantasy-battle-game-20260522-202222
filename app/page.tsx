import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl w-full text-center space-y-8">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white">
          Welcome to Next.js
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          A modern web application built with Next.js 14, TypeScript, and Tailwind CSS
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">
              Fast
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Optimized for performance with server-side rendering and static generation
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">
              Modern
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Built with the latest React features and best practices
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">
              Scalable
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Designed to grow with your project from prototype to production
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
