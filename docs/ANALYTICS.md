# Analytics

`src/lib/analytics.ts` defines the typed event boundary. Firebase Analytics is deferred until consent and configuration are approved.

Planned events: `landing_page_viewed`, `lesson_started`, `lesson_completed`, `exercise_started`, `exercise_answered`, `exercise_completed`, `daily_challenge_completed`, `assessment_completed`, `newsletter_signup`, `app_waitlist_signup`, `android_waitlist_signup`, `app_store_clicked`, `shopping_quiz_started`, `shopping_quiz_completed`, and `affiliate_link_clicked`.

Common safe properties include stable content ID/version, ruleset, skill, difficulty, result category, page path, UTM source/medium/campaign and referrer domain. Never send email, name, full URL query strings, free text, Firebase UID or other personal data as analytics parameters.

Consent must precede non-essential analytics where required. Primary funnels: landing → exercise start → completion → next action; newsletter view → consented signup; app CTA view → waitlist/app-store action. Event changes require this document and typed definitions to change together.
