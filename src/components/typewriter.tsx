"use client";

import { useEffect, useState } from "react";

export function Typewriter({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    const done = text === word;
    const empty = text === "";

    let delay = deleting ? 40 : 90;
    if (done && !deleting) delay = 1600;
    if (empty && deleting) delay = 400;

    const tick = setTimeout(() => {
      if (done && !deleting) {
        setDeleting(true);
      } else if (empty && deleting) {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(tick);
  }, [text, deleting, index, words]);

  return (
    <span className="text-accent">
      {text}
      <span className="caret-blink ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-accent" />
    </span>
  );
}
