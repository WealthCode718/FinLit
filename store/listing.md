# FinLit store listing

Copy for App Store Connect and Google Play Console. Limits below were checked against the store rules linked in [review-checklist.md](review-checklist.md). The course does not collect personal information. Lesson progress stays in `localStorage` on the device.

The sentences that say the app is for children are for a listing that is in the Apple Kids Category and declared child-directed on Google Play. Guideline 2.3.8 reserves words like “for kids” and “for children” for the Kids Category. If you do not enter that category, delete those sentences from the name, subtitle, description, and screenshots.

## Names

| Field | Limit | Text | Characters |
| --- | --- | --- | --- |
| App name (Apple and Google) | 30 | FinLit | 6 |
| Apple subtitle | 30 | Learn money, island by island | 29 |
| Google short description | 80 | A story course about money: coins, saving, banks, jobs, and credit. No ads. | 75 |

“FinLit” matches the name on the home page (`index.html`).

## Apple promotional text (optional, 170)

Kai learns money on an island: coins, saving, banks, jobs, and credit. Fifty-two short modules. Progress stays on the device. No ads and nothing to buy.

(152 characters.)

## Description

Use this for the Apple description (limit 4,000) and the Google full description (limit 4,000).

```
FinLit is a financial-literacy course told as one story. Kai, a kid on an island, learns what money is, then coins and prices, saving, banks, credit, jobs, taxes, insurance, and how money can grow.

Fifty-two short modules. Each module has three lessons and a mastery check. Modules unlock in order. A grown-up can pick a later starting point when the learner already knows the basics. Earlier modules stay open.

Progress, points, and vocabulary stay on the device. FinLit does not collect personal information. There is no account. There are no ads and nothing to buy. Points are a lesson score. They are not money and they cannot be spent.

Lessons can be read aloud. Reading starts on for Modules 1–11, for younger readers, and stays off later until you turn it on. The course does not use the microphone.

FinLit is made for children, with a grown-up nearby for the later topics (jobs, credit, taxes, insurance, investing). It teaches ideas. It does not give personal financial, tax, or investment advice.
```

## Apple keywords

100 characters maximum. Commas, no spaces. The app name is not repeated.

```
money,budget,saving,bank,coins,allowance,credit,math,learn,spend,earn,tax,goal,job,kids
```

(87 characters.)

## Category

### Apple

- Primary category: **Education**. The product is a course, not a game. Points and a mastery lantern are personal progress. Players do not compete, and nothing is wagered. See the age-rating answers below and `index.html` (XP badge, module list).
- Secondary category: none.
- Kids Category: **Made for Kids, ages 9–11**.

