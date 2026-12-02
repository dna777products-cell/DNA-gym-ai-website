# Australian launch review — 2 December 2026

This note is for the operator. It is not legal advice. The proposed pages have not been reviewed by an Australian solicitor. They do not mean DNA Gym AI is legally compliant.

Nothing in this branch has been published. The live site and the TestFlight app still show legal version 2026-10-06.

## What was compared

- Live pages on https://dnagymai.com, https://dnagymai.com/privacy, /terms, /health-disclaimer, /support and /delete-account.
- Website source in this repository, commit `d1886fa` on `main`. The site is static HTML in `public/`. Cloudflare serves it. There is no analytics, no cookies banner and no support form.
- In-app text in the mobile repository, `src/legal/releaseCopy.ts`, version `2026-10-06`.
- The current app behaviour on branch `cursor/au-legal-review-01e7`, which contains the age gate and health-consent work, and TestFlight 0.1.0 (10), which does not.
- Supabase tables, row-level security, account deletion, and the unapplied launch-settings migration.

The live privacy, terms and health pages match the in-app draft, apart from formatting and one stale website sentence. The website still says the in-app draft may say that a support address is not configured. The current in-app text already names support@dnagymai.com.

Both the site and the app still call the text a product draft that has not been legally reviewed. That is accurate. It is not suitable to leave in place for a public Australian App Store release.

## Facts the operator confirmed on 2 December 2026

Read from the operator, including the Supabase dashboard. These are now in the proposed pages.

- The first launch is Australia only.
- The operator is Daniel Barnes, an Australian sole trader, using an existing ABN. The ABN number is not printed. No registered business name or street address was supplied.
- The Apple Developer account that signs the iPhone app is Daniel Barnes (Individual).
- Supabase is on the Pro plan. The primary database is in Sydney, Australia, region `ap-southeast-2`. The app uses https://auth.dnagymai.com.
- Scheduled physical database backups run daily and are kept for seven days. Point-in-Time Recovery is off. Storage API objects are not in those database backups. The app code does not call the Supabase Storage API.
- Exercise media is in R2 bucket `dna-gym-ai-exercise-media`, location Oceania (OC). The public development URL is enabled. Completed animation files have no automatic expiry. Oceania is not a finding about the website’s processing country.
- Invitation email uses Resend. The legal provider is Plus Five Five, Inc. The verified domain is dnagymai.com. The sending region is Tokyo, Japan (`ap-northeast-1`). The agreement was updated on 31 December 2025 and signed by Resend on 14 January 2026. Its primary processing location is the United States. The subprocessor list updated on 5 November 2026 identifies 22 providers as USA. That is not a finding that each of them receives this product’s customer data. Exhibit A says sensitive-data processing is not applicable. The app source for a new account’s email now contains a one-time setup link instead of a temporary password. That function is not deployed. Routine email retention while the account stays open was not confirmed. Email tracking is not configured. TLS is opportunistic. The free plan is 3,000 emails a month and 100 a day. The dashboard’s SOC 2 Type II and annual penetration-testing reports are Resend’s, not a certification of this product.
- A Sydney database does not mean Cloudflare, Apple, Google, or Supabase’s other processors handle the information in Australia. Those countries are still unread. Resend’s United States location does not answer them.
- The exercise animations are licensed from DevWorx Consulting LLC under the ExerciseDB End User License Agreement, version 2026.2, effective 13 August 2026. The licence is perpetual, non-exclusive, non-transferable, and non-sublicensable. The PDF is not in this repository. The app-repository audit is `docs/legal/EXERCISEDB_LICENCE_AUDIT.md`. The original GIFs are on a public R2 host. That host was not changed.
- The remaining original artwork was created during development. The approved black DNA GYM AI wordmark is unchanged.

## Facts still taken from the repositories

