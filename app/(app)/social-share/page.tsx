"use client"

import React, { useState, useEffect, useRef } from 'react'
import { CldImage } from 'next-cloudinary'

const socialFormats = {
  "Instagram Square (1:1)": { width: 1080, height: 1080, aspectRatio: "1:1" },
  "Instagram Portrait (4:5)": { width: 1080, height: 1350, aspectRatio: "4:5" },
  "Twitter Post (16:9)": { width: 1200, height: 675, aspectRatio: "16:9" },
  "Twitter Header (3:1)": { width: 1500, height: 500, aspectRatio: "3:1" },
  "Facebook Cover (205:78)": { width: 820, height: 312, aspectRatio: "205:78" },
}

type SocialFormat = keyof typeof socialFormats

export default function SocialShare() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [selectedFormat, setSelectedFormat] = useState<SocialFormat>("Instagram Square (1:1)")
  const [isUploading, setIsUploading] = useState(false)
  const [isTransforming, setIsTransforming] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (uploadedImage) {
      setIsTransforming(true)
    }
  }, [selectedFormat, uploadedImage])

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    setIsUploading(true)
    setUploadError(null)
    const formData = new FormData()
    formData.append("file", file)

    try {
      const response = await fetch("/api/image-upload", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) throw new Error("Failed to upload image")

      const data = await response.json()
      setUploadedImage(data.publicId)
    } catch (error) {
      console.log(error)
      setUploadError("Failed to upload image. Please try again.")
    } finally {
      setIsUploading(false)
    }
  }

  const handleDownload = () => {
    if (!imageRef.current) return

    fetch(imageRef.current.src)
      .then((response) => response.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement("a")
        link.href = url
        link.download = `${selectedFormat.replace(/\s+/g, "_").toLowerCase()}.png`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        window.URL.revokeObjectURL(url)
      })
  }

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10">
        <div className="max-w-4xl space-y-4 text-center">
          <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Social Share</p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Create share-ready social images
          </h1>
          <p className="text-slate-300 leading-7">
            Upload an image, choose the perfect format, and download a polished asset optimized for each platform.
          </p>
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-slate-950/30 ring-1 ring-white/10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-white">Upload an image</h2>
              <p className="text-slate-400">
                Choose your source image and transform it into the best layout for social networks.
              </p>
            </div>
            <div className="space-y-4">
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text text-white">Choose an image file</span>
                </label>
                <input
                  type="file"
                  onChange={handleFileUpload}
                  className="file-input file-input-bordered file-input-primary w-full"
                />
              </div>
              {isUploading && (
                <div className="rounded-3xl bg-slate-900/80 p-4 text-center text-slate-300">
                  <progress className="progress progress-primary w-full"></progress>
                  <p className="mt-3 text-sm">Uploading image…</p>
                </div>
              )}
              {uploadError && <div className="alert alert-error">{uploadError}</div>}
            </div>
          </div>

          <div className="space-y-4 rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6">
            <h2 className="text-lg font-semibold text-white">Format preview</h2>
            <div className="form-control">
              <label className="label">
                <span className="label-text text-slate-300">Select a social media format</span>
              </label>
              <select
                className="select select-bordered w-full bg-slate-950 text-white"
                value={selectedFormat}
                onChange={(e) => setSelectedFormat(e.target.value as SocialFormat)}
              >
                {Object.keys(socialFormats).map((format) => (
                  <option key={format} value={format}>
                    {format}
                  </option>
                ))}
              </select>
            </div>
            {uploadedImage ? (
              <div className="rounded-3xl border border-white/10 bg-black/20 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-white">Preview</h3>
                    <p className="text-sm text-slate-400">Tap download when ready.</p>
                  </div>
                </div>
                <div className="relative mt-4 overflow-hidden rounded-3xl bg-slate-950">
                  {isTransforming && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-950/75">
                      <span className="loading loading-spinner loading-lg"></span>
                    </div>
                  )}
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-3xl bg-slate-800">
                    <CldImage
                      width={socialFormats[selectedFormat].width}
                      height={socialFormats[selectedFormat].height}
                      src={uploadedImage}
                      sizes="100vw"
                      alt="transformed image"
                      crop="fill"
                      aspectRatio={socialFormats[selectedFormat].aspectRatio}
                      gravity="auto"
                      ref={imageRef}
                      onLoad={() => setIsTransforming(false)}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-primary mt-4 w-full"
                  onClick={handleDownload}
                >
                  Download for {selectedFormat}
                </button>
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-950/70 p-6 text-center text-slate-400">
                Upload an image to preview different social media formats.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
