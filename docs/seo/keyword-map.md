# Keyword map

One primary query per URL. Before writing or renaming a page, check this table so two pages never chase the same
query (cannibalisation). Review quarterly against Search Console (Performance → Queries). Volumes are not listed
because we have no verified data yet: fill the `GSC` column from Search Console after launch.

| URL | Primary query | Secondary queries | Intent | GSC (impr. / clicks / pos.) |
|---|---|---|---|---|
| `/` | penetration testing company | secure software development, security academy | Commercial | |
| `/services/offensive-security` | penetration testing services | offensive security services, VAPT | Commercial | |
| `/services/offensive-security/web-application-penetration-testing` | web application penetration testing | web app pentest, OWASP testing | Commercial | |
| `/services/offensive-security/api-penetration-testing` | API penetration testing | REST API security testing, GraphQL pentest | Commercial | |
| `/services/offensive-security/network-penetration-testing` | network penetration testing | internal network pentest, Active Directory pentest | Commercial | |
| `/services/offensive-security/mobile-application-penetration-testing` | mobile app penetration testing | Android pentest, iOS pentest | Commercial | |
| `/services/offensive-security/vulnerability-assessment` | vulnerability assessment services | VAPT, vulnerability scanning | Commercial | |
| `/services/offensive-security/attack-surface-monitoring` | attack surface monitoring | external attack surface management | Commercial | |
| `/services/offensive-security/security-regression-testing` | security regression testing | security testing in CI, release security testing | Commercial | |
| `/services/application-security` | application security services | AppSec services, secure SDLC | Commercial | |
| `/services/application-security/secure-code-review` | secure code review | SAST code review, security code audit | Commercial | |
| `/services/application-security/dependency-supply-chain-audit` | software supply chain security | dependency audit, SCA services | Commercial | |
| `/services/application-security/secrets-exposure-audit` | secrets detection | leaked API key audit, git secret scanning | Commercial | |
| `/services/application-security/sbom-license-review` | SBOM generation services | open source licence risk, CycloneDX SBOM | Commercial | |
| `/services/application-security/secure-ci-cd-pipelines` | secure CI/CD pipeline | pipeline security, CI security gates | Commercial | |
| `/services/application-security/devsecops-implementation` | DevSecOps services | DevSecOps implementation, security champions | Commercial | |
| `/services/application-security/security-architecture-threat-modelling` | threat modelling services | security architecture review, STRIDE workshop | Commercial | |
| `/services/application-security/secure-software-development` | secure software development | security-first development, pentested before launch | Commercial | |
| `/services/application-security/vulnerability-patching-legacy-upgrades` | legacy software upgrade security | end-of-life framework upgrade, dependency patching | Commercial | |
| `/services/application-security/ai-llm-application-security` | LLM application security | prompt injection testing, AI security testing | Commercial | |
| `/services/cloud-security` | cloud security services | cloud infrastructure security, CSPM services | Commercial | |
| `/services/cloud-security/cloud-security-assessment` | cloud security assessment | AWS security review, cloud configuration review | Commercial | |
| `/services/cloud-security/cloud-attack-path-mapping` | cloud attack path analysis | cloud exposure analysis, IAM privilege escalation | Commercial | |
| `/services/cloud-security/iac-security-review` | infrastructure as code security | Terraform security review, Checkov policy as code | Commercial | |
| `/services/cloud-security/kubernetes-security-review` | Kubernetes security review | cluster hardening, RBAC review, EKS security | Commercial | |
| `/services/cloud-security/container-image-security` | container image security | Docker image hardening, image scanning | Commercial | |
| `/services/cloud-security/server-vm-hardening` | server hardening services | Linux hardening, CIS benchmark hardening | Commercial | |
| `/services/cloud-security/data-exposure-access-review` | data exposure review | sensitive data discovery, database access review | Commercial | |
| `/services/cloud-security/secure-cloud-architecture` | secure cloud architecture | cloud migration security, AWS landing zone | Commercial | |
| `/services/defence-response` | defensive security services | managed security services, blue team services | Commercial | |
| `/services/defence-response/runtime-application-protection` | WAF implementation services | runtime application protection, virtual patching | Commercial | |
| `/services/defence-response/bot-abuse-protection` | bot protection services | credential stuffing protection, scraping prevention | Commercial | |
| `/services/defence-response/endpoint-device-hardening` | endpoint hardening | workstation hardening, developer device security | Commercial | |
| `/services/defence-response/detection-monitoring-engineering` | detection engineering services | security monitoring, MITRE ATT&CK coverage | Commercial | |
| `/services/defence-response/incident-response-malware-investigation` | incident response services | malware analysis, compromise investigation | Commercial | |
| `/services/defence-response/artifact-registry-security` | artifact registry security | package signing, build provenance | Commercial | |
| `/services/defence-response/security-advisory-compliance` | security consulting | SOC 2 readiness, ISO 27001 technical readiness | Commercial | |
| `/solutions` | cybersecurity solutions | security services by industry | Commercial | |
| `/solutions/fintech` | fintech security testing | fintech penetration testing, payment security testing | Commercial | |
| `/solutions/healthtech` | healthcare security services | health tech security, patient data protection | Commercial | |
| `/solutions/saas` | SaaS security | multi-tenant security testing, SaaS application security | Commercial | |
| `/solutions/ecommerce` | e-commerce security | online store penetration testing, checkout security | Commercial | |
| `/solutions/logistics` | ride-hailing app security | delivery platform security, logistics penetration testing | Commercial | |
| `/solutions/launch-readiness` | pre-launch security testing | security testing before launch, launch readiness pentest | Commercial | |
| `/solutions/security-questionnaires` | security questionnaire support | vendor security review, enterprise due diligence | Commercial | |
| `/solutions/compliance-readiness` | SOC 2 readiness | ISO 27001 technical readiness, PCI DSS readiness | Commercial | |
| `/solutions/breach-response` | incident response services | breach investigation, post-breach forensics | Commercial | |
| `/solutions/ai-products` | AI security testing | LLM security, prompt injection testing | Commercial | |
| `/careers` | cybersecurity jobs Dhaka | penetration tester jobs, security engineer careers | Commercial | |
| `/pricing` | penetration testing cost | pentest pricing | Commercial | |
| `/academy` | free cyber security course | learn web security | Informational | |
| `/academy/owasp/<topic>` | what is `<OWASP topic>` | `<topic>` for business owners | Informational | |
| `/blog/shwapno-data-breach-2026` | Shwapno data breach | shwapno hack 4 million | News | |
| `/blog/bangladesh-nid-data-breach-2026` | Bangladesh NID data leak | NID leak timeline | News | |
| `/blog/pathao-data-breach-2026` | Pathao data breach | Pathao 19 million | News | |
| `/blog/github-rce-cve-2026-3854-git-push-exploit` | CVE-2026-3854 | GitHub RCE git push | News | |
| `/blog/php2shell-critical-php-rce-cve-2026-109618-109619` | PHP2Shell | CVE-2026-109618 | News | |
| `/blog/sap-security-architecture-business-guide` | SAP security | SAP GRC, SAP segregation of duties, S/4HANA security, SAP risk and compliance | Informational | |
| `/blog/vercel-oauth-breach` | Vercel OAuth breach | Vercel April 2026 incident | News | |

