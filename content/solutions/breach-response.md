---
title: After a Breach
slug: breach-response
kind: situation
order: 9
icon: Microscope
accent: rose
eyebrow: When something has already happened
heading: Incident response and breach investigation
tagline: Find out how far it went, and close the door behind them.
summary: Incident investigation, malware analysis and containment support — a defensible timeline, the scope of access, and the hardening that stops a repeat.
question: What should you do after a security breach?
answer: Contain first without destroying evidence, preserve logs and disk images, then establish how the attacker got in, what they reached and when. Rotate credentials, close the entry path, and document a timeline. Rebuilding before investigating is the most common and most expensive mistake.
seo:
  title: Incident Response & Breach Investigation
  description: Breach investigation, malware analysis, containment support and post-incident hardening — a defensible timeline and the scope of what was accessed.
media: /media/solutions/breach-response.svg
pressures:
  - title: The first hour decides the evidence
    description: Rebuilding a compromised server destroys the record of what happened. Containment has to preserve the evidence that answers the questions leadership will ask next week.
  - title: Someone will ask what was taken
    description: Customers, regulators and insurers all want scope, and "we are not sure" is the most expensive answer. Scope comes from logs, and logs come from preparation.
  - title: The same door is still open
    description: An investigation that ends at containment invites a second incident. The entry path has to be found and closed, not just the symptom removed.
risks:
  - Evidence destroyed by rebuilding or patching before anything was captured
  - Credentials rotated in some systems but not the integrations that also hold them
  - Persistence left in place, so access returns after the clean-up looks finished
  - Logs that stop short of the period the attacker was actually active
  - Lateral movement into systems nobody considered in scope at the start
  - Disclosure drafted before the scope of access is actually understood
checks:
  - Immediate triage and containment guidance that preserves evidence
  - Malware and suspicious file analysis, with indicators you can search for elsewhere
  - Persistence and lateral movement discovery across affected systems
  - Timeline and scope reconstruction from available logs and artefacts
  - Credential rotation plan covering integrations and service accounts
  - Post-incident hardening and detection, so the same path raises an alarm next time
services:
  - /services/defence-response/incident-response-malware-investigation
  - /services/defence-response/detection-monitoring-engineering
  - /services/defence-response/endpoint-device-hardening
  - /services/offensive-security/vulnerability-assessment
  - /services/cloud-security/cloud-security-assessment
  - /services/defence-response/runtime-application-protection
faq:
  - question: We think we are compromised right now. What do we do first?
    answer: Contact us and say so directly, then do not rebuild anything. Isolate affected systems from the network if you can do so safely, preserve logs and snapshots, and avoid rotating credentials until we have agreed the order — rotation can tip off an attacker still inside.
  - question: Do you provide a report for regulators or insurers?
    answer: Yes. The investigation report sets out the timeline, root cause, scope of access and the evidence behind each conclusion, written to be read by non-technical stakeholders as well as engineers.
  - question: Can you tell us exactly what data was taken?
    answer: Only as far as the evidence supports, and we will be explicit about the limits. Where logging is incomplete we say what can and cannot be concluded, rather than offering reassurance the data does not justify.
---

After an incident, the valuable thing is certainty: how they got in, what they reached, and whether they are still there. We work from evidence, and we tell you plainly where the evidence runs out.
