import { CONTACTS, ROLES } from "../data/content.js";

const find = (label) => CONTACTS.find((c) => c.label === label);

function saveContact() {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Vaidya;Ankit;;;",
    "FN:Ankit Vaidya",
    `TITLE:${ROLES.join(" / ")}`,
    `EMAIL;TYPE=INTERNET:${find("Email").copy}`,
    `TEL;TYPE=CELL:${find("Phone").copy}`,
    `URL:${find("LinkedIn").copy}`,
    "END:VCARD",
    "",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([vcard], { type: "text/vcard" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: "ankit-vaidya.vcf" });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

export default function SaveContact() {
  return (
    <button className="btn" type="button" onClick={saveContact}>Save contact</button>
  );
}
