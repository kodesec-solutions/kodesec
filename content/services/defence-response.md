---
title: Defence & Response
slug: defence-response
order: 4
icon: ShieldCheck
accent: amber
label: defend
tagline: Block what you can, see the rest, and know what to do at 3am.
summary: Runtime and bot protection, endpoint hardening, detection and alerting that maps to real attacker behaviour, incident response and malware investigation — plus the advisory work behind it.
seo:
  title: Defensive Security & Incident Response
  description: WAF and runtime protection, bot and abuse mitigation, endpoint hardening, detection engineering, incident response, malware investigation and compliance readiness.
media: /media/services/defence-hero.svg
highlights:
  - title: Alerts that mean something
    text: We tune detection against the techniques that actually apply to your stack and map it to MITRE ATT&CK — so the alerts that fire are the ones worth waking someone for.
    media: /media/services/observability.svg
  - title: Controls deployed, then proven
    text: A WAF nobody tested is decoration. We deploy protection, then attack it ourselves to show which rules hold and which quietly let the request through.
    media: /media/services/scan-verify.svg
  - title: A plan written before you need it
    text: Runbooks, contacts, isolation steps and evidence handling agreed in advance — so an incident is a procedure you follow, not a decision you improvise.
    media: /media/services/findings-to-fixed.svg
process:
  - { title: "Baseline", description: "Review existing controls, logging coverage and what an attacker could do unobserved." }
  - { title: "Deploy", description: "Put protection in place — WAF, bot rules, endpoint policy and log pipelines." }
  - { title: "Tune", description: "Cut false positives, map detection to attacker technique and agree alert ownership." }
  - { title: "Drill", description: "Attack your own controls, walk the runbook and fix what the drill exposes." }
  - { title: "Respond", description: "Investigate, contain and document when something real happens — then close the gap." }
deliverables:
  - { title: "Detection coverage map", description: "Which attacker techniques you would see, which you would miss, and the plan to close the gap." }
  - { title: "Tuned rule sets", description: "WAF, bot and detection rules in your platform, documented and version controlled." }
  - { title: "Incident runbooks", description: "Step-by-step response for the scenarios most likely to hit you, with contacts and decision points." }
  - { title: "Investigation report", description: "After an incident: timeline, root cause, scope of access and evidence for leadership or regulators." }
technologies: [Cloudflare, AWS WAF, Wazuh, Suricata, Falco, Grafana, Prometheus, Loki, osquery, Velociraptor, YARA, Sysmon]
faq:
  - question: Do you operate a 24/7 security operations centre?
    answer: No, and we will not pretend otherwise. We build and tune the detection, write the runbooks and respond within agreed hours on a retainer. If you need round-the-clock monitoring, we will help you select a provider and make sure what they monitor is actually useful.
  - question: Can you work with the tools we already pay for?
    answer: Usually yes. Most engagements start by making existing tooling earn its licence — coverage gaps and noisy rules are more common than missing products.
  - question: We think we have been breached. How fast can you start?
    answer: Contact us and say so directly. Investigation work is prioritised over scheduled assessments, and the first call is about containment, not scope.
  - question: Can you help with SOC 2 or ISO 27001?
    answer: We prepare the technical evidence auditors ask for and fix the gaps that would fail a control — testing, hardening, logging, policy and process. We are not an auditor and do not issue certifications.
answer: "Defensive security is what protects a system already running in production: WAF and bot controls at the edge, runtime and endpoint hardening, detection built for attacker behaviour rather than uptime, and a written response plan. It assumes prevention eventually fails and makes sure you see it when it does."
flow:
  title: What stands between an attack and your data
  lead: Defence is a chain of controls, not a product. Traffic arrives, workloads run, devices hold the keys, signals tell you what happened — and someone has to act on them.
  stages:
    - label: Edge
      detail: Traffic arrives — real customers, scrapers, credential stuffers and scanners together.
      icon: Shield
      logos: [Cloudflare, Nginx]
      kodesec: WAF and bot rules deployed, tuned, then bypass-tested by us
    - label: Runtime
      detail: Your application and the containers and clusters it runs inside.
      icon: Container
      logos: [Kubernetes, Docker, Falco]
      kodesec: Runtime protection and workload-level detection
    - label: Devices
      detail: Laptops and developer machines that hold source code, keys and production access.
      icon: Smartphone
      logos: [Linux, Android, iOS]
      kodesec: Endpoint hardening and extension and plugin control
    - label: Signals
      detail: Logs, metrics and alerts collected from every layer above.
      icon: Activity
      logos: [Grafana, Prometheus, Elastic]
      kodesec: Detection mapped to MITRE ATT&CK with the noise removed
    - label: Response
      detail: The hour after an alert fires, when the plan either exists or it does not.
      icon: Microscope
      logos: [Wireshark, Trivy]
      kodesec: Runbooks, investigation and a defensible timeline
