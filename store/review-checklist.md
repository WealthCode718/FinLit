# Kids store review checklist

Status values:

- **pass** — the current course files already meet the rule.
- **needs-work** — the course code still conflicts with the rule.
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

## What the code does

No personal data is collected, and lesson progress does not leave the device.

| Question | Finding | Status |
| --- | --- | --- |
| Account, name, email, or age collected by the course? | No field asks for them. | pass |
| Progress uploaded? | `finlit-core.js` reads and writes `localStorage`. Keys: `modN-state`, `finlit-legacy-xp`, and `finlit-read`. The home page stores `finlit-start` in `index.html`. No request sends those keys. | pass |
| Analytics SDK (page views, crashes, ads measurement)? | None in the HTML or `finlit-core.js`. No `gtag`, Firebase, Sentry, or similar. | pass |
| Ads or in-app purchases? | None. XP cannot be cashed out (`award` in `finlit-core.js`). Module 46 discusses advertising as a lesson. | pass |
| Camera, microphone, contacts, precise location? | Not requested. Read-aloud uses `speechSynthesis` and local files under `audio/`. It does not call `getUserMedia`. | pass |
| Person-to-person chat or public profiles? | No. Nothing a learner types is sent off the device. | pass |
| Same-origin lesson audio and typeface? | `finlit-core.js` fetches `audio/mN.json` and plays `audio/c/<id>.mp3`. Pages load `fonts/fraunces.css` and the `.woff2` files next to it. Those are course files. | pass |
| Read-aloud voice | `isLocalVoice` in `finlit-core.js` keeps a voice only when `localService` is true and the voice name does not contain “google”. If no on-device voice exists, the line is skipped. | pass |
| Outside links | The only one is `FEEDBACK_URL` in `index.html` (`https://forms.gle/odfvAUXvkzT9qxp77`). “Send feedback” calls `openGrownup`. The form opens only after a grown-up answers the multiplication question. `tools/check-links` allows that address and no other. | pass |
| Advertising identifier | `android/app/src/main/AndroidManifest.xml` requests `INTERNET` and does not request `AD_ID`. | pass |

`get` and `set` in `finlit-core.js` try `window.storage` first and, when that host storage is absent, use `localStorage`. The store app does not provide `window.storage`, so progress stays in `localStorage` on the device.

## Apple Kids Category

