# Proposed in-app legal text

Version 2026-12-02-draft. This file is the plain text of the proposed website pages, for a later app build. It is not in the app. It has not been reviewed by an Australian solicitor and it is not a compliance claim.

# Privacy Policy

## Who offers the app

DNA Gym AI is offered by Daniel Barnes, an Australian sole trader, using his existing Australian Business Number. The iPhone app is signed with an Apple Developer account registered as Daniel Barnes (Individual). This draft does not print the ABN, a registered business name, or a street address. Those details are still to be added from the operator’s own records if a solicitor says they must appear.

The proposed governing law is the law of New South Wales, Australia. That choice is a proposal for the solicitor to settle. It does not remove rights that the Australian Consumer Law, or another Australian law, does not allow a contract to take away.

## The release this draft describes

The operator has confirmed that the first public App Store release is Australia only, free, invitation-only, and available only to people aged 18 or over. Paid subscriptions and availability outside Australia are not part of this draft. The database switch that enforces invitation-only sign-up has not been applied, so this draft must not be published as if that switch were already on.

Whether the Privacy Act 1988 (Cth) applies to the operator has not been decided in this draft. The Australian Privacy Principles are followed here as the standard the operator proposes to meet. A solicitor must decide whether the Act applies, including through the small-business provisions or because the app is treated as a health service. The same solicitor must decide whether the Health Records and Information Privacy Act 2002 (NSW) applies.

## Information the app handles

If you create or use an account, the app can hold:

- Your email address, and a password processed by Supabase Auth. The app database does not keep the temporary invitation password.

- Your name, sex, training goal, experience, unit preferences and an optional goal weight, if you enter them.

- Body measurements you enter, including weight, height, body fat, lean mass and circumferences such as chest, waist, hips and limbs.

- An optional date of birth on your profile, if you choose to save one after health consent.

- Workouts, sets, repetitions, loads, effort notes, exercise notes, programs and cardio sessions.

- A calorie estimate calculated on the device from a body weight you have logged or imported, and from the goal you select. It does not use age, sex, height or goal weight.

To use the account you confirm that you are 18 or older. You enter a date of birth for that check. The server checks it against 18 on the Australia/Sydney calendar and does not store the date. It stores that the account was confirmed for the minimum age, and the time of that confirmation. TestFlight 0.1.0 (10) does not contain this check. The database rule is written and has not been applied.

A date of birth on the profile is separate. You can leave it blank. A new profile date is saved only after you grant health consent. You can clear a date already saved without granting consent again. That date is not the 18+ record, and the calorie estimate does not use it.

Sex is optional. It selects the body illustration. The profile says it is not a medical record. It is not used in the calorie estimate.

Height is a body measurement. A new height is saved only with health consent, and the profile shows the latest height. Goal weight is an optional training target. It is not a measured body weight, and it is not the weight used for the calorie estimate. You can save a goal weight without the health-consent switch, so a training goal stays available if you decline that consent. A solicitor has not decided whether a goal weight is health information.

The app does not ask for a photograph of you, precise location, payment card, or government identifier. The current source has no advertising or analytics kit.

## Sensitive health information

Body measurements, including height, heart rate, active energy, workout history and calorie estimates can be health information. An optional profile date of birth is treated the same way once you choose to save it. Under the Australian Privacy Principles, health information is sensitive information and ordinarily requires your consent. The prepared app asks for that consent before a new body measurement, a new height, a new profile date of birth, or an Apple Health import, and it stores the consent version and time in a server record you cannot edit. Declining or withdrawing consent leaves workout logging, programs and the rest timer available. Information already stored stays until you delete it or delete the account.

That consent is in the app branch prepared for review. It is not in TestFlight 0.1.0 (10), and the database rule has not been applied. These pages should not go live until that build is the one people use and the database rule is on. Apple’s own permission screen is a second step after the in-app consent.

## Apple Health and Health Connect

On iPhone, if you connect Apple Health, the app can read body weight, body fat, height, heart rate, active energy and workouts. It uses those reads to fill measurements you choose to import and to attach energy or cardio to a DNA Gym AI session. It does not write Apple Health records. Records already in Apple Health stay there if you delete your DNA Gym AI account.

Health Connect is the Android equivalent in the shared product. It is not part of the initial Australian iPhone release. If an Android app is offered later, this policy has to be updated first. The reads would be weight, body fat, height, heart rate, active calories and exercise sessions.

## Programs labelled AI

Programs labelled AI are assembled on your iPhone from the exercise library and your answers. The app does not send your account, workouts, measurements or health data to a separate AI provider. There is no external AI service in the current app dependencies.

## Invitations and email

