"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { getAbout, saveAbout, AboutData } from "@/actions/about";

// ─── upload helper ──────────────────────────────────────────────────────────
async function uploadFiles(files: FileList | File[], folder: string): Promise<string[]> {
  const formData = new FormData();
  formData.append("folder", folder);
  Array.from(files).forEach((f) => formData.append("files", f));
  const res = await fetch("/api/upload", { method: "POST", body: formData });
  const data = await res.json();
  return data.paths || [];
}

// ─── Drop Zone ──────────────────────────────────────────────────────────────
function DropZone({
  onUpload,
  label,
  folder,
  className = "",
}: {
  onUpload: (paths: string[]) => void;
  label: string;
  folder: string;
  className?: string;
}) {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    async (files: FileList | File[]) => {
      if (!files || files.length === 0) return;
      setUploading(true);
      setProgress("Uploading…");
      try {
        const paths = await uploadFiles(files, folder);
        setProgress("✓ Uploaded");
        onUpload(paths);
        setTimeout(() => setProgress(""), 3000);
      } catch {
        setProgress("Upload failed. Please try again.");
      } finally {
        setUploading(false);
      }
    },
    [folder, onUpload]
  );

  return (
    <div
      className={`relative border-2 border-dashed rounded-xl transition-all duration-200 flex flex-col items-center justify-center gap-2 p-6 cursor-pointer text-center ${
        dragging ? "border-gray-900 bg-gray-50" : "border-gray-200 hover:border-gray-400 hover:bg-gray-50"
      } ${className}`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple={false}
        className="hidden"
        onChange={(e) => e.target.files && handleFiles(e.target.files)}
      />
      {uploading ? (
        <div className="flex flex-col items-center gap-2">
          <div className="w-5 h-5 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin" />
          <p className="text-xs text-gray-500">{progress}</p>
        </div>
      ) : (
        <>
          <svg className="text-gray-400" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
          </svg>
          <p className="text-xs font-semibold text-gray-600">{label}</p>
          <p className="text-[10px] text-gray-400">Drop an image here or click to browse</p>
          {progress && <p className="text-[10px] text-emerald-600 font-semibold">{progress}</p>}
        </>
      )}
    </div>
  );
}

