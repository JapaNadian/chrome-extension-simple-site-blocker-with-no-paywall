# Simple Site Blocker

A free Chrome (Manifest V3) extension for blocking websites with **unlimited named lists** and **unlimited sites per list**. No accounts, no paywall, no tracking — everything is stored locally in `chrome.storage.local`.

## Features
- Create as many block lists as you like (Social, News, Work hours…)
- Toggle each list on/off independently
- Add many sites at once (paste space/comma/newline separated; URLs are normalized)
- Blocking a domain also blocks its subdomains
- Uses `declarativeNetRequest`, so no page content is read

## Install (unpacked)
1. Open `chrome://extensions` and enable **Developer mode**
2. Click **Load unpacked** and select this `site-blocker` folder
