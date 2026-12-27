---
title: Application Security
slug: application-security
order: 2
icon: Code
accent: violet
label: appsec
tagline: Secure the code and everything it pulls in.
summary: Code review, dependency and supply-chain audits, secrets, SBOMs and pipeline gates — plus secure development for teams who want the next build to start right.
seo:
  title: Application Security & Secure Code Review
  description: Secure code review, dependency and supply-chain audits, secrets detection, SBOM and license review, secure CI/CD pipelines and DevSecOps implementation.
media: /media/services/code-hero.svg
highlights:
  - title: Reviewed by people who also break software
    text: The same engineers who exploit applications read your code — so the review finds the auth and logic flaws a rule-based scanner has no way to understand.
    media: /media/services/secure-code.svg
  - title: Findings arrive as patches, not homework
    text: Every issue comes with the fix written out — a diff, a configuration change or a pull request your team can review and merge the same day.
    media: /media/services/findings-to-fixed.svg
  - title: The gate stays after we leave
    text: We wire the checks into your pipeline and tune them until the noise is gone, so the next vulnerable change is blocked without anyone filing a ticket.
    media: /media/services/pipeline.svg
process:
  - { title: "Baseline", description: "Read-only access to the repository, a dependency inventory and a first pass for quick wins." }
  - { title: "Threat model", description: "Map trust boundaries, data flows and the abuse cases worth testing for this system." }
  - { title: "Deep review", description: "Manual review of auth, access control and business logic, backed by static and dependency analysis." }
  - { title: "Remediate", description: "Fixes written as diffs or pull requests, prioritised by exploitability and effort." }
  - { title: "Gate", description: "Checks wired into CI and tuned, so the same class of issue cannot merge again." }
deliverables:
  - { title: "Code review report", description: "Findings by file and line, with proof, impact and the fix." }
  - { title: "Threat model", description: "Trust boundaries, data flows and abuse cases, in a diagram your team can keep using." }
  - { title: "Dependency inventory & SBOM", description: "Everything you ship, with licenses, known CVEs and end-of-life status." }
  - { title: "Pipeline configuration", description: "Tuned security gates committed to your repository, documented for your team." }
technologies: [Semgrep, CodeQL, SonarQube, Trivy, Grype, Syft, gitleaks, TruffleHog, Renovate, GitHub Actions, GitLab CI, OWASP Dependency-Check]
faq:
  - question: Do you need access to our source code?
    answer: Yes, read-only, under NDA. We can work in your repository host or from a snapshot on an isolated machine, and we never push to your branches without permission.
  - question: Is this the same as a penetration test?
    answer: No, and the two find different things. A pentest attacks the running system from outside; a code review reads the logic behind it. Teams who do both close the gap between what is reachable and what is written.
  - question: Which languages and frameworks do you review?
    answer: JavaScript and TypeScript, Python, PHP, Java, C#, Go, Dart and the common frameworks around them. Tell us your stack in the scoping call and we will say honestly whether it is in our depth.
  - question: Can you fix the issues, or only report them?
    answer: Either. Most clients take the patches and merge them with their own team; some hand us the remediation work as a separate, fixed-scope piece.
answer: "Application security covers everything that decides whether the software you ship can be abused: the code your team writes, the open-source packages it pulls in, the secrets it handles and the pipeline that builds it. It combines manual code review, dependency and secrets auditing, and security gates inside CI."
flow:
  title: Where we plug into your delivery chain
  lead: Code travels a fixed path from an editor to production. We attach to each link in that chain, so a flaw is caught at the cheapest point rather than by a customer.
  stages:
    - label: Write
      detail: Developers and AI assistants produce code against your architecture and standards.
      icon: Code
      logos: [Python, Node.js, GitHub]
      kodesec: Threat model first, then manual review of auth and business logic
    - label: Review
      detail: Pull requests, static analysis and reviewer checks before anything merges.
      icon: GitBranch
      logos: [GitHub, GitLab, Bitbucket]
      kodesec: Secure code review with fixes written as diffs
    - label: Build
      detail: CI builds, tests, scans and signs every change that passes review.
      icon: Workflow
      logos: [GitHub Actions, GitLab CI, Jenkins]
      kodesec: Security gates tuned to block what matters and stay quiet otherwise
    - label: Package
      detail: Third-party dependencies and your own artefacts enter the supply chain.
      icon: Boxes
      logos: [npm, PyPI, Docker, Renovate]
      kodesec: Dependency, malware, licence and SBOM auditing
    - label: Ship
      detail: Signed artefacts deploy into the environments that serve your customers.
      icon: Rocket
      logos: [Docker, Kubernetes, AWS]
      kodesec: Provenance checks and a penetration test before launch
