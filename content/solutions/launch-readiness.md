---
title: Launching a Product
slug: launch-readiness
kind: situation
order: 6
icon: Rocket
accent: emerald
eyebrow: Before you go live
heading: Pre-launch security testing
tagline: Find it before your first thousand users do.
summary: A pre-launch security engagement — threat model, code review and a penetration test with every fix verified before the product meets real traffic.
question: What security testing should you do before launching a product?
answer: Before launch, threat model the design, review the authentication and authorisation code, run a penetration test against a production-like environment, fix what it finds, and re-test. Launching without this means your first security review is performed by whoever finds the product first.
seo:
  title: Pre-Launch Security Testing & Readiness
  description: Pre-launch penetration testing, threat modelling and secure code review, with every fix verified before your product goes live to real users.
media: /media/solutions/launch-readiness.svg
pressures:
  - title: The deadline is already set
    description: Launch dates rarely move for security. Testing has to be scoped tightly, start on a staging environment and produce fixes your team can merge in days, not quarters.
  - title: Nothing has ever been attacked
    description: A system that has never faced hostile traffic has never had its assumptions tested. The first real probe usually finds something nobody considered.
  - title: Fixing now is cheapest
    description: An authorisation flaw caught before launch is a pull request. The same flaw found after launch is an incident, a disclosure and a migration.
risks:
  - Default credentials, debug endpoints and verbose errors left enabled from development
  - Authorisation written for the happy path, with no check on what another user can request
  - Secrets committed during the build and never rotated before going live
  - Infrastructure assembled by hand under deadline, with over-permissive access
  - No logging, so the first incident cannot be reconstructed
  - Third-party integrations wired in with broader scope than they need
checks:
  - A threat model of the design before the test, so the engagement targets what matters
  - Manual penetration testing of the application, APIs and any mobile client
  - Secure code review of authentication, authorisation and payment or data handling
  - Cloud and deployment review of the environment you are launching on
  - A prioritised fix list your team can work through in sprint order
  - A free re-test of every fix, and a report you can show customers and investors
services:
  - /services/offensive-security/web-application-penetration-testing
  - /services/application-security/security-architecture-threat-modelling
  - /services/application-security/secure-code-review
  - /services/application-security/secrets-exposure-audit
  - /services/cloud-security/secure-cloud-architecture
  - /services/offensive-security/security-regression-testing
faq:
  - question: How long before launch should we book?
    answer: "Three to four weeks is comfortable: a week of testing, a week for your team to fix, then a re-test with room to spare. We can compress it, but fixes need time that testing cannot borrow."
  - question: Can you test a staging environment?
    answer: Yes, and it is usually better. We need staging to mirror production configuration — same authentication, same roles, same infrastructure — otherwise findings do not transfer.
  - question: What if you find something serious close to launch?
    answer: We tell you immediately rather than saving it for the report, with the fix and a view on whether it is a launch blocker. The decision stays yours; the information arrives in time to make it.
---

The cheapest security work you will ever buy happens in the weeks before launch, while fixing something still means editing code rather than writing to customers.
