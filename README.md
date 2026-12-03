# GitKit
Independent GitHub web client with a customizable workspace. Early prototype, not full GitHub parity.

## Run
Node 20+, npm install. Register an OAuth app at GitHub developer settings with callback BASE_URL/callback. Set GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, SESSION_SECRET (random strong value), BASE_URL (exact origin), then npm start. Never commit secrets. OAuth requests broad repository permissions; review before authorizing.

## Status
Repository browsing, file editing, issue creation, repository creation, read-only PR/commit/branch/action/release views, 102 color presets, local notes, compact/focus modes and URL wallpapers. Uploaded wallpapers are temporary. No production session store, native installers, plugin marketplace or complete GitHub parity yet. Use HTTPS and replace the development session store before public deployment. No end-to-end testing performed.
