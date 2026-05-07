"use client"
import React, { useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'

function VideoUpload() {
  const [file, setFile] = useState<File | null>(null)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [isUploading, setIsUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)

  const router = useRouter()
  const MAX_FILE_SIZE = 70 * 1024 * 1024

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file || isUploading) return

    if (file.size > MAX_FILE_SIZE) {
      setUploadError("File size too large. Please choose a file under 70 MB.")
      return
    }

    setUploadError(null)
    setIsUploading(true)
    const formData = new FormData()
    formData.append("file", file)
    formData.append("title", title)
    formData.append("description", description)
    formData.append("originalSize", file.size.toString())

    try {
      await axios.post("/api/video-upload", formData)
      setShowPopup(true)
    } catch (error) {
      console.log(error)
      setUploadError("Upload failed. Please try again.")
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Upload center</p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Add a new video asset
          </h1>
          <p className="text-slate-300 leading-7">
            Upload your video file in one click. The upload form is responsive and styled to make every step feel clear and fast.
          </p>
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-slate-950/30 ring-1 ring-white/10">
        <form onSubmit={handleSubmit} className="space-y-6">
          {uploadError && <div className="alert alert-error">{uploadError}</div>}
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-3">
              <label className="label">
                <span className="label-text text-white">Title</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input input-bordered w-full bg-slate-900 text-white"
                required
              />
            </div>
            <div className="space-y-3">
              <label className="label">
                <span className="label-text text-white">Description</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="textarea textarea-bordered w-full bg-slate-900 text-white"
              />
            </div>
          </div>
          <div className="space-y-3">
            <label className="label">
              <span className="label-text text-white">Video File</span>
            </label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="file-input file-input-bordered w-full bg-slate-900 text-white"
              required
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary w-full sm:w-auto flex items-center justify-center gap-2"
            disabled={isUploading}
          >
            {isUploading ? (
              <>
                <span className="loading loading-spinner"></span>
                Uploading...
              </>
            ) : (
              "Upload Video"
            )}
          </button>
        </form>
      </section>
    </div>
  )
}

export default VideoUpload
</button>
        </form>
      </section>

      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="modal-box bg-slate-900 border border-white/10 shadow-2xl">
            <h3 className="font-bold text-2xl text-white mb-2">Upload Complete!</h3>
            <p className="text-slate-300">Your video has been uploaded and processed successfully.</p>
            <div className="modal-action mt-6">
              <button 
                className="btn btn-primary w-full" 
                onClick={() => router.push('/home')}
              >
                Go to Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default VideoUpload
