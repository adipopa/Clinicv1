import './globals.css';
import Sidebar from '@/components/Sidebar';

export const metadata = {
  title: 'ClinicFlow',
  description: 'Professional Practice Management',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="h-screen flex bg-[#f0f4f8] text-[#1e293b] font-sans overflow-hidden">
        {/* The Sidebar is now a separate, safe-to-use component */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col relative z-10 overflow-hidden">
          {/* Top Header (Static for now) */}
          <header className="h-16 flex items-center justify-between px-8 bg-white/50 backdrop-blur-md border-b border-slate-200 shrink-0">
            <div className="text-lg font-semibold text-slate-800">Overview</div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search records..."
                  className="bg-slate-100 border-none rounded-full px-4 py-1.5 text-sm w-64 focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                />
              </div>
            </div>
          </header>

          {/* Dynamic Page Content */}
          <div className="flex-1 overflow-y-auto p-8">{children}</div>
        </main>
      </body>
    </html>
  );
}
