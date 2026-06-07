import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white">

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-20 flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Build Faster with a Modern React Stack
        </h1>

        <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-2xl">
          A production-ready starter UI with authentication, routing, and
          scalable architecture using React and Tailwind CSS.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition">
            Get Started
          </button>

          <button className="px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-900 transition">
            Learn More
          </button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid gap-6 md:grid-cols-3">
        
        <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
          <h3 className="text-xl font-semibold">Fast Performance</h3>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Optimized React components for high performance applications.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
          <h3 className="text-xl font-semibold">Scalable Structure</h3>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Clean architecture ready for large production apps.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
          <h3 className="text-xl font-semibold">Dark Mode Ready</h3>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Built-in support for light and dark themes.
          </p>
        </div>

      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="rounded-2xl bg-blue-600 text-white p-12">
          <h2 className="text-3xl font-bold">
            Ready to build something amazing?
          </h2>

          <p className="mt-4 text-blue-100">
            Start your project today with a clean, scalable foundation.
          </p>

          <button className="mt-6 px-6 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition">
            Start Now
          </button>
        </div>
      </section>

    </div>
  );
};

export default Home;