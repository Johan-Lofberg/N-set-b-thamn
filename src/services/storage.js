const KEY_SETTINGS = "hamn.settings";
const KEY_ROSTER = "hamn.roster";
export const getSettings = () =>
  JSON.parse(localStorage.getItem(KEY_SETTINGS) || "{}");
export const saveSettings = (s) =>
  localStorage.setItem(KEY_SETTINGS, JSON.stringify(s));
export const getRoster = () =>
  JSON.parse(localStorage.getItem(KEY_ROSTER) || "[]");
export const saveRoster = (rows) =>
  localStorage.setItem(KEY_ROSTER, JSON.stringify(rows));
