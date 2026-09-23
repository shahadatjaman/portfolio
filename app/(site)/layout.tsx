import { ProfileSidebar } from "../profile-sidebar";

export const dynamic = "force-static";
export const revalidate = false;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-start justify-center bg-background px-4 py-6 transition-colors duration-300 sm:px-6 lg:items-center lg:px-8 lg:py-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 lg:flex-row lg:items-center lg:gap-6">
        <div className="lg:sticky lg:top-8">
          <ProfileSidebar />
        </div>
        <main id="main-content" className="main-height min-w-0 flex-1 overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
