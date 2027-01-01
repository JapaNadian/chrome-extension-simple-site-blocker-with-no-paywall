// Shared helpers (loaded by popup and background via importScripts).
const STORAGE_KEY = "lists";

/** Turn user input ("https://www.Reddit.com/r/x", "reddit.com") into "reddit.com". Returns null if invalid. */
function normalizeDomain(input) {
  let s = String(input || "").trim().toLowerCase();
  if (!s) return null;
  s = s.replace(/^[a-z][a-z0-9+.-]*:\/\//, ""); // protocol
  s = s.split(/[/?#]/)[0];                       // path/query/hash
  s = s.replace(/^.*@/, "").replace(/:\d+$/, ""); // userinfo, port
  s = s.replace(/^www\./, "").replace(/\.$/, "");
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(s) && s !== "localhost") return null;
  return s;
}
