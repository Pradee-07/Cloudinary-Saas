"use client"

import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import VideoCard from "@/components/VideoCard";
import { Video } from "@/types";

function Home() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [videoToDelete, setVideoToDelete] = useState<string | null>(null);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const fetchVideos = useCallback(async () => {
    try {
      const response = await axios.get("/api/videos");
      if (Array.isArray(response.data)) {
        setVideos(response.data);
      } else {
        throw new Error("Unexpected response format");
      }
    } catch (error) {
      console.log(error);
      setError("Failed to fetch videos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  const handleDownload = useCallback((url: string, title: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${title}.mp4`);
    link.setAttribute("target", "_blank");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  const handleDelete = useCallback((id: string) => {
    setVideoToDelete(id);
  }, []);

  const confirmDelete = async () => {
    if (!videoToDelete) return;
    
    try {
      await axios.delete(`/api/videos/${videoToDelete}`);
      setVideos((prev) => prev.filter((video) => video.id !== videoToDelete));
    } catch (error) {
      console.error("Failed to delete video:", error);
      alert("Failed to delete video. Please try again.");
    } finally {
      setVideoToDelete(null);
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10">
        <div className="max-w-4xl space-y-4">
          <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Video Library</p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Explore your uploaded videos
          </h1>
          <p className="text-slate-300 leading-7">
            Quickly browse, preview, and download media assets from your AI SaaS dashboard. Everything is organized responsively for every screen size.
          </p>
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-slate-950/30 ring-1 ring-white/10">
        {loading ? (
          <div className="flex min-h-[240px] items-center justify-center text-slate-300">Loading videos…</div>
        ) : error ? (
          <div className="alert alert-error">{error}</div>
        ) : videos.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-900/70 p-10 text-center text-slate-400">
            No videos available yet. Upload your first video from the upload page.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} onDownload={handleDownload} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </section>

      {/* Delete Confirmation Modal */}
      {videoToDelete && (
        <div className="modal modal-open">
          <div className="modal-box bg-slate-900 border border-white/10 text-white">
            <h3 className="font-bold text-lg">Confirm Deletion</h3>
            <p className="py-4">Are you sure you want to delete this video? This action cannot be undone.</p>
            <div className="modal-action">
              <button 
                className="btn btn-ghost" 
                onClick={() => setVideoToDelete(null)}
              >
                Cancel
              </button>
              <button 
                className="btn btn-error" 
                onClick={confirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
          <div className="modal-backdrop bg-slate-950/60" onClick={() => setVideoToDelete(null)}>
            <button className="cursor-default">close</button>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccessToast && (
        <div className="toast toast-bottom toast-center z-50">
          <div className="alert alert-success text-white border-none shadow-xl bg-emerald-600">
            <span>Video deleted successfully!</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home