function ImageField({
  label,
  value,
  folder,
  onChange,
}: {
  label: string;
  value: string;
  folder: string;
  onChange: (url: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</label>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <DropZone label="Drop replacement photo" folder={folder} onUpload={(paths) => paths[0] && onChange(paths[0])} className="h-28" />
        {value && (
          <div className="relative h-28 rounded-xl overflow-hidden bg-gray-100">
            <img src={value} className="w-full h-full object-cover" alt="" />
            <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[9px] px-2 py-0.5 rounded font-semibold">Current</div>
          </div>
        )}
      </div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="https://... or /uploads/about/photo.jpg"
        className="px-3 py-2 border border-gray-200 rounded-lg text-xs font-mono focus:outline-none focus:ring-2 focus:ring-gray-900"
      />
    </div>
  );
}

export default function AdminAboutPage() {
  const [about, setAbout] = useState<AboutData | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string>("");

  useEffect(() => {
    getAbout().then(setAbout);
  }, []);

  const save = async (updated: AboutData) => {
    setAbout(updated);
    setSaving(true);
    await saveAbout(updated);
    setSaving(false);
    setSavedAt(new Date().toLocaleTimeString());
  };

  if (!about) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-6 h-6 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin" />
    </div>
  );

  const updateIntro = <K extends keyof AboutData["intro"]>(field: K, value: AboutData["intro"][K]) =>
    setAbout({ ...about, intro: { ...about.intro, [field]: value } });

  const updateTeam = <K extends keyof AboutData["team"]>(field: K, value: AboutData["team"][K]) =>
    setAbout({ ...about, team: { ...about.team, [field]: value } });

  const updateProcess = <K extends keyof AboutData["process"]>(field: K, value: AboutData["process"][K]) =>
    setAbout({ ...about, process: { ...about.process, [field]: value } });

  return (
    <div className="flex flex-col gap-6 pb-24">
      <div className="flex items-end justify-between sticky top-0 bg-[#F8F7F5] z-10 py-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">About Page</h1>
          <p className="text-gray-500 text-sm mt-1">Edit the text and photos shown on the public About page.</p>
        </div>
        <div className="flex items-center gap-3">
          {savedAt && !saving && <span className="text-xs text-emerald-600 font-semibold">Saved {savedAt}</span>}
          <button
            onClick={() => save(about)}
            disabled={saving}
            className="px-5 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-700 transition disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </div>

      {/* ── Intro ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col gap-5">
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">1. Foundation Intro</h2>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Heading</label>
          <input
            value={about.intro.title}
            onChange={(e) => updateIntro("title", e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Paragraphs</label>
          {about.intro.paragraphs.map((p, idx) => (
            <div key={idx} className="flex gap-2 items-start">
              <textarea
                value={p}
                onChange={(e) => {
                  const next = [...about.intro.paragraphs];
                  next[idx] = e.target.value;
                  updateIntro("paragraphs", next);
                }}
                rows={3}
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
              />
              <button
                onClick={() => updateIntro("paragraphs", about.intro.paragraphs.filter((_, i) => i !== idx))}
                className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition"
                title="Remove paragraph"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
          ))}
          <button
            onClick={() => updateIntro("paragraphs", [...about.intro.paragraphs, ""])}
            className="w-fit px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-lg transition border border-gray-200"
          >
            + Add Paragraph
          </button>
        </div>

        <ImageField label="Intro Photo" value={about.intro.image} folder="about/intro" onChange={(url) => updateIntro("image", url)} />
      </div>

      {/* ── Team ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col gap-5">
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">2. The Team (Dark Section)</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Heading</label>
            <input
              value={about.team.title}
              onChange={(e) => updateTeam("title", e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">"Meet the Team" Label</label>
            <input
              value={about.team.membersTitle}
              onChange={(e) => updateTeam("membersTitle", e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Pull Quote</label>
          <textarea
            value={about.team.quote}
            onChange={(e) => updateTeam("quote", e.target.value)}
            rows={2}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Team Bio</label>
          <textarea
            value={about.team.bio}
            onChange={(e) => updateTeam("bio", e.target.value)}
            rows={3}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
          />
        </div>

        <ImageField label="Team Photo" value={about.team.image} folder="about/team" onChange={(url) => updateTeam("image", url)} />

        <div className="flex flex-col gap-3">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Team Members</label>
          {about.team.members.map((member, idx) => (
            <div key={idx} className="flex gap-2 items-center">
              <input
                value={member.name}
                onChange={(e) => {
                  const next = [...about.team.members];
                  next[idx] = { ...next[idx], name: e.target.value };
                  updateTeam("members", next);
                }}
                placeholder="Name"
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
              <input
                value={member.role}
                onChange={(e) => {
                  const next = [...about.team.members];
                  next[idx] = { ...next[idx], role: e.target.value };
                  updateTeam("members", next);
                }}
                placeholder="Role"
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
              <button
                onClick={() => updateTeam("members", about.team.members.filter((_, i) => i !== idx))}
                className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition"
                title="Remove member"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
          ))}
          <button
            onClick={() => updateTeam("members", [...about.team.members, { name: "", role: "" }])}
            className="w-fit px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-lg transition border border-gray-200"
          >
            + Add Team Member
          </button>
        </div>
      </div>

      {/* ── Process ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col gap-5">
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">3. How We Work Timeline</h2>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Section Heading</label>
          <input
            value={about.process.title}
            onChange={(e) => updateProcess("title", e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
        </div>

        <div className="flex flex-col gap-4">
          {about.process.steps.map((step, idx) => (
            <div key={step.id} className="border border-gray-100 rounded-lg p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-400">Step {String(idx + 1).padStart(2, "0")}</span>
                <button
                  onClick={() => updateProcess("steps", about.process.steps.filter((_, i) => i !== idx))}
                  className="px-2 py-1 text-[11px] font-semibold text-red-500 hover:bg-red-50 rounded-lg transition border border-red-100"
                >
                  Remove Step
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  value={step.title}
                  onChange={(e) => {
                    const next = [...about.process.steps];
                    next[idx] = { ...next[idx], title: e.target.value };
                    updateProcess("steps", next);
                  }}
                  placeholder="Step title"
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
              <textarea
                value={step.description}
                onChange={(e) => {
                  const next = [...about.process.steps];
                  next[idx] = { ...next[idx], description: e.target.value };
                  updateProcess("steps", next);
                }}
                rows={3}
                placeholder="Step description"
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
              />
              <ImageField
                label="Step Photo"
                value={step.image}
                folder={`about/process/${step.id}`}
                onChange={(url) => {
                  const next = [...about.process.steps];
                  next[idx] = { ...next[idx], image: url };
                  updateProcess("steps", next);
                }}
              />
            </div>
          ))}
          <button
            onClick={() =>
              updateProcess("steps", [
                ...about.process.steps,
                { id: `step-${Date.now()}`, title: "", description: "", image: "" },
              ])
            }
            className="w-fit px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-lg transition border border-gray-200"
          >
            + Add Step
          </button>
        </div>
      </div>

      <div className="flex items-center justify-end pt-2">
        <button
          onClick={() => save(about)}
          disabled={saving}
          className="px-6 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-700 transition disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
