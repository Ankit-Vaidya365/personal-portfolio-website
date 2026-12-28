import { useEffect, useRef, useState } from "react";
import { CHIPS, COMMANDS, HELP } from "../data/content.js";

// A line is a string, or { text, href } when it should be a link.
const toLines = (list) => list.map((line, i) => ({
  ...(typeof line === "string" ? { text: line } : line),
  cls: i === 0 ? "hi" : "",
}));

function respond(cmd) {
  if (cmd === "help") return toLines(HELP);
  if (Object.hasOwn(COMMANDS, cmd)) return toLines(COMMANDS[cmd]);
  if (cmd === "sudo" || cmd.startsWith("sudo "))
    return [{ text: "Nice try. This is a read-only portfolio.", cls: "dim" }];
  return [{ text: `command not found: ${cmd}. Type help.`, cls: "dim" }];
}

const START = [
  { text: "Welcome. Type a command or tap one below. Try help.", cls: "dim" },
  { text: "" },
  { text: "whoami", echo: true },
  ...toLines(COMMANDS.whoami),
  { text: "" },
];

export default function Terminal() {
  const [lines, setLines] = useState(START);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([]);
  const [position, setPosition] = useState(0);
  const output = useRef(null);
  const input = useRef(null);

  useEffect(() => {
    output.current.scrollTop = output.current.scrollHeight;
  }, [lines]);

  function run(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") return setLines([]);
    setLines((old) => [...old, { text: raw.trim(), echo: true }, ...respond(cmd).map((l, i) => ({ ...l, delay: (i + 1) * 55 })), { text: "" }]);
  }

  function runChip(cmd) {
    run(cmd);
    // On touch screens focusing the input would pop the keyboard over the answer.
    if (window.matchMedia("(pointer: fine)").matches) input.current.focus({ preventScroll: true });
  }

  function submit(e) {
    e.preventDefault();
    if (value.trim()) {
      setHistory([...history, value]);
      setPosition(history.length + 1);
    }
    run(value);
    setValue("");
  }

  function onKeyDown(e) {
    if (!history.length || !["ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const next = e.key === "ArrowUp"
      ? Math.max(0, position - 1)
      : Math.min(history.length, position + 1);
    setPosition(next);
    setValue(history[next] ?? "");
  }

  return (
    <div className="term">
      <div className="term-bar">
        <span className="dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="term-title">ankit@portfolio: ~</span>
      </div>
      <div className="term-body" ref={output} role="log" aria-label="Terminal output" tabIndex={0}>
        {lines.map((l, i) => (
          <p key={i} className={`ln ${l.echo ? "cmd" : l.cls ?? ""}`} style={l.delay && { animationDelay: `${l.delay}ms` }}>
            {l.echo && <span className="pfx">$ </span>}
            {l.href ? <a href={l.href}>{l.text}</a> : l.text}
          </p>
        ))}
      </div>
      <div className="chips" role="group" aria-label="Quick commands">
        {CHIPS.map((c) => (
          <button key={c} type="button" onClick={() => runChip(c)}>{c}</button>
        ))}
      </div>
      <form className="term-form" onSubmit={submit} autoComplete="off">
        <label htmlFor="termIn" className="prompt">ankit@portfolio:~$</label>
        <input id="termIn" ref={input} value={value} placeholder="type help" spellCheck="false" autoCapitalize="off"
          onChange={(e) => setValue(e.target.value)} onKeyDown={onKeyDown} />
      </form>
    </div>
  );
}
