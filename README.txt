NAIRNOHXIMSI — CASES FILTER (ADMIN BUILD)
Version: 2.1.3
© 2026 NairnoHximsi. All rights reserved.

ADMIN BUILD
- This is the owner/admin installation.
- Admin remains enabled when Master OFF is used, so the owner can restore user access.
- Manage user access by editing the remote control.json file configured in config.js.

CURRENT USER
- Naveed Co Shakargarh
- License ID: naveed-co-shakargarh

TURN NAVEED OFF OR ON
1. Open control.json in the GitHub repository configured in config.js.
2. Find users -> naveed-co-shakargarh -> enabled.
3. Set enabled to false to disable Naveed, or true to enable Naveed.
4. Commit the change. The user extension checks about once per minute.

MASTER SWITCH
- Set master_enabled to false to disable all user licenses.
- Set master_enabled to true to restore users whose individual enabled value is true.
- Admin build remains available to manage access.

INSTALL
1. Extract this ZIP.
2. Open chrome://extensions, enable Developer mode, click Load unpacked.
3. Select the extracted cases-filter folder.

SECURITY LIMIT
This is basic client-side license control, not tamper-proof security. Do not put GitHub write tokens or passwords in extension files.
