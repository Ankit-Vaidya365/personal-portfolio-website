import { LINE_ICONS, LOGOS } from "../data/icons.js";

export default function SkillIcon({ name }) {
  const logo = LOGOS[name];
  const paths = logo ?? LINE_ICONS[name];
  if (!paths) return null;
  // The Kali dragon is drawn in hairlines, so it gets a bolder outline to hold up at this size.
  const thin = name === "Kali Linux" ? " thin" : "";
  return (
    <svg className={logo ? `icon logo${thin}` : "icon"} viewBox="0 0 24 24" aria-hidden="true">
      {paths.map((d) => <path key={d} d={d} />)}
    </svg>
  );
}
