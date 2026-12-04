async function showSiteVersion() {
  const badge = document.querySelector(".footer-version");
  if (!badge) return;

  const response = await fetch("./assets/data/site-version.txt", { cache: "no-cache" });
  if (!response.ok) return;

  const revision = (await response.text()).trim();
  if (!/^[0-9a-f]{40}$/.test(revision)) return;

  badge.href = `https://github.com/adam951502/adam951502.github.io/commit/${revision}`;
  badge.querySelector("code").textContent = revision.slice(0, 7);
  badge.hidden = false;
}

showSiteVersion().catch(() => {
  // The portfolio can still be served as plain HTML without deployment metadata.
});
