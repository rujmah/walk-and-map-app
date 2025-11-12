"use client";

import { ThemeSwitcher } from "@/components/theme-switcher";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VideoBackground } from "@/components/video-background";
import { WalkingMap } from "@/components/walking-map";

/**
 * Home page featuring a full-page walking video background with an interactive map overlay
 * @returns The complete homepage layout as a React element
 */
export default function Home() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Full-page video background */}
      <VideoBackground />

      {/* Content overlay */}
      <div className="relative z-10 w-full h-full p-4 sm:p-6 lg:p-8">
        {/* Header with title and theme switcher */}
        <header className="flex items-start justify-between mb-4 sm:mb-6">
          <div className="bg-black/50 backdrop-blur-sm rounded-lg p-4 sm:p-6">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              Walk & Map
            </h1>
            <p className="text-sm sm:text-base text-white/90 mt-2">
              Experience immersive walking videos with live route tracking
            </p>
          </div>
          <div className="bg-black/50 backdrop-blur-sm rounded-lg p-2">
            <ThemeSwitcher />
          </div>
        </header>

        {/* Main content area with map */}
        <main className="h-[calc(100vh-180px)] sm:h-[calc(100vh-200px)]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
            {/* Map card - takes full width on mobile, right 2/3 on desktop */}
            <Card className="lg:col-span-2 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-2xl overflow-hidden h-full">
              <CardHeader className="pb-3">
                <CardTitle className="text-xl sm:text-2xl">
                  Walking Route
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 h-[calc(100%-80px)]">
                <WalkingMap className="w-full h-full" animateProgress={true} />
              </CardContent>
            </Card>

            {/* Info panel - hidden on mobile, visible on desktop */}
            <Card className="hidden lg:block bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-2xl h-full overflow-auto">
              <CardHeader>
                <CardTitle className="text-xl">Walk Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Route Info</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">
                        Distance:
                      </span>
                      <span className="font-medium">2.3 km</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">
                        Duration:
                      </span>
                      <span className="font-medium">28 min</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">
                        Location:
                      </span>
                      <span className="font-medium">San Francisco</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <h3 className="font-semibold text-lg mb-2">Features</h3>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">●</span>
                      <span>Real-time route animation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">●</span>
                      <span>Interactive map controls</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">●</span>
                      <span>Start and end markers</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">●</span>
                      <span>Smooth video background</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <h3 className="font-semibold text-lg mb-2">Controls</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Use the map controls to zoom in/out and pan around. The blue
                    line shows the walking route, and the animated marker
                    indicates current progress.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
