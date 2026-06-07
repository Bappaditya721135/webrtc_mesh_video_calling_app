import React, { useState } from "react";

const Dashboard = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white flex">

      {/* SIDEBAR */}
      <aside
        className={`fixed md:static z-40 w-64 h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transform transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-6 text-xl font-bold border-b border-gray-200 dark:border-gray-800">
          MyDashboard
        </div>

        <nav className="p-4 space-y-2 text-sm">
          <a className="block px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
            Overview
          </a>
          <a className="block px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
            Analytics
          </a>
          <a className="block px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
            Projects
          </a>
          <a className="block px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
            Settings
          </a>
        </nav>
      </aside>

      {/* MAIN */}
      <div className="flex-1 md:ml-64">

        {/* TOP BAR */}
        <header className="h-16 flex items-center justify-between px-6 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">

          <button
            className="md:hidden text-xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>

          <h1 className="text-lg font-semibold">Dashboard</h1>

          <div className="w-8 h-8 rounded-full bg-blue-600"></div>
        </header>

        {/* CONTENT */}
        <main className="p-6 space-y-6">

          {/* STATS */}
          <div className="grid gap-6 md:grid-cols-3">

            <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
              <p className="text-sm text-gray-500">Users</p>
              <h2 className="text-2xl font-bold mt-2">12,430</h2>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
              <p className="text-sm text-gray-500">Revenue</p>
              <h2 className="text-2xl font-bold mt-2">$34,890</h2>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
              <p className="text-sm text-gray-500">Active Sessions</p>
              <h2 className="text-2xl font-bold mt-2">1,204</h2>
            </div>

          </div>

          {/* ACTIVITY */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>

            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li>✔ User John signed in</li>
              <li>✔ New project "Analytics UI" created</li>
              <li>✔ Payment received from client</li>
              <li>✔ Server deployment completed</li>
            </ul>
          </div>

        </main>
      </div>
    </div>
  );
};

export default Dashboard;