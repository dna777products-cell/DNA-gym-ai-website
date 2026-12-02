# Proposed in-app legal text

Version 2026-12-02-draft. This file is the plain text of the proposed website pages, for a later app build. It is not in the app. It has not been reviewed by an Australian solicitor and it is not a compliance claim.

# Privacy Policy

## Who offers the app

The iPhone app is signed with an Apple Developer account registered as Daniel Barnes (Individual). This draft treats that person as the operator of DNA Gym AI. No ABN, ACN, registered business name or street address is recorded in the product repositories, so none is stated here. An Australian solicitor must confirm the contracting party, and whether an ABN or business name must be shown, before this text is published.

The proposed governing law is the law of New South Wales, Australia. That choice is a proposal for the solicitor to settle. It does not remove rights that the Australian Consumer Law, or another Australian law, does not allow a contract to take away.

## The release this draft describes

The operator intends the first public App Store release to be free, invitation-only, limited to Australia, and available only to people aged 18 or over. Paid subscriptions and availability outside Australia are not part of this draft. The database switch that enforces invitation-only sign-up has not been applied, so this draft must not be published as if that switch were already on.

Whether the Privacy Act 1988 (Cth) applies to the operator has not been decided in this draft. The Australian Privacy Principles are followed here as the standard the operator proposes to meet. A solicitor must decide whether the Act applies, including through the small-business provisions or because the app is treated as a health service. The same solicitor must decide whether the Health Records and Information Privacy Act 2002 (NSW) applies.

## Information the app handles

If you create or use an account, the app can hold:

- Your email address, and a password processed by Supabase Auth. The app database does not keep the temporary invitation password.

- Your name, date of birth, sex, training goal, experience and unit preferences, if you enter them.

- Body measurements you enter, including weight, height, body fat, lean mass and circumferences such as chest, waist, hips and limbs.

- Workouts, sets, repetitions, loads, effort notes, exercise notes, programs and cardio sessions.

- A calorie estimate calculated on the device from body weight and the goal you select. It does not use age, sex or height.

You can leave date of birth, sex and measurements blank in the current app. For the proposed 18+ release, date of birth would be required so the app can refuse an account for a person under 18. That check is not in TestFlight 0.1.0 (10).

The app does not ask for a photograph, precise location, payment card, or government identifier. The current source has no advertising or analytics kit.

## Sensitive health information

Body measurements, heart rate, active energy, workout history and calorie estimates can be health information. Under the Australian Privacy Principles, health information is sensitive information and ordinarily requires your consent. This draft proposes that the app ask for that consent before you import Apple Health data and before you save body measurements, and that the version and time be stored in a server record you cannot edit.

The current app does not yet do that. Connecting Apple Health uses Apple’s permission screen. Entering a measurement does not record a separate consent. These pages should not go live until that consent exists.

## Apple Health and Health Connect

On iPhone, if you connect Apple Health, the app can read body weight, body fat, height, heart rate, active energy and workouts. It uses those reads to fill measurements you choose to import and to attach energy or cardio to a DNA Gym AI session. It does not write Apple Health records. Records already in Apple Health stay there if you delete your DNA Gym AI account.

Health Connect is the Android equivalent in the shared product. It is not part of the initial Australian iPhone release. If an Android app is offered later, this policy has to be updated first. The reads would be weight, body fat, height, heart rate, active calories and exercise sessions.

## Programs labelled AI

Programs labelled AI are assembled on your iPhone from the exercise library and your answers. The app does not send your account, workouts, measurements or health data to a separate AI provider. There is no external AI service in the current app dependencies.

## Invitations and email

An invitation administrator can prepare access for an email address. A new account can receive a temporary password by email. That email is sent from the server through Resend, from noreply@dnagymai.com. The temporary password is not stored in the app database. An existing account is not given a new password. Password reset and sign-up confirmation are sent by Supabase Auth through its mail provider.

