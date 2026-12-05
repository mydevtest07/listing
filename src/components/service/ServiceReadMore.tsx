"use client";

import { useState } from "react";

export default function ServiceReadMore({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const long = text.length > 260;
  const shown = !long || open ? text : `${text.slice(0, 240).trim()}…`;

  return (
    <div>
      <p className="whitespace-pre-line text-sm leading-7 text-secondary/70">{shown}</p>
      {long ? (
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="mt-2 text-sm font-semibold text-primary hover:text-primary-hover"
        >
          {open ? "Read Less" : "Read More"}
        </button>
      ) : null}
    </div>
  );
}
