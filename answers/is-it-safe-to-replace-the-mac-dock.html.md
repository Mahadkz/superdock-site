<!-- Markdown twin of https://superdock.app/answers/is-it-safe-to-replace-the-mac-dock.html -->

# Is it safe to use a Dock replacement on a Mac?

Short answer. Yes, if you pick the app with care. A good one is notarized by Apple, explains each permission it asks for, and puts Apple's Dock back when you quit. It should never ask you to turn off your Mac's security. Check those things before you install any Dock app, mine included.

By Mahad Kazmi, developer of Superdock. Updated 24 December 2026.

## What decides whether it is safe?

- Who made it. Look for a real name, a way to reach them, and a privacy policy. You are trusting that person.

- Whether Apple has scanned it. Apps from outside the App Store can be notarized, which means Apple checked them for known malware. A notarized app opens with a normal double-click.

- Which permissions it wants. Most Dock apps need Accessibility, because that is how an app sees and moves other apps' windows. Some also ask for Screen Recording to show pictures of your windows.

- What it sends out. An app that can see your windows should tell you plainly whether anything leaves your Mac.

- How you get out. Quitting the app should bring Apple's Dock back.

## Is the Accessibility permission risky?

It is a strong permission, so take it seriously. Apple's advice is to grant it only to apps you know and trust, and to read the app's privacy policy first. You can take it back at any time in System Settings, under Privacy & Security, Accessibility.

## What can you check first?

- Download it from the maker's own site. Avoid copies on download sites.

- Open it normally. If macOS says it can't check the app for malware, stop and ask the maker why.

- Read the privacy page. Look for the words analytics, tracking and account.

- Try quitting it. Apple's Dock should come back. If it doesn't, restart your Mac.

## When should you not install one?

- The app asks you to turn off System Integrity Protection. A Dock app does not need that.

- It is a work Mac and your company decides what goes on it. Ask your IT team first.

- You can't find out who makes it.

## How does Superdock handle it?

I make Superdock, so here are the same answers for my own app.

- Maker: me, Mahad Kazmi. My name and email are on this site.

- Apple's check: it is signed with an Apple Developer ID and notarized.

- Permissions: Accessibility, for previews, Option-Tab and Chrome profile icons. Screen Recording is optional and only adds pictures of your windows.

- What it sends: the app has no analytics and needs no account. It goes online to check for updates and to activate a license.

- Getting out: quit it and Apple's Dock comes back. If Superdock ever crashes, a small helper puts Apple's Dock back for you.

It does not change system files and does not ask you to turn off any protection. It needs a Mac with Apple silicon (M1 or newer) and macOS 14 or later.

## Frequently asked questions

### Does a Dock replacement delete Apple's Dock?

No. Apple's Dock is part of macOS and stays there. The app hides it while it runs.

### How do I remove a Dock replacement?

Quit the app, check that Apple's Dock is back, then drag the app to the Trash.

### Why is Superdock not on the Mac App Store?

It uses private macOS Dock features that the App Store does not allow. You download it from this site instead, and it is still notarized by Apple.

### Can Superdock see my passwords?

It does not read or collect them. It uses window titles and your list of Chrome profiles to work out which window belongs to which profile.

If you get stuck, email me at [hello@superdock.app](mailto:hello@superdock.app) and I will answer you myself.

## Sources

- [Allow accessibility apps to access your Mac, Apple Support](https://support.apple.com/guide/mac-help/allow-accessibility-apps-to-access-your-mac-mh43185/mac)

## Continue reading

- [Mac Dock replacements in 2026: what each one actually changes](https://superdock.app/blog/mac-dock-replacements-2026.html)
- [Superdock next to 10 other Mac dock apps](https://superdock.app/compare/)
