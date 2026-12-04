# Email Marketing

Kit requests originate only from server routes. Phase 0 supports `newsletter` and `app-waitlist` sources after configuration. Future segments: Android interest, daily challenge, shopping and instructors.

Required variables: `KIT_API_KEY`, `KIT_FORM_ID_NEWSLETTER`, `KIT_FORM_ID_APP_WAITLIST`. Create separate Kit forms/tags, configure double opt-in as appropriate, verify sender identity and test unsubscribe handling. Never place the API key in browser code or logs.

Every form requires explicit unchecked consent, a clear purpose, privacy context and an unsubscribe statement. The lead magnet is an original “American Mahjong Beginner’s Roadmap”; it must be written and reviewed before delivery automation is enabled. No annual-card content belongs in a lead magnet.

Production should add IP-aware rate limiting, bot defense and monitoring at the edge before promotion. Retention and deletion language depends on the reviewed privacy policy.
