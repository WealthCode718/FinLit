# FinLit store listing

Copy for App Store Connect and Google Play Console. Limits below were checked against the store rules linked in [review-checklist.md](review-checklist.md). Do not upload a build until the blockers in that checklist are fixed. The description does not advertise the tutor: the tutor call sends typed text to Anthropic and does not include an API key, so it cannot answer.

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

Progress, points, and vocabulary stay on the device. There is no account. There are no ads and nothing to buy. Points are a lesson score. They are not money and they cannot be spent.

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

Age-band reasoning: Apple’s Kids bands are 5 and under, 6–8, and 9–11 ([Categories and Discoverability](https://developer.apple.com/app-store/categories/), [Design safe and age-appropriate experiences](https://developer.apple.com/kids/)). The full course includes credit, jobs, taxes, insurance, and investing (modules 25–52). Those lessons use short sentences and do not add mature content, but they are written for older children. The home page’s own labels agree that the later start is “ages 10–12” and “ages 13+” (`START_POINTS` in `index.html`). Ages 9–11 is the Kids band that fits the whole 52-module app.

Do not pick **5 and under**. The course is not a preschool app. Do not pick **6–8** as the band for the whole app if the later modules ship in the same binary; a reviewer can decide the credit and tax lessons are not “made for” ages 6–8 even though they are not violent or sexual.

The on-screen strings “ages 5–8” and “ages 13+” fight a single band that stops at 11. Change those labels to describe skill (“New to money”, “Already knows banks”) before review. That edit is outside this pack. Made for Kids cannot be changed after the app is approved ([Set an app age rating](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/)).

Calculated content rating from the questionnaire below should be **4+**. Made for Kids is allowed when the calculated rating is 4+ or 9+. Choosing the 9–11 band does not mean the content is objectionable. It means the audience for the full course is older elementary school.

### Google Play

- App category: **Education**.
- Target age groups to select: **Ages 6–8** and **Ages 9–12**.
- Do not select **Ages 5 and under**. Google tells you to select that group only for apps designed for babies, toddlers, and preschool ([Families policy](https://support.google.com/googleplay/android-developer/answer/9893335), [Target audience](https://support.google.com/googleplay/android-developer/answer/9867159)). Modules 1–11 are early-elementary, with read-aloud on by default (`finlit-core.js`).
- Do not select ages 13–17 or 18+ if you want a children-only Families app. The home page currently says “ages 13+” for the credit starting point. That string can make Play treat the audience as mixed. Mixed audience adds a neutral age screen and stricter rules about SDKs. Change the string, or declare the older groups and build the age screen.
- Ads declaration: the app does not show ads. Say so. Do not opt into ad SDKs.
- **Teacher Approved:** after the app complies with the Families policy, you may opt in to be rated for Teacher Approved. Google does not guarantee inclusion. The program looks for apps that are age-appropriate, thoughtfully designed, and fun or inspiring ([what the badge means](https://support.google.com/googleplay/answer/6209531)). FinLit’s course shape fits that ask. The tutor request, the ungated feedback link, and the font request have to be gone first, or the app is not Families-compliant and cannot get the badge.

Teacher Approved target ages, once you opt in: the same groups you declared, **6–8** and **9–12**.

## Apple age-rating questionnaire

Answer from the code, using the descriptors in [Age ratings values and definitions](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/). Frequency is **None** unless a row says otherwise.

In-app controls (select only what the app includes today):

| Control | Answer | Why |
| --- | --- | --- |
| Parental controls | No | No parental gate, PIN, or content lock exists. |
| Age assurance | No | The app never asks age. The “ages 5–8” lines are labels, not a check. |

Capabilities:

| Capability | Answer | Why |
| --- | --- | --- |
| Unrestricted web access | No | There is no browser and no web view of arbitrary sites. One home-page button opens a single Google Form. That is a link-out, which Kids Category still forbids without a parental gate, but it is not unrestricted web access. |
| User-generated content | No | Nothing a learner types is shown to other learners. |
| Social media | No | No feed, likes, or shares. |
| Messaging and chat | No | No person-to-person messages. “Ask the tutor” is a form that posts to Anthropic. It is not chat with another user. Treat it as a privacy blocker (guideline 5.1.4, “ability to chat”), not as this descriptor. |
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
| Shares information the user typed with a third party | **Yes, in this code.** The tutor and the Module 1 written answer are posted to `api.anthropic.com`. After those calls are removed, answer **No**. |

If you submit while the answer is Yes, expect a warning descriptor and a Families rejection. The rating you want after the calls are removed is the lowest band (ESRB Everyone, PEGI 3, or the equivalent IARC 3+ result). The questionnaire, not this file, computes the pictogram.

## Privacy and support URLs

Publish these with the site (GitHub Pages already serves the repo root):

- Privacy policy URL: `https://wealthcode718.github.io/FinLit/privacy.html`
- Support URL: `https://wealthcode718.github.io/FinLit/support.html`

Both pages are in the repo root. They are not live until this branch is merged and Pages updates. Replace the `[OWNER: …]` lines before you paste the URLs into App Store Connect or Play Console.

Apple also requires a support URL that lets people contact you (guideline 1.5). The support page is that URL once the email placeholder is filled in.

## What not to claim

- Do not say the tutor works. The request has no API key (`sendTutor` in each module file).
- Do not say “no data leaves the device” until the Anthropic calls, the Google Fonts import, and the feedback link are gone. The privacy page tells the truth about today’s code.
- Do not say the course is offline-only while those requests remain.
- Do not mention prices, rankings, or “#1”.