subservices:
  - title: Runtime Application Protection
    slug: runtime-application-protection
    answer: Runtime application protection puts a WAF and application-layer controls in front of your service, tuned so they block exploitation without blocking customers. It includes virtual patching for vulnerabilities you cannot fix yet, rate limiting, and bypass testing of the rules themselves.
    flowStage: Edge
    icon: Shield
    featured: true
    summary: WAF and application-layer protection deployed, tuned and then attacked by us — so it blocks injection and exploitation without blocking your customers.
    offerings: [WAF deployment & rule tuning, Virtual patching for unfixed vulnerabilities, Rate limiting & abuse controls, False positive reduction, Bypass testing of your own rules, Monitoring & alert routing]
    problems: [A known vulnerability cannot be patched this quarter and needs covering now, Your WAF is in monitor-only mode because blocking broke checkout once, Nobody has ever tested whether the rules can be bypassed]
  - title: Bot & Abuse Protection
    slug: bot-abuse-protection
    answer: Bot and abuse protection raises the cost of automation against your login, checkout, search and signup flows. It covers credential stuffing and account takeover defence, scraping and enumeration controls, per-route and per-account rate limits, and monitoring for the patterns that follow.
    flowStage: Edge
    icon: Bot
    summary: Credential stuffing, scraping, fake signups and checkout abuse — controls that raise the cost for automation without adding friction for real users.
    offerings: [Credential stuffing & account takeover defence, Scraping & enumeration controls, Signup and promotion abuse controls, Bot management platform configuration, Rate limit design per route and account, Abuse monitoring & reporting]
    problems: [Login attempts spike from thousands of addresses and some succeed, Competitors or scrapers are taking your content and pricing continuously, Promotions and free trials are being farmed by automated accounts]
  - title: Endpoint & Device Hardening
    slug: endpoint-device-hardening
    answer: Endpoint hardening secures the laptops and developer machines that hold your source code, keys and production access. It covers a workstation baseline, disk encryption, patch policy, browser extension and IDE plugin control, local admin review and endpoint detection rollout.
    flowStage: Devices
    icon: Smartphone
    featured: true
    summary: Laptops and developer machines hardened against the supply-chain route into your code — disk encryption, patching, extension and plugin control, and least privilege.
    offerings: [Workstation hardening baseline, Disk encryption & screen lock enforcement, Patch & update policy, Browser extension & IDE plugin control, Local admin & privilege review, Endpoint detection rollout]
    problems: [Developers run with local admin and install whatever a tutorial recommends, A malicious extension or IDE plugin would have access to your source code, Laptops get lost and nobody can confirm the disk was encrypted]
    media: /media/services/devices.svg
  - title: Detection & Monitoring Engineering
    slug: detection-monitoring-engineering
    answer: Detection engineering builds logging and alerting for security rather than uptime. It covers log collection and retention, detection rules mapped to MITRE ATT&CK, cloud and Kubernetes runtime detection, alert ownership and triage workflow, and honest reporting of the coverage gaps that remain.
    flowStage: Signals
    icon: Activity
    featured: true
    summary: Logging, metrics and alerting built for security, not just uptime — mapped to MITRE ATT&CK, with the noisy rules removed and an owner for every alert.
    offerings: [Log collection & retention design, Security detection rules mapped to MITRE ATT&CK, Cloud and Kubernetes runtime detection, Alert triage workflow & ownership, On-call dashboards & escalation paths, Coverage gap reporting]
    problems: [You collect logs but nothing would alert on an attacker using valid credentials, Alerts are noisy enough that the team has stopped reading them, After an incident you could not reconstruct what happened from the logs]
    media: /media/services/observability.svg
  - title: Incident Response & Malware Investigation
    slug: incident-response-malware-investigation
    answer: Incident response establishes how an attacker got in, what they reached and whether they are still there. It covers containment that preserves evidence, malware and artefact analysis, persistence and lateral movement discovery, timeline reconstruction and a post-incident hardening plan.
    flowStage: Response
    icon: Microscope
    featured: true
    summary: When something has already happened — analyse the malware, find the persistence, establish how far the access went, and give leadership a defensible timeline.
    offerings: [Incident triage & containment guidance, Malware & suspicious file analysis, Indicator of compromise investigation, Persistence & lateral movement discovery, Timeline & scope of access reconstruction, Post-incident hardening plan]
    problems: [An endpoint tool flagged something and you need to know how far it went, You suspect a server has been compromised and cannot tell what the attacker reached, Leadership or a regulator needs evidence and a clear timeline]
    media: /media/services/scan-verify.svg
  - title: Artifact & Registry Security
    slug: artifact-registry-security
    answer: Artifact and registry security protects what moves between your pipeline and production. It covers registry access and permissions, package and image signing, build provenance and attestation, malware screening of incoming dependencies, and publishing and retention policy.
    flowStage: Runtime
    icon: Boxes
    summary: The registries between your pipeline and production — access, signing, provenance and malware screening for the packages and images you publish and consume.
    offerings: [Private registry access & permission review, Package & image signing, Build provenance & attestation, Malware screening for incoming dependencies, Publishing & promotion policy, Retention & immutability rules]
    problems: [Anyone with a CI token can publish a package your whole estate installs, Nothing proves an image in production came from your pipeline, Internal and public package names can be confused and nobody blocks the swap]
  - title: Security Advisory & Compliance Readiness
    slug: security-advisory-compliance
    answer: Security advisory work turns a framework, an audit or a customer questionnaire into a plan your team can execute. It covers security roadmaps and risk assessment, SOC 2 and ISO 27001 technical readiness, PCI DSS and GDPR guidance, questionnaire support and awareness training.
    icon: Compass
    featured: true
    summary: Roadmaps, risk assessments and audit preparation — turning a framework or a customer questionnaire into a plan your team can actually execute.
    offerings: [Security roadmap & risk assessment, SOC 2 & ISO 27001 technical readiness, PCI DSS & GDPR technical guidance, Customer security questionnaire support, Policy & process review, Security awareness training]
    problems: [You need a security plan but do not have a security team, An audit is coming and nobody has mapped the technical controls, Enterprise deals keep stalling on security questionnaires you cannot answer]
---

Prevention fails eventually, so we build for both halves: controls that stop the common attacks, detection that catches what gets through, and a written plan for the day it matters. We tell you plainly what we monitor and what we do not.