## Rules
- Title: `<Topic> | Kodesec`, 60 characters at most (the template adds ` | Kodesec`, so the topic is about 50). A longer headline gets a short `seoTitle` in the front matter.
- Description: 120–160 characters, includes the primary query once, says what the reader gets. Long ledes get a `seoDescription`.
- One H1 that contains the primary query. H2s answer one sub-question each, with a 40–60 word direct answer under the heading (this is what AI search quotes).
- Every commercial page links to `/book`; every informational page links to one relevant service and one related lesson or post.
- Posts are signed by a named author, not by `kodesec-research`.

## Answer engines (AEO)
- Every service and solution page carries an `answer`: a 40–60 word, self-contained reply to the one question
  that page exists for. It renders as an H2 question with the answer beside it, and is emitted as `FAQPage`
  JSON-LD, so an assistant can quote it without the surrounding page.
- Answers state the thing plainly in the first sentence. No "we offer", no build-up — the reply has to make sense
  pasted on its own.
- Every page type emits structured data: `Service` + `FAQPage` + `BreadcrumbList` on service and solution pages,
  `ItemList` on the two index pages, `Article` on posts.
- `app/llms.txt` lists every service, solution (with its question and answer), lesson and post, so assistants can
  map the site in one request. `npm run validate-content` fails the build when an answer drifts outside 35–75 words.
