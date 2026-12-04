"use client";
import { useCallback, useState } from "react";
import { byId, type Vid } from "@/content/videos";
import { VideoBelt } from "@/components/home/VideoCarousel";
import VideoPlayerModal from "@/components/VideoPlayerModal";

// A row of performance videos that glides by itself, the same belt as the home page. Hover pauses it and plays
// the silent preview; click opens the full video with sound. The arrows move it one card at a time.
export default function LandingVideos({ slugs }: { slugs: string[] }) {
  const [open, setOpen] = useState<Vid | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const list = slugs.map(byId).filter(Boolean);
  return (
    <>
      <VideoBelt list={list} onOpen={setOpen} stopped={!!open} className="mt-10" />
      <VideoPlayerModal video={open} onClose={close} />
    </>
  );
}