- Support address support@dnagymai.com. Invitation mail is sent from noreply@dnagymai.com.
- Passwords are handled by Supabase Auth. The app source now emails a new account a one-time setup link instead of a temporary password. That function is not deployed, so live invitation mail is unchanged until deployment is approved. Existing account passwords are not replaced.
- Programs labelled AI are assembled on the phone. The app dependencies do not include an external AI service.
- Apple Health is read-only and optional. Android Health Connect is not part of this iPhone release.
- Account deletion removes the Auth user and cascaded account rows. An invitation row for the email address is not removed. Apple Health records on the phone are not removed.
- The launch-settings migration and the legal-acceptance migration are written and have not been applied.
- The age check submits a date of birth, checks 18 on the Australia/Sydney calendar, and stores only `confirmed_minimum_age`. TestFlight 0.1.0 (10) does not contain that check.
- A new profile date of birth and a new height require health consent in the prepared app. Sex selects the body illustration and is described on screen as not a medical record. Goal weight is an optional training target and is not the weight used by the calorie estimate. The calorie estimate uses logged or imported body weight and the selected goal. It does not use age, sex, height or goal weight.
- Montserrat is the bundled font. The five rest-timer tones are original generated files.

## Optional profile fields

| Field | What the prepared app does | Privacy draft |
| --- | --- | --- |
| Age-check date of birth | Checked, then discarded. Not the profile field. | Disclosed as a check that is not stored. |
| Profile date of birth | Optional. A new value is saved only after health consent. Clearing it does not need consent. Not used by the calorie estimate. | Disclosed separately from the age check. |
| Height | A body measurement. A new value needs health consent. The profile shows the latest height. | Included with body measurements. |
| Sex | Optional. Illustration only. Not consent-gated. | Disclosed as not a medical record and not used in the calorie estimate. |
| Goal weight | Optional training target. Not a body measurement and not consent-gated, so declining health consent still leaves a goal available. | Disclosed. A solicitor has not decided whether it is health information. |

A modified client cannot write a new profile date of birth or height once the legal migration is applied, unless health consent is current. That migration is not applied. The service-role key bypasses the rule and must stay off the app.

## Proposed pages

In `proposed/public/`, not in the published `public/` folder:

- Home
- Privacy Policy
- Terms of Use
- Health & Fitness Disclaimer
- Support
- Delete account

`proposed/in-app-copy.md` is the same substance in the plain text the app can show later. The app has not been changed.

## How to read the outstanding list

This note is not a solicitor’s opinion and it does not say the app is compliant. The three labels below are for the operator’s launch checklist.

- **Mandatory, if the solicitor confirms the law applies.** These are the duties the drafts are written to meet. This review does not decide that the Privacy Act 1988 or the NSW health-records law applies to this sole trader.
- **Recommended precaution.** Sensible before launch. Not stated here as a legal duty.
- **Outstanding verification.** A fact or a legal conclusion that is still missing. Do not fill it by guessing.

## Mandatory, if the solicitor confirms the law applies

- Tell people who operates the app, what is collected, why, and who else handles it, in a policy they can read. The proposed pages exist and are not published. The live site and TestFlight 0.1.0 (10) still show the 6 October 2026 draft.
- Collect health information only with consent. The prepared app does this for new measurements, height, a new profile date of birth, and Apple Health. The database rules are not applied, and TestFlight 0.1.0 (10) does not include the gate.
- Keep the 18+ rule on the build people actually use, and set the App Store age rating to 18 or over when you submit. The age check is prepared and not yet enforced in production.
- Do not publish terms that take away a consumer guarantee the Australian Consumer Law does not allow a contract to remove. The draft says that. A solicitor has not settled the wording.
- If information is disclosed to an overseas processor, name that handling. The Sydney database region is known. The other processors’ countries are not, so Australian Privacy Principle 8 cannot be completed yet.
- If the Notifiable Data Breaches scheme applies, have a way to assess an incident and notify. No written procedure is in the repository.

## Recommended precautions

