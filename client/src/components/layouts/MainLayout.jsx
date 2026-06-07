import React from "react";
import { Link, Outlet } from "react-router-dom";
import Header from "./Header";

const MainLayout = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
        
            {/* Page Content */}
            <main className="flex-1">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 text-center text-sm py-4 text-gray-500 dark:text-gray-400">
                © {new Date().getFullYear()} MyApp. All rights reserved.
            </footer>
        </div>
    );
};

export default MainLayout;