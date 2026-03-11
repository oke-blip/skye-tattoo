"use client";

import { useState } from "react";
import { Send } from "lucide-react";

const STUDIO_WHATSAPP = "6281234567890";

export default function BookingForm() {
  const [name, setName] = useState("");
  const [wa, setWa] = useState("");
  const [artist, setArtist] = useState("");
  const [idea, setIdea] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = [
      `*Skye Tattoo Studio - Consultation Request*`,
      ``,
      `Name: ${name}`,
      `WhatsApp: ${wa}`,
      `Preferred Artist: ${artist || "Any"}`,
      ``,
      `Tattoo idea:`,
      idea,
    ].join("\n");
    const url = `https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-neutral-300">
          Full Name
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full rounded-lg border border-neutral-700 bg-neutral-800/50 px-4 py-3 text-neutral-100 placeholder-neutral-500 outline-none transition focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30"
        />
      </div>
      <div>
        <label htmlFor="wa" className="mb-1.5 block text-sm font-medium text-neutral-300">
          WhatsApp Number
        </label>
        <input
          id="wa"
          type="tel"
          required
          value={wa}
          onChange={(e) => setWa(e.target.value)}
          placeholder="e.g. 08123456789"
          className="w-full rounded-lg border border-neutral-700 bg-neutral-800/50 px-4 py-3 text-neutral-100 placeholder-neutral-500 outline-none transition focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30"
        />
      </div>
      <div>
        <label htmlFor="artist" className="mb-1.5 block text-sm font-medium text-neutral-300">
          Preferred Artist
        </label>
        <select
          id="artist"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
          className="w-full rounded-lg border border-neutral-700 bg-neutral-800/50 px-4 py-3 text-neutral-100 outline-none transition focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30"
        >
          <option value="">Select an artist</option>
          <option value="Felix">Felix</option>
          <option value="Bremmen">Bremmen</option>
          <option value="Keshia">Keshia</option>
        </select>
      </div>
      <div>
        <label htmlFor="idea" className="mb-1.5 block text-sm font-medium text-neutral-300">
          Tattoo Idea
        </label>
        <textarea
          id="idea"
          required
          rows={4}
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Describe your design, placement, size, and style preferences..."
          className="w-full resize-y rounded-lg border border-neutral-700 bg-neutral-800/50 px-4 py-3 text-neutral-100 placeholder-neutral-500 outline-none transition focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30"
        />
      </div>
      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-white py-3.5 font-semibold text-neutral-950 transition hover:bg-neutral-100"
      >
        Send Request
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
