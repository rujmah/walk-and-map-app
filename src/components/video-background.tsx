"use client";

import { useEffect, useRef, useState } from "react";

interface VideoBackgroundProps {
  videoUrl?: string;
  className?: string;
  useGradient?: boolean;
}

/**
 * Full-page video background component that plays a walking video in a loop
 * Falls back to an animated gradient if no video is available
 * @param videoUrl - URL or path to the video file
 * @param className - Additional CSS classes to apply
 * @param useGradient - Force use of gradient background instead of video
 */
export function VideoBackground({
  videoUrl,
  className = "",
  useGradient = false,
}: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    // Ensure video plays on mount
    if (videoRef.current && videoUrl && !useGradient) {
      videoRef.current.play().catch((error) => {
        console.error("Auto-play was prevented:", error);
      });
    }
  }, [videoUrl, useGradient]);

  // Use gradient if explicitly requested, no video URL provided, or video failed to load
  const showGradient = useGradient || !videoUrl || videoError;

  return (
    <div className={`fixed inset-0 w-full h-full overflow-hidden ${className}`}>
      {showGradient ? (
        // Animated gradient background
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 animate-gradient-shift">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />
        </div>
      ) : (
        <video
          ref={videoRef}
          className="absolute top-0 left-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          onError={() => setVideoError(true)}
        >
          <source src={videoUrl} type="video/mp4" />
          <track kind="captions" />
        </video>
      )}
      {/* Dark overlay for better readability of overlaid content */}
      <div className="absolute inset-0 bg-black/30" />
    </div>
  );
}