An invitation administrator can prepare access for an email address. Invitation email is sent from the server through Resend, from noreply@dnagymai.com. The operator confirmed the account. The legal provider is Plus Five Five, Inc. The verified sending domain is dnagymai.com. The sending region is Tokyo, Japan (ap-northeast-1). Section 6.1 of the data-processing agreement names the United States as the primary processing location. The agreement was updated on 31 December 2025 and signed by Resend on 14 January 2026. The subprocessor list was updated on 5 November 2026 and identifies all 22 listed providers as USA. This draft does not say that each of those 22 providers receives DNA Gym AI customer data.

A new account can receive a temporary password in that email. The password is not stored in the app database. An existing account is not given a new password. The recommended change, which has not been made, is to email a single-use link so the person sets a password that Resend never receives. Password reset and sign-up confirmation are sent by Supabase Auth, not by this Resend function.

Exhibit A of the Resend agreement identifies sensitive-data processing as not applicable. The invitation message does not include health information, body measurements, workout records, or calorie figures. Email tracking is not configured. TLS is opportunistic. The Resend dashboard reports SOC 2 Type II compliance and annual penetration testing. Those are Resend’s reports. This draft does not say DNA Gym AI holds that certification. The account is on the free transactional plan: 3,000 emails a month and 100 a day.

The invitation record keeps the email address. Deleting the account does not delete that invitation record. A solicitor needs to decide whether that email must be removed or anonymised when you ask for deletion.

## Where information is held

Account and training data are stored in Supabase on the Pro plan. The operator read the project dashboard on 2 December 2026. The primary database location is Sydney, Australia. The Supabase region code is ap-southeast-2. The app reaches that project at https://auth.dnagymai.com. A database hosted in Sydney does not mean every company that handles the information does that work in Australia.

Exercise demonstration media is stored in Cloudflare R2 bucket dna-gym-ai-exercise-media. The operator confirmed the bucket location as Oceania (OC). That location is not the processing country of the website or of every Cloudflare service. The bucket’s public development address is enabled, no custom domain is configured, and completed animation files are not deleted automatically. The website itself is served by Cloudflare. Sign in with Apple, and Google sign-in where you use it, receive the identity those providers return. For Sign in with Apple, the server stores an Apple refresh token so the Apple link can be revoked when you delete the account. The token is not shown in the app.

If the Privacy Act 1988 applies, an invitation sent through Resend discloses personal information overseas. The agreement’s primary processing location is the United States. The sending region is Tokyo, Japan. This draft does not decide that the Act applies, and it does not say Australian Privacy Principle 8 is met. The countries where Supabase’s other processors, the website’s Cloudflare service, Apple and Google handle this product’s information are not yet recorded. [Insert each remaining country from the provider contract or dashboard. Do not guess it, and do not copy the Sydney database region into this list.] If information is disclosed overseas, the operator proposes to remain accountable for that handling under that principle, subject to the solicitor’s advice.

## Why it is held

The information is used to create your account, keep your training on that account, show exercise guidance, estimate a calorie target, import health data you connect, send invitation and sign-in email, and delete the account when you ask. It is not sold. It is not used for advertising.

If you do not provide an email address, the app cannot keep a cloud account. If you decline Apple Health, you can still log training manually.

## Security

The database uses row-level security so an account reads its own rows. The service-role secret is not in the app. The iPhone session is stored in the device secure store. Traffic to Supabase uses HTTPS. No independent security certification or penetration test is recorded for this product, and this draft does not claim one.

## How long it is kept

Profile, workout, program, measurement, cardio, health-connection and entitlement rows are kept while the account exists. Delete account, in Profile, asks the server to delete the signed-in Auth user. Those related rows are removed by database cascade. The device you use for deletion also clears its local copy and signs you out. Another device can keep a copy until it signs out and clears local data.

The operator read the Supabase backup settings on 2 December 2026. The project takes automatic physical database backups every day and keeps those scheduled backups for seven days. Point-in-Time Recovery is off. A deleted account can therefore remain inside a database backup until that backup ages out, which on these settings is within seven days of the backup being taken. Storage API objects are not included in those scheduled database backups. The app’s exercise media is in Cloudflare R2. Completed animation files have no automatic expiry. The only lifecycle rule confirmed for that bucket is the default cleanup of incomplete multipart uploads. This draft does not state a retention period for the website. The Resend agreement says customer data is deleted within 90 days of terminating that account, subject to the exceptions in the agreement. How long a sent invitation is kept while the Resend account stays open was not confirmed. The app code does not use the Supabase Storage API.

## Access, correction and deletion

You can correct your name, measurements and workouts in the app. For other access or correction, email support@dnagymai.com from the address on the account. The operator proposes to respond within 30 days. That is a proposed service target, not a statutory deadline confirmed by a solicitor.