subservices:
  - title: Secure Code Review
    slug: secure-code-review
    answer: A secure code review is a manual reading of your source by a security engineer, backed by tuned static analysis. It targets authentication, authorisation and business logic, which is where exploitable flaws concentrate, and returns findings tied to a file, a line and a working fix.
    flowStage: Review
    icon: FileCode2
    featured: true
    badge: Flagship
    summary: Manual review of authentication, authorisation and business logic, backed by static analysis — with every finding tied to a file, a line and a fix.
    offerings: [Manual security code review, Static analysis (SAST) with tuned rules, Authentication & authorisation review, Business logic & abuse case review, Input validation & injection review, Fixes supplied as diffs or pull requests]
    problems: [Scanner output is full of false positives and the real issues are buried, The riskiest logic in the codebase has never been read by a security engineer, AI-assisted code is landing faster than anyone can review it]
    media: /media/services/secure-code.svg
  - title: Dependency & Supply-Chain Audit
    slug: dependency-supply-chain-audit
    answer: A dependency and supply-chain audit inventories every package your software pulls in and ranks known CVEs by whether your code can actually reach the vulnerable path. It also finds malicious, typosquatted, abandoned and end-of-life packages, and produces a prioritised upgrade plan.
    flowStage: Package
    icon: Boxes
    featured: true
    summary: Everything your application pulls in, audited — known CVEs ranked by whether your code can actually reach them, plus malicious and abandoned packages.
    offerings: [Dependency inventory across every service, Known CVE review with reachability analysis, Malicious & typosquatted package detection, End-of-life & unmaintained dependency review, Lockfile & build integrity review, Prioritised upgrade plan]
    problems: [You have hundreds of dependency alerts and no way to tell which ones matter, A package you depend on was taken over or abandoned and nobody noticed, Upgrading anything feels risky because nothing is tested]
  - title: Secrets Exposure Audit
    slug: secrets-exposure-audit
    answer: A secrets exposure audit finds the API keys, tokens and credentials sitting in your repositories, git history, CI logs and container images. It covers rotation of what is found and pre-commit and pipeline blocking, because a committed key stays valid in history long after it is deleted from the code.
    flowStage: Write
    icon: Lock
    featured: true
    summary: Find the API keys, tokens and credentials sitting in your code, git history, CI logs and container images — then rotate them and stop the next leak.
    offerings: [Repository & git history scanning, CI/CD log & artefact review, Container image & build cache review, Public exposure check across published code, Credential rotation plan, Pre-commit & pipeline secret blocking]
    problems: [A key was committed years ago and is still valid in the git history, Credentials live in environment files that are shared over chat, Nobody knows which tokens are in use or who owns them]
  - title: SBOM & License Risk Review
    slug: sbom-license-review
    answer: An SBOM is a machine-readable inventory of every component you ship, generated in CycloneDX or SPDX format. A licence review maps each component to its obligations, flagging copyleft and commercial risks before an enterprise customer, auditor or acquirer finds them for you.
    flowStage: Package
    icon: ScrollText
    summary: A software bill of materials for everything you ship, with the copyleft and commercial licence risks flagged before a customer or acquirer finds them.
    offerings: [SBOM generation (CycloneDX & SPDX), Open-source licence inventory, Copyleft & attribution risk review, Customer & procurement questionnaire support, Policy for accepting new dependencies, Refreshed SBOM per release]
    problems: [An enterprise customer or auditor has asked for an SBOM you cannot produce, Nobody has checked whether a copyleft licence crept into a commercial product, Due diligence for a raise or acquisition is coming and the stack is undocumented]
  - title: Secure CI/CD Pipelines
    slug: secure-ci-cd-pipelines
    answer: Securing a CI/CD pipeline means adding checks that block vulnerable changes, hardening the pipeline itself, and signing what it builds. It covers pull request checks, tuned security gates, runner credential and permission scoping, build provenance and branch protection policy.
    flowStage: Build
    icon: GitBranch
    featured: true
    summary: Pipelines that build, test, scan and sign every change — with the checks tuned so they block what matters and stay quiet about what does not.
    offerings: [Pipeline security review, Security gates in GitHub Actions GitLab CI or Jenkins, Pull request checks with inline findings, Build provenance & artefact signing, Pipeline credential & permission hardening, Branch protection & release policy]
    problems: [Security checks exist but everyone has learned to click through them, Pipeline runners hold credentials that can reach production, Deployments are manual and the person who understands them is on leave]
    media: /media/services/pipeline.svg
  - title: DevSecOps Implementation
    slug: devsecops-implementation
    answer: DevSecOps implementation puts security into the workflow your engineers already use rather than beside it. It covers tool selection and rollout, IDE and pull request integration, a triage and ownership model for findings, policy as code guardrails, and enabling security champions inside the team.
    flowStage: Build
    icon: Workflow
    featured: true
    summary: Security built into how your team already ships — tooling, gates, ownership and the runbooks that keep it working after the engagement ends.
    offerings: [Security tooling selection & rollout, Developer workflow & IDE integration, Vulnerability triage & ownership model, Security champions enablement, Policy as code & guardrails, Ongoing retainer support]
    problems: [Security tools were bought but never adopted by the engineering team, Findings pile up because nobody owns triage, Every release depends on a manual checklist somebody remembers to run]
  - title: Security Architecture & Threat Modelling
    slug: security-architecture-threat-modelling
    answer: Threat modelling maps trust boundaries, data flows and abuse cases before code is written, so the design accounts for how the system will be attacked. It produces a diagram your team keeps using, plus decisions on authentication, authorisation, isolation and multi-tenancy.
    flowStage: Write
    icon: Layers
    featured: true
    summary: Design reviews and threat models before you build — trust boundaries, data flows and the abuse cases that decide how the system should be structured.
    offerings: [Security architecture review, Threat modelling workshops (STRIDE), Trust boundary & data flow mapping, Authentication & authorisation design, Multi-tenancy & isolation review, Architecture decision records]
    problems: [You are about to build something big and want the foundations right, Multi-tenant data separation rests on application code nobody has reviewed, Architecture decisions are being made with no security voice in the room]
    media: /media/services/architecture.svg
  - title: Secure Software Development
    slug: secure-software-development
    answer: Secure software development means building a product with threat modelling, secure defaults, code review and automated security checks from the first commit, then penetration testing it before launch and fixing what the test finds. Security is part of delivery rather than an audit afterwards.
    flowStage: Write
    icon: ShieldCheck
    featured: true
    summary: Platforms, business systems and apps engineered with threat modelling, secure defaults and a penetration test before launch — not a security review the week after.
    offerings: [Security architecture from day one, Secure coding standards & code review, Automated security checks in CI, Pre-launch penetration test with fixes applied, Documentation & handover, Post-launch support]
    problems: [You handle payments health or personal data and cannot afford a breach, Enterprise customers will review your security before they buy, A previous vendor shipped fast and left the security work undone]
  - title: Vulnerability Patching & Legacy Upgrades
    slug: vulnerability-patching-legacy-upgrades
    answer: Patching and legacy upgrade work moves you off end-of-life frameworks and vulnerable dependencies without breaking production. It covers breaking-change analysis, a regression safety net before upgrading, staged rollout with rollback, and the migration plan nobody internally has time to write.
    flowStage: Package
    icon: Wrench
    summary: The unglamorous work — upgrading end-of-life frameworks and vulnerable dependencies without breaking production, in reviewable steps you can roll back.
    offerings: [End-of-life framework & runtime upgrades, Vulnerable dependency upgrades, Breaking change analysis & migration plan, Regression safety net before upgrading, Staged rollout with rollback, Maintenance retainer]
    problems: [The framework you run on stopped receiving security patches, The original developers are gone and nobody will touch the upgrade, Patching is postponed every quarter because the risk of breaking it feels worse]
  - title: AI & LLM Application Security
    slug: ai-llm-application-security
    answer: "AI application security tests the features your product builds on a model: prompt injection and jailbreaks, agent and tool permissions, retrieval that crosses user boundaries, and output handled as trusted input downstream. It also maps what data leaves your systems for the model provider."
    flowStage: Write
    icon: Sparkles
    badge: New
    summary: Testing and hardening for AI features — prompt injection, tool and agent permissions, data leakage through context, and what your model provider can see.
    offerings: [Prompt injection & jailbreak testing, Agent & tool permission review, Context and training data leakage review, Output handling & downstream injection review, Model provider data flow review, Guardrail design & evaluation]
    problems: [An AI feature can read customer data and nobody has tested what it will repeat, Agents can call internal tools with permissions no human user would get, You need to answer a customer questionnaire about what your AI sends to third parties]
---

We review software the way we would attack it — then write the fix. You keep the code, the SBOM, the threat model and the pipeline checks, documented well enough that your team can run them without us.
