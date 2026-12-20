import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const DashboardLayout = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    return (
        <div className="min-h-dvh bg-[#090b0f] text-zinc-100">
            {/* Sidebar */}
            <Sidebar isOpen={mobileMenuOpen} onClose={closeMobileMenu} />


            {/* Mobile overlay */}
            {mobileMenuOpen && (
                <button
                    type="button"
                    aria-label="Close navigation overlay"
                    onClick={closeMobileMenu}
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] lg:hidden"
                />
            )}

            {/* Main application area */}
            <div className="min-h-dvh lg:pl-64">
                <Navbar onMenuClick={() => setMobileMenuOpen(true)} />

                <main className="min-h-[calc(100dvh-72px)] p-4 sm:p-6 lg:p-8">
                    <div className="mx-auto w-full max-w-[1600px]">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>


    );
};

export default DashboardLayout;
