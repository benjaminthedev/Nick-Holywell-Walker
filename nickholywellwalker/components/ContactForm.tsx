"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [note, setNote] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus("error");
      setNote("The contact form isn’t switched on yet.");
      return;
    }

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    // Honeypot — bots fill this; real users never see it
    if (data.botcheck) {
      setStatus("sent");
      setNote("");
      form.reset();
      return;
    }

    setStatus("sending");
    setNote("Sending…");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: data.name,
          email: data.email,
          message: data.message,
          from_name: "nickholywellwalker.com",
          subject: `Website message from ${String(data.name || "visitor")}`,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("submit failed");

      form.reset();
      setStatus("sent");
      setNote("");
    } catch {
      setStatus("error");
      setNote("Sorry, that didn’t send. Please try again in a moment.");
    }
  }

  if (status === "sent") {
    return (
      <div className="max-w-sm border border-[#c4c4c4] bg-white px-4 py-3.5 text-sm text-[#1c1c1c]">
        Thanks, your message has been sent. Nick will be in touch soon.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-sm flex-col gap-4"
    >
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <label className="flex flex-col gap-1 text-sm text-[#1c1c1c]">
        <span>Name:</span>
        <input
          type="text"
          name="name"
          required
          autoComplete="name"
          placeholder="Enter Name"
          className="min-h-10 border border-[#c4c4c4] bg-white px-2 py-1.5 text-base text-[#333] outline-none placeholder:text-zinc-400 focus:border-[#1c1c1c]"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm text-[#1c1c1c]">
        <span>Email:</span>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Enter Email"
          className="min-h-10 border border-[#c4c4c4] bg-white px-2 py-1.5 text-base text-[#333] outline-none placeholder:text-zinc-400 focus:border-[#1c1c1c]"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm text-[#1c1c1c]">
        <span>Message:</span>
        <textarea
          name="message"
          rows={5}
          placeholder="Enter Your Message"
          className="min-h-[150px] resize-y border border-[#c4c4c4] bg-white px-2 py-1.5 text-base text-[#333] outline-none placeholder:text-zinc-400 focus:border-[#1c1c1c]"
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mx-auto mt-1 min-h-10 w-[129px] border border-[#6b6b6b] bg-white text-sm text-[#6b6b6b] transition-colors hover:bg-[#f2f2f2] disabled:opacity-60"
      >
        Submit
      </button>

      {note ? (
        <p className="text-center text-xs text-[#6b6b6b]" role="status">
          {note}
        </p>
      ) : null}
    </form>
  );
}
