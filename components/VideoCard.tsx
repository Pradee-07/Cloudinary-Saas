"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { getCldImageUrl, getCldVideoUrl } from "next-cloudinary";
import { Download, Clock, FileDown, FileUp, Trash2 } from "lucide-react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { filesize } from "filesize";
import { Video } from "@/types";

dayjs.extend(relativeTime);

interface VideoCardProps {
  video: Video;
  onDownload: (url: string, title: string) => void;
  onDelete: (id: string) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onDownload, onDelete }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [previewError, setPreviewError] = useState(false);

  const getThumbnailUrl = useCallback((publicId: string) => {
    return getCldImageUrl({
      src: publicId,
      width: 400,
      height: 225,
      crop: "fill",
      gravity: "auto",
      format: "jpg",
      quality: "auto",
      assetType: "video",
    });
  }, []);

  const getFullVideoUrl = useCallback((publicId: string) => {
    return getCldVideoUrl({
      src: publicId,
      width: 1920,
      height: 1080,
    });
  }, []);

  const getPreviewVideoUrl = useCallback((publicId: string) => {
    return getCldVideoUrl({
      src: publicId,
      width: 400,
      height: 225,
      rawTransformations: ["e_preview:duration_15:max_seg_9:min_seg_dur_1"],
    });
  }, []);

  const formatSize = useCallback((size: number) => {
    return filesize(size);
  }, []);

  const formatDuration = useCallback((seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.round(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  }, []);

  const compressionPercentage =
    video.originalSize > 0
      ? Math.round((1 - video.compressedSize / video.originalSize) * 100)
      : 0;

  useEffect(() => {
    setPreviewError(false);
  }, [isHovered]);

  const handlePreviewError = () => {
    setPreviewError(true);
  };

  return (
    <div
      className="group flex flex-col rounded-[2rem] border border-white/10 bg-slate-900 overflow-hidden shadow-2xl hover:shadow-sky-900/20 hover:border-sky-500/50 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <figure className="aspect-video relative w-full bg-slate-950">
        {isHovered ? (
          previewError ? (
            <div className="w-full h-full flex items-center justify-center bg-slate-900">
              <p className="text-red-400 text-sm font-medium">Preview not available</p>
            </div>
          ) : (
            <video
              src={getPreviewVideoUrl(video.publicId)}
              autoPlay
              muted
              loop
              className="w-full h-full object-cover"
              onError={handlePreviewError}
            />
          )
        ) : (
          <Image
            src={getThumbnailUrl(video.publicId)}
            alt={video.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-xl border border-white/10 px-3 py-1.5 rounded-xl text-xs font-semibold text-white flex items-center shadow-lg">
          <Clock size={14} className="mr-1.5 text-sky-400" />
          {formatDuration(video.duration)}
        </div>
      </figure>
      
      <div className="flex flex-col flex-grow p-6">
        <h2 className="text-xl font-bold text-white mb-2 line-clamp-1">{video.title}</h2>
        <p className="text-sm text-slate-400 mb-6 line-clamp-2 leading-relaxed min-h-[2.5rem]">
          {video.description || "No description provided."}
        </p>
        
        <div className="mt-auto space-y-5">
          <div className="flex justify-between items-center text-xs pb-5 border-b border-white/10">
            <span className="text-slate-500 font-medium">Uploaded {dayjs(video.createdAt).fromNow()}</span>
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-lg font-semibold">
              {compressionPercentage}% compressed
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-3 bg-slate-950/50 p-3 rounded-2xl border border-white/5">
              <div className="p-2.5 bg-slate-800 rounded-xl shadow-inner">
                <FileUp size={18} className="text-slate-300" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500">Original</span>
                <span className="text-sm font-semibold text-slate-200">{formatSize(Number(video.originalSize))}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 bg-sky-950/30 p-3 rounded-2xl border border-sky-500/10">
              <div className="p-2.5 bg-sky-500/20 rounded-xl shadow-inner">
                <FileDown size={18} className="text-sky-400" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-sky-500/70">Compressed</span>
                <span className="text-sm font-semibold text-sky-100">{formatSize(Number(video.compressedSize))}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              className="flex items-center justify-center p-3.5 bg-slate-950 hover:bg-red-500/10 hover:text-red-400 text-slate-400 border border-white/10 hover:border-red-500/30 rounded-2xl transition-all duration-200 shadow-sm"
              onClick={() => onDelete(video.id)}
              title="Delete video"
            >
              <Trash2 size={18} />
            </button>
            <button
              className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-sky-400 hover:bg-sky-300 text-slate-950 rounded-2xl transition-all duration-200 text-sm font-bold shadow-lg shadow-sky-400/20"
              onClick={() => onDownload(getFullVideoUrl(video.publicId), video.title)}
            >
              <Download size={18} />
              Download Video
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