Age-band reasoning: Apple’s Kids bands are 5 and under, 6–8, and 9–11 ([Categories and Discoverability](https://developer.apple.com/app-store/categories/), [Design safe and age-appropriate experiences](https://developer.apple.com/kids/)). The full course includes credit, jobs, taxes, insurance, and investing (modules 25–52). Those lessons use short sentences and do not add mature content, but they are written for older children. The home page’s starting points are ages 5–8, 8–10, and 10–12 (`START_POINTS` in `index.html`). There is no older starting option. Ages 9–11 is the Kids band that fits the whole 52-module app.

Do not pick **5 and under**. The course is not a preschool app. Do not pick **6–8** as the band for the whole app while the later modules ship in the same binary; a reviewer can decide the credit and tax lessons are not “made for” ages 6–8 even though they are not violent or sexual.

Made for Kids cannot be changed after the app is approved ([Set an app age rating](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/)).

Calculated content rating from the questionnaire below should be **4+**. Made for Kids is allowed when the calculated rating is 4+ or 9+. Choosing the 9–11 band does not mean the content is objectionable. It means the audience for the full course is older elementary school.

### Google Play

- App category: **Education**.
- Target age groups to select: **Ages 6–8** and **Ages 9–12**.
- Do not select **Ages 5 and under**. Google tells you to select that group only for apps designed for babies, toddlers, and preschool ([Families policy](https://support.google.com/googleplay/android-developer/answer/9893335), [Target audience](https://support.google.com/googleplay/android-developer/answer/9867159)). Modules 1–11 are early-elementary, with read-aloud on by default (`finlit-core.js`).
- Do not select ages 13–17 or 18 and over. The home page does not offer a starting point for those ages. Adding them would make the app a mixed audience and would require a neutral age screen.
- Ads declaration: the app does not show ads. Say so. Do not opt into ad SDKs.
- **Teacher Approved:** you may opt in to be rated for Teacher Approved. Google does not guarantee inclusion. The program looks for apps that are age-appropriate, thoughtfully designed, and fun or inspiring ([what the badge means](https://support.google.com/googleplay/answer/6209531)). The course matches that ask: no ads, no purchases, and lessons that stay on the device.

Teacher Approved target ages, once you opt in: the same groups you declared, **6–8** and **9–12**.

## Apple age-rating questionnaire

Answer from the code, using the descriptors in [Age ratings values and definitions](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/). Frequency is **None** unless a row says otherwise.

In-app controls (select only what the app includes today):

| Control | Answer | Why |
| --- | --- | --- |
| Parental controls | Yes | “Send feedback” calls `openGrownup` in `index.html`. A grown-up must answer a multiplication question (`newGateProblem`, factors from 7 to 12) before the page outside the app can open. Cancel closes the check and does not open the page. |
| Age assurance | No | The app never asks age. The “ages 5–8” lines are labels, not a check. |

Capabilities:

| Capability | Answer | Why |
| --- | --- | --- |
| Unrestricted web access | No | There is no browser and no web view of arbitrary sites. The only outside address is one Google Form, and only after the grown-up check. |
| User-generated content | No | Nothing a learner types is shown to other learners. |
| Social media | No | No feed, likes, or shares. |
| Messaging and chat | No | Learners cannot message each other or type a message that the app sends to anyone. |
| Shared location | No | No location API in the course pages. |
| Advertising | No | Nothing is promoted for pay. Module 46 teaches what advertising is. That lesson is not an ad. |

Mature themes: profanity, horror, alcohol, tobacco, drugs, dating — **None**. Storms in the story (a wave of shells, an emergency-fund storm) are weather in a money lesson, not horror.

Medical or wellness: medical treatment — **None**. Health or wellness topics — **None**. “Financial well-being” in the Module 52 vocabulary is about money habits, not dieting, exercise, or treatment.

Sexuality or nudity — **None**.

Violence: cartoon, realistic, graphic, guns — **None**.

Chance-based activities: gambling, simulated gambling, contests, loot boxes — **None**. XP is awarded on the device for finishing a screen (`finlit-core.js`). Learners do not compete, and points cannot be exchanged for money.

Expected result: global **4+**, then Made for Kids **ages 9–11** under Age Categories and Override. Leave the age-suitability URL empty, or point it at `privacy.html` once that page is public, only if the form’s optional URL is for age suitability rather than the privacy policy. The privacy policy URL is a separate field.

## Google Play content rating (IARC)

Answer in Play Console’s content-rating questionnaire ([about content ratings](https://support.google.com/googleplay/android-developer/answer/9859655)). Category: the educational / reference path if it is offered; otherwise the general app path. Same facts either way:

| Topic | Answer |
| --- | --- |
| Violence, blood, fear, horror | No |
| Sexuality or nudity | No |
| Language or crude humor | No |
| Controlled substances | No |
| Gambling, including simulated gambling | No |
| Users communicate or share content with other users | No |
| Shares the device’s physical location | No |
| Digital purchases | No |
| Unrestricted internet (a browser or open web view) | No |
| Shares information the user typed with a third party | **No.** Lessons do not upload what a learner types. The feedback form is a Google page, and FinLit does not send its answers. It opens only after the grown-up check. |

The expected pictogram is the lowest band (ESRB Everyone, PEGI 3, or the equivalent IARC 3+ result). The questionnaire, not this file, computes it.

## Privacy and support URLs

Publish these with the site (GitHub Pages already serves the repo root):

- Privacy policy URL: `https://wealthcode718.github.io/FinLit/privacy.html`
- Support URL: `https://wealthcode718.github.io/FinLit/support.html`

Both pages are in the repo root. They are not live until this branch is merged and Pages updates. Replace the `[OWNER: …]` lines before you paste the URLs into App Store Connect or Play Console.

Apple also requires a support URL that lets people contact you (guideline 1.5). The support page is that URL once the email placeholder is filled in.

## What not to claim

- You can say FinLit does not collect personal information, and that lesson progress stays on the device. That matches `localStorage` in `finlit-core.js` and `index.html`.
- You can say the only outside page is a Google Form that a grown-up chooses to open. Do not say FinLit receives those answers.
- Do not mention prices, rankings, or “#1”.
