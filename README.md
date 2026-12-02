Pongo! Mobile PWA v0.2.0 — playtest candidate
Deploy only the contents of `site/` (including icons and sw.js) to a static HTTPS host. Keep paths relative and files together. No backend or external dependencies. This is human versus local computer opponents, not network multiplayer. The package retains the v0.1.0 icons and scoped cache infrastructure, updated cache name and asset list. The approved Alpha 4A.8.2 baseline remains unchanged. No preview controls.
GitHub Pages
Create a repository (public repositories are supported on GitHub Free; public hosting is not access-controlled).
Upload the contents of site/ to the repository root, preserving the icons folder.
Settings > Pages > Deploy from a branch > main / (root) > Save.
Open the HTTPS URL shown by Pages. Wait for offline-ready status before testing offline.
Phone installation
On iPhone open the URL in Safari, Share > Add to Home Screen. On Android open in Chrome, menu > Install app or Add to Home screen (wording varies). Launch from the icon. Test a match online, then close/reopen in airplane mode. Offline cache does not save an in-progress match across reloads. Sound is optional and temporary. Browser storage can be evicted. Updates may require closing all Pongo tabs before reopening.
Verification status
Candidate only; no public release or tactical reacceptance. See VERIFICATION.md. Localhost navigation was blocked by the execution environment; actual service-worker registration, offline launch, HTTPS deployment and physical devices are unverified. Do not interpret offline infrastructure as a passed offline test.