The invitation record keeps the email address. Deleting the account does not delete that invitation record. A solicitor needs to decide whether that email must be removed or anonymised when you ask for deletion.

## Where information is held

Account and training data are stored in Supabase. The app reaches that project at https://auth.dnagymai.com. The Supabase region is not recorded in the repository. [Insert the region shown in the Supabase project dashboard. Do not guess it.]

Exercise demonstration media may be loaded from a Cloudflare R2 address configured for the app. The website itself is served by Cloudflare. Invitation email is sent through Resend. Sign in with Apple, and Google sign-in where you use it, receive the identity those providers return. For Sign in with Apple, the server stores an Apple refresh token so the Apple link can be revoked when you delete the account. The token is not shown in the app.

The processing countries for Supabase, Cloudflare and Resend are not recorded in the repository. [Insert each country from the provider contract or dashboard. Do not guess it.] Until those countries are known, this draft cannot complete the overseas-disclosure statement in Australian Privacy Principle 8. If information is disclosed overseas, the operator proposes to remain accountable for that handling under that principle, subject to the solicitor’s advice.

## Why it is held

The information is used to create your account, keep your training on that account, show exercise guidance, estimate a calorie target, import health data you connect, send invitation and sign-in email, and delete the account when you ask. It is not sold. It is not used for advertising.

If you do not provide an email address, the app cannot keep a cloud account. If you decline Apple Health, you can still log training manually.

## Security

The database uses row-level security so an account reads its own rows. The service-role secret is not in the app. The iPhone session is stored in the device secure store. Traffic to Supabase uses HTTPS. No independent security certification or penetration test is recorded for this product, and this draft does not claim one.

## How long it is kept

Profile, workout, program, measurement, cardio, health-connection and entitlement rows are kept while the account exists. Delete account, in Profile, asks the server to delete the signed-in Auth user. Those related rows are removed by database cascade. The device you use for deletion also clears its local copy and signs you out. Another device can keep a copy until it signs out and clears local data.

A backup retention period is not recorded. [Insert the backup retention shown for this Supabase project. Do not guess it.] Deleted information may remain in a provider backup until that backup expires. This draft does not invent a number of days.

## Access, correction and deletion

You can correct your name, measurements and workouts in the app. For other access or correction, email support@dnagymai.com from the address on the account. The operator proposes to respond within 30 days. That is a proposed service target, not a statutory deadline confirmed by a solicitor.

Deletion steps are on the delete account page. Do not email your password, a temporary password, or medical records.

## Complaints

Email support@dnagymai.com first and ask for a privacy complaint to be reviewed. If you are not satisfied, you can contact the Office of the Australian Information Commissioner at oaic.gov.au. If a solicitor confirms that the NSW health-records law applies, you may also contact the Information and Privacy Commission NSW. This draft does not decide that the NSW Act applies.

## If information is accessed without authorisation

There is no written breach procedure in the product repository. The proposed procedure is: contain the incident, work out what information was involved, decide whether serious harm is likely, and, if the Notifiable Data Breaches scheme applies, notify the Office of the Australian Information Commissioner and the people affected. A solicitor must confirm whether that scheme applies before this paragraph is treated as the operator’s procedure. No cyber-insurance policy is recorded.

## Exercise images and other people’s content

Exercise names, instructions and demonstration media include ExerciseDB Pro material. The project describes that material as licensed. The licence is not in the repository, so this draft does not state its terms. The home photograph and the muscle artwork have no licence record in the repository. Montserrat is the bundled font. The rest-timer sounds in the current app are original generated tones. A solicitor, with the licence papers, needs to confirm what can ship in the Australian app.

## Contact

Privacy questions: support@dnagymai.com. Do not send personal, password or health information to noreply@dnagymai.com.

# Terms of Use

## Who offers the app

The iPhone app is signed with an Apple Developer account registered as Daniel Barnes (Individual). This draft treats that person as the operator of DNA Gym AI. No ABN, ACN, registered business name or street address is recorded in the product repositories, so none is stated here. An Australian solicitor must confirm the contracting party, and whether an ABN or business name must be shown, before this text is published.

