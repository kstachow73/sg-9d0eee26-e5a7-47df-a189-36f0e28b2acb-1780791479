
import { memo, ReactNode, Suspense } from "react";
import dynamic from "next/dynamic";
import Header from "./Header";
import Footer from "./Footer";
import AnnouncementBanner from "./AnnouncementBanner";

const AccessibilityMenu = dynamic(() => import("@/components/accessibility/AccessibilityMenu"), { 
  ssr: false,
  loading: () => null
});

const ScreenReaderAnnouncement = dynamic(() => import("@/components/accessibility/ScreenReaderAnnouncement"), { 
  ssr: false 
});

const ARIALiveRegions = dynamic(() => import("@/components/accessibility/ARIALiveRegions"), { 
  ssr: false 
});

const SkipToContent = dynamic(() => import("@/components/accessibility/SkipToContent"), { 
  ssr: false 
});

const MobileUXOptimizer = dynamic(() => import("@/components/mobile/MobileUXOptimizer"), { 
  ssr: false 
});

const SwipeableContainer = dynamic(() => import("@/components/mobile/SwipeableContainer"), { 
  ssr: false 
});

const BottomSheet = dynamic(() => import("@/components/mobile/BottomSheet"), { 
  ssr: false 
});

interface LayoutProps {
  children: ReactNode;
}

const Layout = memo(function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Suspense fallback={null}>
        <SkipToContent />
        <ScreenReaderAnnouncement message="Welcome to A Healthier You Counseling Center" />
        <ARIALiveRegions>
          <div className="sr-only" aria-live="polite" aria-atomic="true" id="aria-live-region"></div>
        </ARIALiveRegions>
      </Suspense>
      
      <a href="#main-content" className="skip-to-content sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:p-4 focus:bg-white focus:text-sage-700 focus:outline-none focus:ring-2 focus:ring-sage-500">
        Skip to content
      </a>
      
      <AnnouncementBanner />
      <Header />
      
      <Suspense fallback={<div className="flex-grow pt-40">{children}</div>}>
        <SwipeableContainer>
          <MobileUXOptimizer>
            <main id="main-content" className="flex-grow pt-40">
              {children}
            </main>
          </MobileUXOptimizer>
        </SwipeableContainer>
      </Suspense>
      
      <Footer />
      
      <Suspense fallback={null}>
        <AccessibilityMenu />
        <BottomSheet 
          isOpen={false} 
          onClose={() => {}} 
        >
          <div className="p-4">
            <h2 className="text-lg font-semibold">Quick Actions</h2>
            <div className="mt-2 space-y-2">
              <button className="w-full text-left p-2 hover:bg-sage-50 rounded-md">Schedule Appointment</button>
              <button className="w-full text-left p-2 hover:bg-sage-50 rounded-md">Call Office</button>
              <button className="w-full text-left p-2 hover:bg-sage-50 rounded-md">View Services</button>
            </div>
          </div>
        </BottomSheet>
      </Suspense>
    </div>
  );
});

export default Layout;