- Keep the age check as a confirmation that the person is at least 18, without storing the date. That is already how the unapplied migration works.
- Keep a new profile date of birth and a new height behind health consent. That is in the prepared app and the unapplied migration. Clearing either value stays available.
- Leave goal weight available when health consent is declined, and ask the solicitor whether that target is health information before treating the current choice as final.
- Apply the invitation-only migration and the legal migration only together with a build that contains the acceptance screen. The sequence is in the app repository at `docs/legal/DEPLOYMENT_SEQUENCE.md`.
- Decide whether an invitation email is deleted or anonymised when the account is deleted. Deletion currently leaves it.
- Read the seven-day backup limit as an operational fact: a restore cannot recover a change older than the retained backups, and Point-in-Time Recovery is off.
- Ask the solicitor whether the ABN must be printed, and whether any registered business name or address must be printed. Do not invent them.
- Compare sections 5–19 of ExerciseDB EULA 2026.2 with the public R2 host before submission. The audit did not have those sections. Do not leave the original GIFs on an address anyone can request by id. The app repository has an unbuilt delivery plan. The public address stays on until a replacement build is installed and tested.
- Consider insurance and a short written breach note. None is recorded. This review does not say either is legally required.

## Outstanding verification

- The ABN number, any registered business name, and any business address. The operator confirmed a sole trader with an existing ABN. The number and address were not provided for this draft.
- Insurance. None is recorded.
- Whether the Privacy Act 1988 applies, including the small-business provisions or a health-service characterisation.
- Whether the Health Records and Information Privacy Act 2002 (NSW) applies.
- Whether body measurements, heart rate, workout history, calorie estimates, the optional profile date of birth, sex, and goal weight are sensitive information, and whether the prepared consent is enough.
- Whether Australian Privacy Principle 8 is met for the Resend disclosure, and which of the 22 listed USA providers actually receive this product’s mail. The countries where Supabase’s subprocessors, Cloudflare, Apple and Google process this product’s information. Do not treat `ap-southeast-2` or `ap-northeast-1` as the answer for those companies.
- The website’s Cloudflare processing country. R2 completed animation files have no automatic expiry. The website’s retention is still unread.
- Sections 5–19 of the located ExerciseDB EULA. The document is located. Its numbered sections are not in the repository, so they are not marked compliant.
- Whether anyone other than the operator has a claim in the artwork created during development. The operator confirmed he created that remaining artwork. This draft does not record a written assignment.
- A Therapeutic Goods Administration view of the general-fitness wording.
- Which Australian Consumer Law sentences a solicitor will keep.
- Solicitor review of these pages. They have not had one.
- Approval to apply both database migrations, publish these pages, replace the in-app 6 October 2026 text, make a new TestFlight build, and submit to Apple. None of that has been done.
- App Store Connect territory set to Australia, and the age rating set to 18 or over, at submission.

## Questions for an Australian solicitor

- Is Daniel Barnes, as sole trader, the contracting party, and must the ABN or a business name be shown?
- Does the Privacy Act 1988 apply?
- Does the NSW Health Records and Information Privacy Act 2002 apply?
- Is the prepared health-consent record sufficient for the information the app stores?
- Is goal weight health information if it stays available without that consent?
- Does Australian Privacy Principle 8 apply to the Resend invitation mail, and is the signed agreement a reasonable step? Which countries must still be named for Supabase, Cloudflare, Apple and Google?
- Do seven-day database backups, with Point-in-Time Recovery off, meet the retention duty once a person deletes the account?
- Can complimentary access be revoked while workouts remain, without misleading the person under the Australian Consumer Law?
- Which liability sentences survive the Australian Consumer Law?
- Does the general-fitness wording need a Therapeutic Goods Administration review?
- Does ExerciseDB EULA 2026.2 allow the original GIFs to remain on a public R2 address, and what notice must the exercise screen show?
- What breach procedure, if any, is required? No insurance is recorded.

## What was not done

The live website was not deployed. `public/` was not edited. No database migration was applied. No user account was changed. No new app build was created. The app was not submitted to Apple.

The proposed pages include `noindex` so a mistaken copy is less likely to be indexed. Remove `noindex` only when you deliberately publish an approved version. The canonical addresses are the intended public addresses. They are not live copies of this draft.