The proposed governing law is the law of New South Wales, Australia. That choice is a proposal for the solicitor to settle. It does not remove rights that the Australian Consumer Law, or another Australian law, does not allow a contract to take away.

## The service

DNA Gym AI lets you plan and log strength and cardio training, view exercise guidance, estimate a calorie target, and, if you connect Apple Health, import selected health data. Programs labelled AI are assembled on your iPhone from the exercise library and your answers. They are not produced by an external AI service.

The intended public release is free of charge, invitation-only, offered in the Australian App Store, and limited to people aged 18 or over. A store download does not by itself grant access. An authorised invitation can grant complimentary access. That access can be revoked. Revocation does not delete the workouts stored on the account. There is no paid subscription and no in-app purchase in this release. The database control for invitation-only sign-up has not been applied yet.

## Age

You must be 18 or older to use the account. The current app does not enforce that rule: date of birth can be left blank, and onboarding can be skipped. These terms must not be published until the app refuses use by a person under 18.

## Acceptance

Before an account is used, you must confirm that you are 18 or older and accept these terms, the Privacy Policy and the Health & Fitness Disclaimer. The current app records a terms version and time only for some email sign-ups, in Auth user metadata that the signed-in user can change. Invited accounts, Sign in with Apple and Google do not record acceptance. These terms must not be published until acceptance of this version is recorded for every way in, in a server record the user cannot edit.

## Your account

You are responsible for activity on your account and for keeping your password private. Email confirmation and password reset use the links Supabase sends. A new invited account must replace the temporary password on first sign-in.

## Acceptable use

Do not misuse the service, attempt to access another person’s account or invitation tools, or interfere with the app or its databases. Invitation administration is limited to authorised operators.

## Fitness, nutrition and training loads

Training plans, loads, calorie figures and health imports are general information. Read the Health & Fitness Disclaimer. You choose what is appropriate for you. DNA Gym AI does not promise fitness, weight or health results, and it does not provide a medical or dietary prescription.

## Consumer rights

Nothing in these terms excludes, restricts or modifies any consumer guarantee, right or remedy under the Australian Consumer Law that cannot lawfully be excluded. If the Australian Consumer Law applies to this free app, those guarantees continue. This draft does not decide every guarantee that applies to a free invitation service. A solicitor must settle that.

The operator does not exclude liability for death or personal injury caused by negligence where Australian law does not allow that exclusion. Subject to those non-excludable rights, the app is fitness software supplied as available, not medical care.

## Your training records

Workouts and measurements you enter stay on your account so the app can show them to you. Exercise names, instructions and demonstration media are part of the product catalogue. Third-party catalogue rights are described in the Privacy Policy. The written ExerciseDB licence is not in the repository.

## Availability and ending access

The service can change or be unavailable. Complimentary access can be revoked without deleting your workouts. You can delete your account from Profile. The delete account page describes what that removes and what can remain. That page does not replace deletion inside the app.

## Changes to these terms

If these terms change, the version date will change. Continued use after the new version is presented is not, by itself, treated as acceptance until the app records acceptance of that version. A solicitor should confirm that mechanism.

## Contact

Support: support@dnagymai.com. That address is not noreply@dnagymai.com, which sends invitation and Auth email.

# Health and Fitness Disclaimer

## General fitness information

DNA Gym AI provides general fitness, exercise and wellness information for education and information. It is not medical advice, a diagnosis, or a treatment plan. It is not a substitute for advice from a doctor, dietitian, physiotherapist or other qualified health professional.

The operator intends the app to stay inside general fitness and wellness software, rather than therapeutic goods. Whether a Therapeutic Goods Administration exclusion applies has not been assessed. This draft does not claim that exclusion.

## Training loads and programs

Workout plans, exercise choices, progressive-overload suggestions, repetitions, sets and loads are general guidance. A suggestion can include a heavier or lighter load. Choose a load you can control with good technique. Stop or change an exercise if you feel pain or unusual symptoms. Suggestions are not instructions you must follow.

