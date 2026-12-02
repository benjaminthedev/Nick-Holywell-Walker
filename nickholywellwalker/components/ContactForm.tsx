"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sent");
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-sm flex-col gap-4">
      <label className="flex flex-col gap-1 text-sm text-black">
        <span>Name:</span>
        <input
          type="text"
          name="name"
          required
          placeholder="Enter Name"
          className="border border-zinc-400 bg-zinc-100 px-2 py-1.5 text-sm outline-none placeholder:text-zinc-400 focus:border-black"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm text-black">
        <span>Email:</span>
        <input
          type="email"
          name="email"
          required
          placeholder="Enter Email"
          className="border border-zinc-400 bg-zinc-100 px-2 py-1.5 text-sm outline-none placeholder:text-zinc-400 focus:border-black"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm text-black">
        <span>Message:</span>
        <textarea
          name="message"
          rows={5}
          placeholder="Enter Your Message"
          className="resize-y border border-zinc-400 bg-zinc-100 px-2 py-1.5 text-sm outline-none placeholder:text-zinc-400 focus:border-black"
        />
      </label>

      <button
        type="submit"
        className="mx-auto mt-2 border border-black bg-white px-8 py-1.5 text-sm text-black transition-colors hover:bg-black hover:text-white"
      >
        Submit
      </button>

      {status === "sent" ? (
        <p className="text-center text-xs text-zinc-600">Form received.</p>
      ) : null}
    </form>
  );
}
