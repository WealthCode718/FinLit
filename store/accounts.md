# Accounts and costs

The owner has to do this part. An agent cannot enroll, pay, show identification, or sign the agreements.

Prices below are the amounts stated on Apple’s and Google’s own pages in US dollars. Local currency can differ. Check the amount on the payment screen.

## Apple Developer Program

- Cost: **99 USD per membership year**. [Membership enrollment](https://developer.apple.com/help/account/membership/program-enrollment/), [enroll](https://developer.apple.com/programs/enroll/).
- Renews every year. If you enroll in the Apple Developer app, it is an auto-renewable subscription until you cancel.
- You need an Apple Account with two-factor authentication, and you must be the age of majority where you live.

Individual enrollment:

- Your legal name becomes the seller name on the App Store. Do not enroll under a nickname.
- Use your own credit card. A card in someone else’s name delays enrollment and can trigger a request for photo ID.
- Apple will want a real address. A P.O. box is not accepted.

Organization enrollment:

- The legal entity name is the seller. Apple does not accept a DBA or a trade name as the entity.
- You need a D-U-N-S number (free in most places), a public website on the organization’s domain, a work email on that domain, and authority to sign contracts.
- Apple reviews the enrollment before you can pay.

Fee waiver: nonprofits, accredited schools, and government bodies can request one, and they must not sell digital goods. A person or a one-person business cannot. [Fee waivers](https://developer.apple.com/help/account/membership/fee-waivers/). FinLit has no in-app purchases, but a personal developer still pays the 99 USD.

What you do yourself in App Store Connect, after the blockers in [review-checklist.md](review-checklist.md) are fixed:

1. Create the app record. Bundle ID must match the iOS shell.
2. Set the name, subtitle, description, keywords, and category from [listing.md](listing.md).
3. Set the privacy policy URL and the support URL to the live `privacy.html` and `support.html` pages. Fill in the `[OWNER: …]` lines first.
4. Complete the age-rating questionnaire with the answers in the listing. Choose **Made for Kids, ages 9–11** only when you are sure. That choice is locked after approval.
5. Privacy nutrition labels. Use the “after the blockers are removed” column in the checklist. If any network call remains, use the “this code today” column instead.
6. Export compliance. The course uses HTTPS for the calls that still exist and does not add its own encryption. Answer the standard encryption question honestly for the binary you upload. Typical exempt answer for HTTPS-only: yes, it uses encryption, and it qualifies for the exemption. Confirm against the build.
7. Upload screenshots from [screenshots-plan.md](screenshots-plan.md) and a 1024 × 1024 icon.
8. Content rights: you own the course, or you have rights to the art, the voice recordings, and the text.
9. Upload the iOS build from the shell branch. This pack does not build or upload it.
10. Submit for review. In the review notes, say the app is a bundled course, progress is on device, and there are no third-party ads or analytics. Offer a parent note if any grown-up control remains.

A custom terms page is not required for this free app with no accounts. Apple’s standard license agreement can cover the download. Do not add a terms link that leaves the app unless it sits behind a parental gate.

## Google Play Console

- Cost: **25 USD once**. [Get started with Play Console](https://support.google.com/googleplay/android-developer/answer/6112435).
- Cards: Mastercard, Visa, American Express, Discover in the US, Visa Electron outside the US. Prepaid cards are not accepted.
- Google may require a government ID and a credit card in your legal name. If identity checks fail, the fee is not refunded.
- Account types: personal or organization. Pick the one that matches who is responsible for the app.

Personal accounts created after November 13, 2023 cannot go to production until a closed test has **at least 12 testers opted in continuously for the preceding 14 days**. Then you apply for production access and answer questions about the test. [App testing requirements](https://support.google.com/googleplay/android-developer/answer/14151465). Internal testing can start earlier and does not replace that closed test. If someone leaves and rejoins, their 14 days start over. Recruit a few extra testers.

Organization accounts have their own identity checks and do not use that 12-tester rule. They take longer to verify.

What you do yourself in Play Console:

1. Create the app. App name **FinLit**. Default language English.
2. Store listing from [listing.md](listing.md): short description, full description, 512 × 512 icon, 1024 × 500 feature graphic, phone screenshots, and tablet screenshots if tablets are supported.
3. Privacy policy URL: the live `privacy.html`.
4. App category: Education.
5. Target audience: Ages 6–8 and Ages 9–12, after the “ages 13+” label is changed. Ads: no. In-app purchases: no.
6. Content rating questionnaire, using the answers in the listing. Finish this only for the binary you will ship. If the Anthropic call is still in the binary, you must answer that user text is shared with a third party.
7. Data safety form, using the checklist. Declare every SDK the shell adds, not only the course pages.
8. Families policy declaration. Opt into Teacher Approved only after the checklist blockers are pass. Inclusion is not guaranteed.
9. News apps, government, financial features: the course teaches about banks and taxes. It does not move real money, offer credit, or give personalized advice. Answer the financial-features questions to match that. If Play asks whether you are a bank or a lender, the answer is no.
10. Closed test (personal accounts), then production. Sign the Play policies yourself.
11. Upload the Android App Bundle from the shell branch. This pack does not build or upload it.

## Ongoing cost

| Item | When | Amount |
| --- | --- | --- |
| Apple Developer Program | Every year, while the app stays up | 99 USD |
| Google Play Console | Once per developer account | 25 USD |
| Apple commission | Only if you sell the app or an in-app purchase | Not used. Keep FinLit free |
| Google service fee | Only if you sell digital goods | Not used |

There is no FinLit hosting bill for progress, because progress is not uploaded. GitHub Pages for the privacy and support URLs is the existing site. If you later add a real tutor server, that is a new cost and a new privacy review. Do not add it for the children’s submission.

## Shell notes for the other branch

This pack does not edit `ios/` or `android/`. Whoever builds the shell should:

- Bundle these HTML files inside the app. Do not point the WebView at `https://wealthcode718.github.io/FinLit/`. A thin wrapper of a website fails the Families rule that an app must not merely be a web view of a site ([Families policy](https://support.google.com/googleplay/android-developer/answer/9893335), requirement 2).
- Not add an advertising ID permission, analytics, crash reporting, or location.
- Keep `AD_ID` off. Apps that solely target children should not request it on Android 13 and later ([Families data practices](https://support.google.com/googleplay/android-developer/answer/11043825)).
- Include `privacy.html` and `support.html` in the bundled files so the footer links work offline.
