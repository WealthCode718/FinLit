# Kids store review checklist

Status values:

- **pass** — the current course files already meet the rule.
- **needs-work** — the course code conflicts with the rule. This pack does not edit module pages or `finlit-core.js`, so the conflict is still there.
- **owner-action** — only the owner can finish it (account, identity, a public URL, a decision, or an upload).

Official rules cited below:

- Apple Kids Category and privacy: [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) sections 1.3, 1.5, 2.3.8, and 5.1.4 (guidelines last updated October 16, 2026 on that page). Plain-language version: [Design safe and age-appropriate experiences](https://developer.apple.com/kids/).
- Apple age bands and the lock after approval: [Categories and Discoverability](https://developer.apple.com/app-store/categories/), [Set an app age rating](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/).
- Apple privacy labels: [App privacy details](https://developer.apple.com/app-store/app-privacy-details/).
- Google Play Families (content, ads, SDKs, Teacher Approved opt-in): [Families policies](https://support.google.com/googleplay/android-developer/answer/9893335).
- Families data (AAID and other identifiers): [Data practices in Families apps](https://support.google.com/googleplay/android-developer/answer/11043825).
- Target age groups: [Manage target audience and app content settings](https://support.google.com/googleplay/android-developer/answer/9867159).
- Data safety form: [Provide information for Google Play's Data safety section](https://support.google.com/googleplay/android-developer/answer/10787469). On-device-only data is not “collected” for that form when it is never transmitted off the device.
- Content rating: [Content ratings](https://support.google.com/googleplay/android-developer/answer/9859655).
- COPPA: [Children’s Online Privacy Protection Rule](https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa).

## Blockers

Three behaviors will fail a Kids Category review and a Families review if they ship.

1. **Tutor and Module 1 scoring send a child’s words to Anthropic.** Every module’s `sendTutor` posts to `https://api.anthropic.com/v1/messages` with the typed text and up to the last 10 turns. Example: `module-1-what-is-money.html` (`sendTutor`) and the same call in `src/template.html`, which the later modules are built from. Module 1 also posts the written mastery explanation from `scoreExplain` in that file. No API key is attached, so the tutor cannot reply, but the body still leaves the device. Guideline 1.3 and 5.1.4: Kids Category apps may not send personally identifiable information or device information to third parties, and an app that can share a child’s chat must follow children’s privacy laws. Families policy: APIs not approved for child-directed services must not be used in an app that solely targets children, and personal information from children must be disclosed. COPPA treats text a child submits, when it is sent on, as personal information if it identifies the child, and an open text box will. **needs-work.**
2. **The home page opens an outside site with no parental gate.** `index.html` sets `FEEDBACK_URL` to `https://forms.gle/odfvAUXvkzT9qxp77` and renders “Send feedback” with `target="_blank"`. Guideline 1.3: no links out of the app unless they are behind a parental gate. [Apple’s kids page](https://developer.apple.com/kids/) describes that gate as an adult-level task, not a yes/no question. Families policy also rejects links to sites that violate Play policies, and it requires adult action before a child can hand over personal information. The label says “Grown-ups,” but a child can tap it. **needs-work.**
3. **Every course page loads a Google font.** `index.html` and each `module-*.html` (and `src/template.html`) use `@import url('https://fonts.googleapis.com/css2?family=Fraunces:...')`. The browser then requests font files from `fonts.gstatic.com`. The request carries the device IP address to Google. Guideline 1.3’s limit on third-party services includes network information that can identify a device. There is no analytics SDK here, and the font is not an ad, but it is still a third-party transmission on every screen, including screens a child opens. **needs-work.** Remove the import and ship the font file, or use the system fonts already named in the font stack. `privacy.html` and `support.html` do not load it.

Until item 1 is gone, do not answer “Data Not Collected” and do not answer the content-rating question about sharing typed information with “No.”

## What the code does

| Question | Finding | Status |
| --- | --- | --- |
| Account, name, email, or age collected by the course? | No field asks for them. | pass |
| Progress uploaded? | `finlit-core.js` reads and writes `localStorage` (or `window.storage` if a host provides it). Keys: `modN-state`, `finlit-legacy-xp`, and `finlit-read`. The home page stores `finlit-start` in `index.html`. No request sends those keys. | pass |
| Analytics SDK (page views, crashes, ads measurement)? | None in the HTML or `finlit-core.js`. No `gtag`, Firebase, Sentry, or similar. | pass |
| Ads or in-app purchases? | None. XP cannot be cashed out (`award` in `finlit-core.js`). Module 46 discusses advertising as a lesson. | pass |
| Camera, microphone, contacts, precise location? | Not requested. Read-aloud uses `speechSynthesis` and local files under `audio/`. It does not call `getUserMedia`. | pass |
| Person-to-person chat or public profiles? | No. | pass |
| Same-origin lesson audio? | `finlit-core.js` fetches `audio/mN.json` and plays `audio/c/<id>.mp3`. Those are course files, not a third-party host. | pass |
| Read-aloud voice may be online | The voice picker tries the name “Google US English” before it requires `localService`. A cloud voice can send sentence text to the speech vendor. Recorded clips cover many Module 1–11 lines and avoid that. | needs-work |
| Third-party requests | Anthropic, Google Fonts, and the Google Form, as in the blockers. | needs-work |

`window.storage` is only a fallback for a host page that injects it. The store WebView should not inject it. If it does, progress would sit in that host’s storage instead of `localStorage`.

## Apple Kids Category

| Item | Status | Proof |
| --- | --- | --- |
| App is actually a children’s course, Education category | pass | `index.html` story, 52 modules, `START_POINTS` age labels. Listing copy is in `store/listing.md`. |
| Age band chosen and understood to be permanent | owner-action | Recommend **ages 9–11**. Bands: [categories](https://developer.apple.com/app-store/categories/). Lock: [set an age rating](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/). |
| On-screen “ages 13+” and “ages 5–8” match that band | needs-work | `START_POINTS` in `index.html`. Change the labels to skill, not a 13+ audience, before review. |
| No third-party analytics | pass | No analytics script in the course pages. |
| No third-party advertising | pass | No ad script. Lesson text about ads is not an ad placement (`module-46-ads-and-real-value.html`). |
| No personally identifiable or device information sent to a third party | needs-work | Blockers 1 and 3. Guideline 1.3. |
| No link out without a parental gate | needs-work | `FEEDBACK_URL` in `index.html`. Footer links to `privacy.html` and `support.html` stay inside the app. Those two pages do not link off-site. |
| Parental gate, if any link or purchase remains | needs-work | No gate function exists. A birth year or “Are you an adult?” is not the adult-level task [Apple describes](https://developer.apple.com/kids/). |
| Privacy policy, and it matches the app | pass for the page, owner-action to publish | `privacy.html` describes on-device progress and the three transmissions. It is not on the public site until this branch is merged. URL to enter: `https://wealthcode718.github.io/FinLit/privacy.html`. Guideline 5.1.4. |
| Support URL with a way to contact you | owner-action | `support.html` exists. The email is still `[OWNER: public support email]`. Guideline 1.5. |
| Metadata does not say “for kids” unless the app is in the Kids Category | owner-action | `store/listing.md` uses “made for children” only for a Kids Category listing. Guideline 2.3.8. |
| Age questionnaire matches the content | pass, if you copy `store/listing.md` | No violence, sexuality, substances, gambling, user-to-user chat, or unrestricted web. Expected calculated rating 4+. |
| Privacy nutrition label matches the binary you submit | owner-action | Use the table in the Data safety section below. [App privacy details](https://developer.apple.com/app-store/app-privacy-details/). |
| Screenshots and 1024 × 1024 icon | owner-action | `store/screenshots-plan.md`. |
| Build uploaded | owner-action | Not part of this pack. |

## Google Play Families and Teacher Approved

| Item | Status | Proof |
| --- | --- | --- |
| Target audience includes children, and the groups match the design | needs-work, then owner-action | Select **Ages 6–8** and **Ages 9–12** after the “ages 13+” string changes. Do not select Ages 5 and under. [Families policy](https://support.google.com/googleplay/android-developer/answer/9893335), [target audience](https://support.google.com/googleplay/android-developer/answer/9867159). |
| Content appropriate for those ages | pass | Money lessons, including scams, debt, and ads, are instructional. No sexual content, gore, substance use, or gambling in the modules. |
| Not merely a web view of the website | owner-action | The shell must bundle the files. See `store/accounts.md`. Families requirement 2. |
| Play Console answers match the app | owner-action | Copy `store/listing.md` and this file into the forms. |
| No AAID, SIM serial, build serial, BSSID, MAC, SSID, IMEI, IMSI | pass in the course pages | No advertising-ID or telephony call in the HTML or `finlit-core.js`. The shell must not add `AD_ID`. [Data practices](https://support.google.com/googleplay/android-developer/answer/11043825). |
| No precise location | pass | No location permission in the course pages. |
| SDKs approved for child-directed services | needs-work | The Anthropic messages call is not a local SDK, and it receives child text. Remove it. Google Fonts is also an unapproved third-party load for a child-directed app. |
| Ads: none, so no ad SDK and no personalized ads | pass | Nothing to certify. Do not add AdMob. Families ads section of the [Families policy](https://support.google.com/googleplay/android-developer/answer/9893335). |
| Social features and adult action | pass for social, needs-work for the form | Users do not exchange content with each other. The feedback link can still send a child to a form. |
| Privacy policy matches behavior | pass for the page | `privacy.html`. |
| COPPA, GDPR, and other child-privacy laws | needs-work | On-device progress is fine. The tutor post is not, for a child-directed app, without verifiable parental consent. [COPPA rule](https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa). |
| Teacher Approved opt-in | owner-action | Allowed only after Families compliance. Not guaranteed. [Badge description](https://support.google.com/googleplay/answer/6209531). The policy page says compliant apps can opt in to be rated. |
| Content rating questionnaire | owner-action | Answers are in `store/listing.md`. While the tutor ships, “shares typed information with a third party” is Yes. |
| Data safety form | owner-action | Fill from the next section, for the binary you upload. [Data safety](https://support.google.com/googleplay/android-developer/answer/10787469). |
| Store graphics | owner-action | `store/screenshots-plan.md`. |
| Developer account, identity, and (personal accounts) 12 testers for 14 days | owner-action | `store/accounts.md`. |

## Data safety and Apple privacy labels

Two columns. Submit the column that matches the binary. Do not submit the clean column while the Anthropic or Google Fonts requests are still in the files.

### After the blockers are removed (the build to submit)

Course behavior this column assumes: no Anthropic `fetch`, no Google Fonts import, no `forms.gle` link, read-aloud prefers an on-device voice, shell adds no SDK.

| Question | Answer |
| --- | --- |
| Does the app collect or share any of the listed data types? | No |
| Apple privacy label | Data Not Collected |
| Data encrypted in transit | Not asked when you collect nothing. The app still uses HTTPS if anything remains. |
| Users can request deletion | No remote account. Deleting the app or clearing storage deletes `localStorage`. Say that on `privacy.html`, which already does. |
| Data sold or used for tracking | No |
| Ads | No |
| Play Families: designed for children | Yes. Ages 6–8 and 9–12. |

Google’s form says not to declare data that stays on the device and is never transmitted. That is this column. Proof: `get` / `set` in `finlit-core.js`.

### This code today (do not ship it as a kids app)

| Data | Collected? | Shared? | Type | Purpose | Notes |
| --- | --- | --- | --- | --- | --- |
| Tutor text and Module 1 written answer | Yes, when the child sends it | Yes, with Anthropic | App activity → other user-generated content. Apple: User Content → Other User Content | App functionality | Optional. Not linked to an account, because there is no account. Not tracking. Not ephemeral: a third party receives it and this project does not control how long they keep a failed request. Required for the lessons? No. The lessons run when the call fails. |
| IP address on font load | Yes, on every page view | Yes, with Google (Fonts) | Device or other IDs. Apple: Identifiers, if you treat the font request as a device-level identifier a third party receives | App functionality (showing a typeface) | FinLit’s script does not read the IDFA or Android ID. The font host still sees the IP. |
| Google Form answers | Not sent by the app | The form is a Google page | — | — | Opening `forms.gle` leaves the app. Answers typed there are Google’s collection for the form owner. Disclose it in `privacy.html` (done). It is still an ungated link-out. |
| Progress, XP, vocabulary, resume, read-aloud flag, starting module | On device only | No | Do not declare | — | `localStorage`. |

Also mark, for today’s code: data is not sold; data is not used for tracking by FinLit; the shared text is not required for the app to run.

## Parental gate, if you keep one outside link

Only the feedback URL needs one today. Prefer deleting it for the store build. If it stays:

- Put it behind an adult-level task a child does not already know (Apple).
- Do not use a tappable “I am a grown-up” or a birth year. Google’s definition of adult action includes a PIN, password, or similar, and it must not invite a child to lie about age (Families policy, social-features section).
- The privacy and support footer does not need a gate. Those pages are inside the app and contain no outside links.

## Contact placeholder

| Item | Status |
| --- | --- |
| `privacy.html` and `support.html` mark `[OWNER: public support email]` and `[OWNER: public contact name]` for the owner to replace | owner-action |
| A code comment in `index.html` next to `FEEDBACK_URL` names an email address. Confirm it before publishing. Do not treat the comment as the live contact. | owner-action |

## Accounts

Enrollment, fees, identity checks, and the Play closed-test rule are in `store/accounts.md`. All of that is **owner-action**.
