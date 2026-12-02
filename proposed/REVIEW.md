# Australian launch review — 2 December 2026

This note is for the operator. It is not legal advice. The proposed pages have not been reviewed by an Australian solicitor. They do not mean DNA Gym AI is legally compliant.

Nothing in this branch has been published. The live site and the TestFlight app still show legal version 2026-10-06.

## What was compared

- Live pages on https://dnagymai.com, https://dnagymai.com/privacy, /terms, /health-disclaimer, /support and /delete-account.
- Website source in this repository, commit `d1886fa` on `main`. The site is static HTML in `public/`. Cloudflare serves it. There is no analytics, no cookies banner and no support form.
- In-app text in the mobile repository, `src/legal/releaseCopy.ts`, version `2026-10-06`.
- The current app behaviour on branch `cursor/weight-placeholder-rest-timer-01e7`, including TestFlight 0.1.0 (10).
- Supabase tables, row-level security, account deletion, and the unapplied launch-settings migration.

The live privacy, terms and health pages match the in-app draft, apart from formatting and one stale website sentence. The website still says the in-app draft may say that a support address is not configured. The current in-app text already names support@dnagymai.com.

Both the site and the app still call the text a product draft that has not been legally reviewed. That is accurate. It is not suitable to leave in place for a public Australian App Store release.

## Facts used, and facts that are not in the records

Used, because they are in the repositories or the signing account:

- Support address support@dnagymai.com. Invitation mail is sent from noreply@dnagymai.com.
- The Apple Developer account that signs the iPhone app is Daniel Barnes (Individual). No ABN, ACN, registered business name, or street address appears in either repository.
- The app stores account, profile, workout, program, cardio, measurement and health-connection rows in Supabase, with row-level security. The client uses https://auth.dnagymai.com. The Supabase project region is not written down.
- Passwords are handled by Supabase Auth. A temporary invitation password is emailed and is not stored in the app database.
- Programs labelled AI are assembled on the phone from the exercise library and the person’s answers. The app dependencies do not include an external AI service, and workout text is not sent to one.
- Apple Health is read-only and optional: body weight, body fat, height, heart rate, active energy and workouts. The same categories exist for Android Health Connect. Android is not part of this Australian iPhone release.
- Account deletion removes the Auth user and cascaded account rows, revokes a stored Sign in with Apple token, and clears the local copy on that device. An invitation row for the email address is not removed. Apple Health and Health Connect records on the phone are not removed. No backup retention period is recorded.
- Exercise names, instructions and demonstration media include ExerciseDB Pro material described in the project as licensed. The licence document is not in the repository. The home photograph and muscle artwork have no licence record in the repository.
- Montserrat is the bundled font. Ionicons ship with Expo. The five rest-timer tones are original generated files.
- The launch-settings migration has not been applied. Production is not yet switched to invitation-only by that script.
- Email sign-up can store `legal_version` and `legal_accepted_at` in Supabase Auth user metadata. Invited accounts, Sign in with Apple and Google do not. Onboarding can be skipped. Date of birth is optional and is not checked against 18. Auth user metadata can be updated by the signed-in user, so it is not a locked acceptance record.

Not stated in the drafts, because they are not in the records:

- ABN, ACN, business-name registration, company, or postal address.
- Insurance.
- Supabase, Cloudflare or Resend processing countries.
- Supabase backup retention.
- A written ExerciseDB licence.
- A TGA ruling.
- Whether the Privacy Act 1988 or the Health Records and Information Privacy Act 2002 (NSW) applies.

## Proposed pages

In `proposed/public/`, not in the published `public/` folder:

- Home
- Privacy Policy
- Terms of Use
- Health & Fitness Disclaimer
- Support
- Delete account

`proposed/in-app-copy.md` is the same substance in the plain text the app can show later. The app has not been changed.

## Product changes required before these pages are published

These are not built. TestFlight 0.1.0 (10) does not include them.

1. Ask for date of birth and do not let the account continue when the person is under 18. A blank date of birth cannot be treated as 18 or over.
2. On every way in — email, invitation, Sign in with Apple and Google — require acceptance of the terms and the health disclaimer, plus express consent before sensitive health information is collected. Record the document version and the time in a server record the person cannot edit.
3. Replace the in-app legal text with the approved version so Profile → Legal matches the website. That needs a new app build after approval. This review does not create one.
4. Keep Apple Health off until the person consents. Declining it must leave manual training available, which it already does.
5. Decide what happens to an invitation email when the person deletes the account. The current deletion leaves it.
6. Apply the invitation-only database switch only when you approve it. Until then, the public terms must not say that invitation-only is already enforced.
7. Set the App Store territory to Australia and the age rating to 18+ when you submit. That is an App Store Connect setting, not a code change in this review.

## Questions for an Australian solicitor

- Is Daniel Barnes (Individual) the correct contracting party, and must an ABN or business name be shown?
- Does the Privacy Act 1988 apply, including through the small-business threshold, a health-service characterisation, or a choice to opt in?
- Does the NSW Health Records and Information Privacy Act 2002 apply to this app?
- Is body-weight, body-fat, heart-rate, workout and calorie information “sensitive information” under the Australian Privacy Principles, and is the proposed consent sufficient?
- Which countries must be named for Supabase, Cloudflare and Resend once the contracts and dashboards are read, and what does APP 8 require?
- What backup retention can be stated, and does deletion from the live database meet APP 11 if backups keep the rows?
- Can complimentary access be revoked while workouts remain, without misleading the person under the Australian Consumer Law?
- Which liability sentences survive the Australian Consumer Law, including guarantees that cannot be excluded and liability for personal injury?
- Does the general-fitness wording fall inside a Therapeutic Goods Administration exclusion, or is a separate regulatory review required?
- Is the ExerciseDB arrangement broad enough for an Australian App Store app, and who owns or licensed the home photograph and muscle artwork?
- What data-breach procedure and insurance, if any, should exist before the first public invitation? No insurance is recorded.

## What was not done

The live website was not deployed. `public/` was not edited. No database migration was applied. No user account was changed. No new app build was created. The app was not submitted to Apple.

The proposed pages include `noindex` so a mistaken copy is less likely to be indexed. Remove `noindex` only when you deliberately publish an approved version. The canonical addresses are the intended public addresses. They are not live copies of this draft.