| Item | Status | Proof |
| --- | --- | --- |
| App is a children’s course, Education category | pass | `index.html`, 52 modules, `START_POINTS`. Listing copy is in `store/listing.md`. |
| Age band chosen and understood to be permanent | owner-action | Recommend **ages 9–11**. The on-screen starts are ages 5–8, 8–10, and 10–12. There is no older start. Bands: [categories](https://developer.apple.com/app-store/categories/). Lock: [set an age rating](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/). |
| No third-party analytics | pass | No analytics script in the course pages. |
| No third-party advertising | pass | No ad script. Lesson text about ads is not an ad placement (`module-46-ads-and-real-value.html`). |
| No personally identifiable or device information sent to a third party | pass | Lessons, scores, and read-aloud stay on the device. Guideline 1.3. The feedback form is a separate Google page a grown-up chooses to open. FinLit does not send what is typed there. |
| No link out without a parental gate | pass | `openGrownup` / `tryGrownup` in `index.html`. Footer links to `privacy.html` and `support.html` stay inside the app. |
| Parental gate for the feedback form | pass | The check is a multiplication of two numbers from 7 to 12, not a yes/no “Are you an adult?” and not a birth year. Cancel does not open the page. [Apple’s kids page](https://developer.apple.com/kids/). |
| Privacy policy matches the app | pass for the page, owner-action to publish | `privacy.html`. URL to enter once this is on the public site: `https://wealthcode718.github.io/FinLit/privacy.html`. Guideline 5.1.4. |
| Support URL with a way to contact you | owner-action | `support.html` exists. The email is still `[OWNER: public support email]`. Guideline 1.5. |
| Metadata does not say “for kids” unless the app is in the Kids Category | owner-action | `store/listing.md` uses “made for children” only for a Kids Category listing. Guideline 2.3.8. |
| Age questionnaire matches the content | pass, if you copy `store/listing.md` | No violence, sexuality, substances, gambling, user-to-user chat, or unrestricted web. Expected calculated rating 4+. |
| Privacy nutrition label | owner-action to enter it | **Data Not Collected.** [App privacy details](https://developer.apple.com/app-store/app-privacy-details/). |
| Screenshots and 1024 × 1024 icon | owner-action | `store/screenshots-plan.md`. |
| Build uploaded | owner-action | The iOS project is in `ios/`. This pack does not upload it. |

## Google Play Families and Teacher Approved

| Item | Status | Proof |
| --- | --- | --- |
| Target audience matches the course | pass for the groups, owner-action to select them | Select **Ages 6–8** and **Ages 9–12**. Do not select Ages 5 and under, and do not select 13 or older. `START_POINTS` in `index.html`. [Families policy](https://support.google.com/googleplay/android-developer/answer/9893335), [target audience](https://support.google.com/googleplay/android-developer/answer/9867159). |
| Content appropriate for those ages | pass | Money lessons, including scams, debt, and ads, are instructional. No sexual content, gore, substance use, or gambling in the modules. |
| Not merely a web view of the website | pass | `capacitor.config.json` sets `webDir` to `www` and `hostname` to `localhost`. The installed app is the bundled course, not a remote site. Families requirement 2. |
| Play Console answers match the app | owner-action | Copy `store/listing.md` and this file into the forms. |
| No AAID, SIM serial, build serial, BSSID, MAC, SSID, IMEI, IMSI | pass | No advertising-ID or telephony call in the HTML, `finlit-core.js`, or `AndroidManifest.xml`. [Data practices](https://support.google.com/googleplay/android-developer/answer/11043825). |
| No precise location | pass | No location permission. |
| No child-directed SDK that collects data | pass | The course pages do not load a third-party script. The typeface and lesson audio are files in the app. |
| Ads: none, so no ad SDK and no personalized ads | pass | Nothing to certify. Do not add AdMob. Families ads section of the [Families policy](https://support.google.com/googleplay/android-developer/answer/9893335). |
| Social features and the feedback form | pass | Users do not exchange content with each other. The form opens only after the grown-up multiplication check. |
| Privacy policy matches behavior | pass | `privacy.html`. |
| COPPA and other child-privacy laws | pass for collection | The app does not collect personal information from children. Progress stays on the device. [COPPA rule](https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa). The owner should still have the published policy reviewed before submission. |
| Teacher Approved opt-in | owner-action | Compliant apps can opt in to be rated. Inclusion is not guaranteed. [Badge description](https://support.google.com/googleplay/answer/6209531). |
| Content rating questionnaire | owner-action | Answers are in `store/listing.md`. “Shares information the user typed with a third party” is **No**. |
| Data safety form | owner-action | Enter the answers in the next section. [Data safety](https://support.google.com/googleplay/android-developer/answer/10787469). |
| Store graphics | owner-action | `store/screenshots-plan.md`. |
| Developer account, identity, and (personal accounts) 12 testers for 14 days | owner-action | `store/accounts.md`. |

## Data safety and Apple privacy labels

Enter these answers for the app as it is now. No personal data is collected or shared by FinLit.

| Question | Answer |
| --- | --- |
| Does the app collect or share any of the listed data types? | No |
| Apple privacy label | Data Not Collected |
| Data encrypted in transit | Not asked when you collect nothing |
| Users can request deletion | There is no remote account. Deleting the app or clearing storage deletes `localStorage`. `privacy.html` says so. |
| Data sold or used for tracking | No |
| Ads | No |
| Play Families: designed for children | Yes. Ages 6–8 and 9–12. |

Google’s form says not to declare data that stays on the device and is never transmitted. That is lesson progress, points, vocabulary, resume position, the starting module, and the read-aloud switch. Proof: `get` / `set` in `finlit-core.js`.

The feedback form is not one of those types. FinLit does not collect or share its answers. A grown-up opens a Google Form, and Google Forms runs that page. Say that in the privacy policy (done). Do not list the form as data the app collects.

## Contact placeholder

| Item | Status |
| --- | --- |
| `privacy.html` and `support.html` mark `[OWNER: public support email]` and `[OWNER: public contact name]` for the owner to replace | owner-action |
| A code comment in `index.html` next to `FEEDBACK_URL` names an email address. Confirm it before publishing. Do not treat the comment as the live contact. | owner-action |

## Accounts

Enrollment, fees, identity checks, and the Play closed-test rule are in `store/accounts.md`. All of that is **owner-action**.