Deletion steps are on the delete account page. Do not email your password, a temporary password, or medical records.

## Complaints

Email support@dnagymai.com first and ask for a privacy complaint to be reviewed. If you are not satisfied, you can contact the Office of the Australian Information Commissioner at oaic.gov.au. If a solicitor confirms that the NSW health-records law applies, you may also contact the Information and Privacy Commission NSW. This draft does not decide that the NSW Act applies.

## If information is accessed without authorisation

There is no written breach procedure in the product repository. The proposed procedure is: contain the incident, work out what information was involved, decide whether serious harm is likely, and, if the Notifiable Data Breaches scheme applies, notify the Office of the Australian Information Commissioner and the people affected. A solicitor must confirm whether that scheme applies before this paragraph is treated as the operator’s procedure. No cyber-insurance policy is recorded.

## Exercise images and other people’s content

The operator has located the ExerciseDB End User License Agreement from DevWorx Consulting LLC, version 2026.2, effective 13 August 2026. It is perpetual, non-exclusive, non-transferable, and non-sublicensable. He says it permits a commercial fitness application to display the animations and to generate workouts and exercise recommendations, subject to the agreement’s restrictions. This draft does not quote the agreement, and it does not say the app already meets every restriction. A separate audit found the original animation files on a public media host. That finding is not fixed in this draft. The operator has confirmed that the remaining original artwork was created during development. This draft does not name a registered copyright or a written assignment. Montserrat is the bundled font. The rest-timer sounds in the current app are original generated tones. The approved black DNA GYM AI wordmark is unchanged.

## Contact

Privacy questions: support@dnagymai.com. Do not send personal, password or health information to noreply@dnagymai.com.

# Terms of Use

## Who offers the app

DNA Gym AI is offered by Daniel Barnes, an Australian sole trader, using his existing Australian Business Number. The iPhone app is signed with an Apple Developer account registered as Daniel Barnes (Individual). This draft does not print the ABN, a registered business name, or a street address. Those details are still to be added from the operator’s own records if a solicitor says they must appear.

The proposed governing law is the law of New South Wales, Australia. That choice is a proposal for the solicitor to settle. It does not remove rights that the Australian Consumer Law, or another Australian law, does not allow a contract to take away.

## The service

DNA Gym AI lets you plan and log strength and cardio training, view exercise guidance, estimate a calorie target, and, if you connect Apple Health, import selected health data. Programs labelled AI are assembled on your iPhone from the exercise library and your answers. They are not produced by an external AI service.

The operator has confirmed that the public release is Australia only, free of charge, invitation-only, and limited to people aged 18 or over. A store download does not by itself grant access. An authorised invitation can grant complimentary access. That access can be revoked. Revocation does not delete the workouts stored on the account. There is no paid subscription and no in-app purchase in this release. The database control for invitation-only sign-up has not been applied yet.

## Age

You must be 18 or older to use the account. The prepared app asks for a date of birth, checks it on the Australia/Sydney calendar, and does not store that date. TestFlight 0.1.0 (10) does not contain this check, and the database rule has not been applied. These terms must not be published until the build people use refuses an account that has not passed that check.

## Acceptance

Before an account is used, you must confirm that you are 18 or older and accept these terms, the Privacy Policy and the Health & Fitness Disclaimer. The prepared app records that acceptance in a server row the signed-in user cannot edit, for email, invitation, Sign in with Apple and Google. TestFlight 0.1.0 (10) does not contain that screen, and the database rule has not been applied. These terms must not be published until that rule is on and the build people use is the one that records acceptance. Auth user metadata is not the acceptance record.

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

Workouts and measurements you enter stay on your account so the app can show them to you. Exercise names, instructions and demonstration media are part of the product catalogue. The operator has located an ExerciseDB licence from DevWorx Consulting LLC, version 2026.2, effective 13 August 2026. This draft does not quote it and does not say every restriction is already met. The remaining original artwork was created during development.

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

Calorie, energy and body-composition figures are estimates. The maintenance estimate in the current app is body weight in pounds multiplied by 13, then adjusted for the goal you pick, and kept between 1,200 and 6,000 kilocalories. It does not use age, sex, height or goal weight. It is not a measured requirement and it is not suitable as a diet for a person under 18. The proposed release is limited to people 18 or older. Individual needs differ. People with a medical condition, pregnancy, or an eating-disorder history should not use the estimate in place of professional advice.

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

- Supabase database backups. The operator confirmed daily physical backups kept for seven days, with Point-in-Time Recovery off. A deleted account can remain in a backup until that backup ages out. Storage API objects are not part of those database backups. Exercise media loaded from Cloudflare is a separate store, and this draft does not state how long Cloudflare keeps it.

How information is handled is described in the Privacy Policy.
