# Screenshot and graphic plan

Capture these after the store build exists (the Capacitor shell on the other branch). Use the real app UI. Do not paste the tutor chat into a store image: that screen posts a child’s words to Anthropic, and it should not be a selling point.

Apple’s spec page and Play’s asset page disagree with older blog posts. The sizes below are the ones those two pages asked for when this plan was written. If App Store Connect shows an empty required slot, fill the slot the console marks required.

- Apple: [Screenshot specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)
- Google Play: [Add preview assets](https://support.google.com/googleplay/android-developer/answer/9866151)
- Apple icon: [App icons](https://developer.apple.com/design/human-interface-guidelines/app-icons)

## Which screens to capture

Take the same six scenes on every device. Portrait. The course column is about 560px wide and centered (`#app` in `index.html`), so tablet shots will show lagoon-colored margins. That is the real layout. Do not stretch the column to fake a tablet design.

| # | Screen | Where | Why it is in the set |
| --- | --- | --- | --- |
| 1 | Home | `index.html` after a little progress | Island banner, XP, the module list. Crop or scroll so the “Send feedback” button is **not** in the shot. That button leaves the app. |
| 2 | Starting point | Home, “Where should we start?” | Shows a grown-up choosing a start. If the “ages 13+” label is still on screen, retake this after that label changes. A Kids listing that stops at age 11 should not show “13+”. |
| 3 | Module home | `module-1-what-is-money.html` | Three lessons plus the mastery check, locked in order. |
| 4 | A lesson | Module 1, the island story, before a quiz | Shows Kai, short text, and a large Next button. |
| 5 | Practice | Module 1, Market Day, or Module 3, coins | Shows that lessons are activities, not only paragraphs. |
| 6 | Mastery | The lantern screen at the end of a passed module | “Module complete” and the words the learner now owns. |

Optional seventh, only if you still have room: the “Read to me” control on a Module 1 screen, so parents can see lessons are read aloud. Do not include the software keyboard, a notification, or a status-bar carrier name. Battery, Wi-Fi, and cell indicators should look full if the status bar is visible (Play’s screenshot rules).

Do not add a marketing caption that covers more than a small strip. Apple and Google both reject shots that are mostly slogans, price, or “best app” claims. The first three shots should be the product itself.

Suggested order: 1, 4, 5, 6, 3, 2.

## Apple sizes

1 to 10 screenshots per size. JPEG or PNG. No transparency.

The spec page’s summary says an iPhone app must include at least one screenshot for **iPhone with Dynamic Island (medium display)**. The table also says the large Face ID size is required when no **Dynamic Island (large)** set is uploaded. Upload both sets so neither rule is empty. App Store Connect scales the other iPhone sizes.

| Slot | Upload this portrait size | Also accepted | Required? |
| --- | --- | --- | --- |
| iPhone, Dynamic Island, medium (iPhone 16 / 17 class) | **1206 × 2622** | 1179 × 2556 | Yes, this is the size the summary says you must provide |
| iPhone, Dynamic Island, large (Pro Max / Plus / Air class) | **1320 × 2868** | 1290 × 2796 or 1260 × 2736 | Upload it too. If this set is missing, the 6.5-inch / Face ID large slot becomes required (1284 × 2778 or 1242 × 2688) |
| iPad 13-inch | **2064 × 2752** | 2048 × 2732 | Required if the iOS app supports iPad. Capacitor projects often include iPad. If the shell is iPhone-only, say so in App Store Connect and skip this row |

Landscape is the same pair of numbers swapped. This app is portrait. Do not upload landscape.

How to capture the iPhone medium set: iPhone 16 or 17 simulator (or a later Pro that is not a Max), portrait, 100% scale, screenshot of the window contents rather than a bezel. Confirm the pixel size before upload. For the large set, use a Pro Max or iPhone Air simulator and check that you landed on 1320 × 2868, 1290 × 2796, or 1260 × 2736.

iPad: 13-inch iPad Pro simulator, portrait. The page will look like a phone column on a wide lagoon background. That is acceptable if it matches the app. Four to six of the scenes above are enough.

App icon (not a screenshot): **1024 × 1024 PNG, no transparency, no rounded corners, no text that claims a ranking.** Apple masks the icon. The course has `banner.jpg` (the island scene on the home page). It is not an icon. The owner supplies the icon.

## Google Play sizes

[Add preview assets](https://support.google.com/googleplay/android-developer/answer/9866151). PNG or JPEG, up to 8 MB each, no extra bezel.

| Asset | Spec | How many | Capture |
| --- | --- | --- | --- |
| Phone screenshots | Each side 320–3840 px. Long side at most 2.3× the short side. Use **9:16**. Practical file: **1080 × 1920** | 2–8. Upload **at least 4** at 1080 px or wider so the listing can qualify for Play’s large screenshot placements (those want at least four shots, minimum 1080 × 1920 portrait) | Phone emulator, portrait, the six scenes. Drop scene 2 if the “13+” label is still visible |
| 7-inch tablet | Minimum side **1080**, maximum **7680**. 9:16 portrait, so at least **1080 × 1920** | Play asks for at least **4** when you add tablet shots. Add them if the app can be installed on tablets, which a normal Android target does | 7-inch tablet emulator, same scenes, same centered column |
| 10-inch tablet | Same pixel rules as 7-inch | At least **4** | 10-inch tablet emulator. A 1200 × 1920 or 1600 × 2560 portrait shot is inside the limits if the aspect is 9:16. **1080 × 1920** is the safe file if you reuse the phone shots only when the tablet UI is actually identical. Prefer a real tablet capture so the margins match the device |
| Feature graphic | **1024 × 500**, JPEG or 24-bit PNG, no alpha | 1 | Island banner art, Kai, lagoon and night colors. Keep the title and Kai out of the far left and right edges; Play crops those. No store badges, no “best”, no price |
| App icon | **512 × 512, 32-bit PNG with alpha**, max 1024 KB | 1 | Same artwork as the Apple icon, square, no ranking text. This is the store icon. The launcher icon inside the Android project is separate and belongs to the shell work |

Foldables, Wear, TV, car, and XR screenshots are not required unless that shell actually supports those devices. Do not upload them for a phone-and-tablet course.

Alt text: Play asks for alt text on graphics, about 140 characters, without starting “image of”. Examples:

- Home: “FinLit home page with the island banner and the list of money modules.”
- Lesson: “A short lesson about what money is, with Kai on the island.”
- Mastery: “A module-complete screen with a lantern and the words the learner earned.”

## Clean status bar

Hide the demo banner and any “early access” feedback row if it would appear in the crop. The feedback control is a policy problem as well as an ugly screenshot (`FEEDBACK_URL` in `index.html`).

Notification shade empty. No personal names in the status bar. No debug overlays.

## File names

Keep a folder outside the app binary, for example on the owner’s machine:

```
apple-iphone-medium-1206x2622/
apple-iphone-large-1320x2868/
apple-ipad-13-2064x2752/
play-phone-1080x1920/
play-tablet-7-1080x1920/
play-tablet-10-1080x1920/
play-feature-1024x500.png
play-icon-512.png
apple-icon-1024.png
```

Number files `01-home` through `06-mastery` so the store order is obvious.