Programs labelled AI are assembled on your device from the exercise library and your answers. They are not a program from an external AI provider, and they are not professional or medical advice. A hard set can still be followed by a suggestion to add load. One starter note tells you to stop some deadlift repetitions short of failure. The app does not screen you for injury, pregnancy or illness before it shows a plan.

## Stop and get help

Exercise has inherent risks, including strains, falls and cardiac events. Stop exercising and seek urgent medical care if you have chest pain, fainting, severe shortness of breath, sudden or severe pain, dizziness, or other concerning symptoms.

If you have a medical condition or injury, are pregnant, are returning after a long break, have a history of disordered eating, or are unsure whether a session or a calorie target is appropriate, talk to a qualified professional before you rely on the app.

## Calorie estimates

Calorie, energy and body-composition figures are estimates. The maintenance estimate in the current app is body weight in pounds multiplied by 13, then adjusted for the goal you pick, and kept between 1,200 and 6,000 kilocalories. It does not use age, sex or height. It is not a measured requirement and it is not suitable as a diet for a person under 18. The proposed release is limited to people 18 or older. Individual needs differ. People with a medical condition, pregnancy, or an eating-disorder history should not use the estimate in place of professional advice.

## Apple Health

Figures imported from Apple Health depend on the devices and services that recorded them. DNA Gym AI reads them only after you connect Apple Health, to update measurements you import and to associate workout energy or cardio. It does not write health records. Health Connect is not part of the initial Australian iPhone release.

## No promised results

DNA Gym AI does not guarantee fitness, weight loss, muscle gain or any health outcome. Your rights under the Australian Consumer Law, where they apply and cannot be excluded, are not removed by this disclaimer.

# Support

## Email

Email support@dnagymai.com. Include what you were trying to do, that you are on iPhone, and the email address on the account. Do not send your password, a temporary password, or medical records.

## What support can help with

- Account and sign-in help

- Password reset

- Invitation and complimentary access, including a revoked invitation

- Workout logging questions

- Apple Health connection

- Technical problems

- Privacy, access, correction and account deletion

Support email is not a medical or emergency service. If you have chest pain, fainting, severe shortness of breath or sudden severe pain, contact emergency services.

## Privacy requests and complaints

For access, correction or a privacy complaint, use the same address and put “Privacy” in the subject. The proposed response target is 30 days. That target has not been settled by a solicitor. If you remain dissatisfied, you can contact the Office of the Australian Information Commissioner at oaic.gov.au.

## Delete your account

If you are signed in, open Profile, go to the Account section, and choose Delete account. The steps and the limits are on the delete account page. If you cannot sign in, email support from the address on the account.

# Delete account

## Delete inside the app

If you are signed in, open Profile. In the Account section, choose Delete account. Confirm Delete account permanently, or choose Cancel to keep the account.

The app tells you that this permanently deletes the DNA Gym AI account and the workouts, measurements, cardio and programs stored for it.

## If you cannot open the app

Email support@dnagymai.com from the address on the account. Suggested subject: DNA Gym AI account deletion request. Do not send your password, a temporary password, or medical records.

## What deletion removes

The signed-in request asks the server to delete the Auth user. Related profile, workout, program, measurement, cardio, health-connection and entitlement rows for that account are removed by database cascade. A stored Sign in with Apple token is revoked when the server can do so. Revocation failing does not keep the DNA Gym AI account. The phone you confirm on clears its local copy and signs you out.

## What can remain

- A copy on another device, until that device signs out and clears local data.

- An invitation record for the email address. Deleting the account does not remove it. Whether that must change is a question for a solicitor.

- Records that remain in Apple Health. This deletion does not change Apple Health.

- Provider backups. [Insert the Supabase backup retention. It is not recorded, and this draft does not guess a number of days.]

How information is handled is described in the Privacy Policy.
