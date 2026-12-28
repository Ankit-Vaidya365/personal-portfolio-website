import { useEffect, useRef, useState } from "react";
import { CHIPS, COMMANDS, HELP } from "../data/content.js";

const toLines = (list) => list.map((text, i) => ({ text, cls: i === 0 ? "hi" : "" }));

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
    setLines((old) => [...old, { text: raw.trim(), echo: true }, ...respond(cmd), { text: "" }]);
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
      <div className="term-body" ref={output} role="log">
        {lines.map((l, i) => (
          <p key={i} className={`ln ${l.echo ? "cmd" : l.cls ?? ""}`}>
            {l.echo && <span className="pfx">$ </span>}{l.text}
          </p>
        ))}
      </div>
      <div className="chips" aria-label="Quick commands">
        {CHIPS.map((c) => (
          <button key={c} type="button" onClick={() => { run(c); input.current.focus({ preventScroll: true }); }}>{c}</button>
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
