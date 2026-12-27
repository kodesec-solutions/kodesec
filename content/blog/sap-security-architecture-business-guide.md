---
title: 'SAP Security Explained: Architecture, GRC and How to Protect Your Business Backbone'
slug: sap-security-architecture-business-guide
description: SAP runs the money, the supply chain and the people data of the world's largest companies. This guide explains what SAP is, how it is built and implemented, and how to secure it end to end, including GRC, risk and compliance.
seoTitle: 'SAP Security Guide: Architecture, GRC & Compliance'
seoDescription: 'How SAP is built and how to secure it: architecture, S/4HANA, roles and SoD, GRC, risk, compliance, patching and cloud. A plain-English guide for leaders.'
date: '2026-12-21'
updated: '2026-12-21'
authors:
- kodesec-research
category: Enterprise Security
tags:
- sap security
- grc
- erp security
- s/4hana
- compliance
- risk management
cover: /blog/sap-security-architecture-business-guide/cover.png
coverAlt: 'SAP Security Explained: Architecture, GRC and How to Protect Your Business Backbone'
featured: false
relatedServices:
- offensive-security
- cloud-security
draft: false
---

![SAP Security Explained: Architecture, GRC and How to Protect Your Business Backbone](/blog/sap-security-architecture-business-guide/cover.png)

If you run a mid-sized or large business, there is a good chance that one system quietly decides whether your invoices get paid, your factory gets raw materials, your staff get salaries and your auditors stay calm. For a huge share of the world's biggest companies, that system is `SAP`.

That is exactly what makes it dangerous when it is left unprotected. An SAP system is not a website that goes down for an afternoon. It is the `system of record` for the business. Whoever controls it can read the financials, change a supplier's bank account, halt production or quietly copy every employee file.

This guide is written for owners, executives and decision-makers, not only for SAP specialists. We start with what SAP is and what it sells, move through how the platform is built and how a company implements it, and then go deep into `how SAP is secured`: the security architecture, identity and roles, GRC (Governance, Risk and Compliance), risk management, compliance mapping, monitoring and incident response. Every major idea comes with a diagram, so you can see the structure, not only read about it.

## Table of Contents

| # | Section |
|---|---|
| 1 | [What Is SAP, and Who Is Behind It?](#1-what-is-sap-and-who-is-behind-it) |
| 2 | [The SAP Product Landscape](#2-the-sap-product-landscape) |
| 3 | [SAP HANA and S/4HANA: The Modern Core](#3-sap-hana-and-s4hana-the-modern-core) |
| 4 | [How SAP Architecture Works](#4-how-sap-architecture-works) |
| 5 | [How a Company Implements SAP](#5-how-a-company-implements-sap) |
| 6 | [Why SAP Security Is a Boardroom Issue](#6-why-sap-security-is-a-boardroom-issue) |
| 7 | [SAP Security Context: Zones, Trust Boundaries and Layers](#7-sap-security-context-zones-trust-boundaries-and-layers) |
| 8 | [Identity, Roles, Authorizations and Segregation of Duties](#8-identity-roles-authorizations-and-segregation-of-duties) |
| 9 | [GRC: Governance, Risk and Compliance Architecture](#9-grc-governance-risk-and-compliance-architecture) |
| 10 | [SAP Risk Management: Finding, Rating and Treating Risk](#10-sap-risk-management-finding-rating-and-treating-risk) |
| 11 | [Compliance: Mapping Regulations to SAP Controls](#11-compliance-mapping-regulations-to-sap-controls) |
| 12 | [Secure Configuration, Patching and Custom Code](#12-secure-configuration-patching-and-custom-code) |
| 13 | [Monitoring, Detection and Incident Response](#13-monitoring-detection-and-incident-response) |
| 14 | [Data Protection and the Data Lifecycle](#14-data-protection-and-the-data-lifecycle) |
| 15 | [Securing SAP in the Cloud: Shared Responsibility](#15-securing-sap-in-the-cloud-shared-responsibility) |
| 16 | [A Practical Roadmap for Business Leaders](#16-a-practical-roadmap-for-business-leaders) |
| 17 | [FAQ](#frequently-asked-questions) |
| 18 | [References](#references) |

---

## 1. What Is SAP, and Who Is Behind It?

`SAP` stands for `Systems, Applications, and Products in Data Processing`. It is a German software company, founded in 1972 and headquartered in Walldorf, that builds `enterprise resource planning (ERP)` software: the programs businesses use to run finance, purchasing, manufacturing, logistics, sales and human resources from one connected place.

The scale is hard to overstate. Security researchers who track the platform report that SAP customers include `92% of the Forbes Global 2000`, that roughly `77% of the world's transaction revenue touches an SAP system`, and that more than 400,000 companies rely on it. Many government and defense organizations run on it too.

In plain terms: SAP is less like an app and more like the `operating system of a company`. Departments stop keeping separate spreadsheets and databases and instead work from a "single source of truth", so a sales order automatically flows into inventory, then shipping, then invoicing, then the general ledger.

### The business context diagram

Before any technical detail, here is the big picture: who and what interacts with a company's SAP core. Every arrow is a relationship you must protect.

```mermaid
flowchart LR
    EMP["Employees<br/>finance, HR, operations"]
    ADM["SAP administrators<br/>and Basis team"]
    CON["External consultants<br/>and developers"]
    CUS["Customers"]
    SUP["Suppliers and<br/>logistics partners"]
    BNK["Banks and<br/>payment providers"]
    REG["Auditors and<br/>regulators"]

    SAP(("SAP core<br/>system of record"))

    CLD["Cloud apps<br/>HR, procurement, CRM"]
    ECM["E-commerce and<br/>third-party systems"]
    DWH["Analytics and<br/>reporting"]

    EMP -->|"daily transactions"| SAP
    ADM -->|"configure and operate"| SAP
    CON -->|"build and fix"| SAP
    CUS -->|"orders and invoices"| SAP
    SUP -->|"purchase orders and deliveries"| SAP
    SAP -->|"payments"| BNK
    SAP -->|"evidence and reports"| REG
    SAP <-->|"interfaces"| CLD
    SAP <-->|"interfaces"| ECM
    SAP -->|"data extracts"| DWH
```

## 2. The SAP Product Landscape

![The SAP ecosystem: S/4HANA core with finance, supply chain, HR, sales and procurement around it](/blog/sap-security-architecture-business-guide/sap-ecosystem-overview.png)

People often say "SAP" as if it were one product. It is a family. The ones you will hear about most:

* `SAP ERP / SAP S/4HANA`: the core for finance, procurement, manufacturing, supply chain, sales and asset management.
* `SAP CRM and customer experience solutions`: tools for lead generation, sales management, service and tracking customer satisfaction. The classic SAP CRM product has been succeeded by newer cloud offerings.
* `SAP SuccessFactors`: human capital management, covering recruiting, onboarding and workforce planning.
* `SAP Ariba and SAP Fieldglass`: sourcing, contracts, procurement and external workforce or vendor management.
* `SAP Business Technology Platform (BTP)`: the cloud platform for building applications, integrating systems and automating processes.
* `SAP HANA`: the in-memory database behind the modern generation of SAP applications.
* `SAP's security and compliance portfolio`: SAP Enterprise Threat Detection, SAP GRC, SAP Cloud Identity Services, SAP Information Lifecycle Management and others, covered in the security sections below.

```mermaid
flowchart TB
    subgraph CORE["Digital core"]
        S4["SAP S/4HANA<br/>ERP suite"]
        HANA[("SAP HANA<br/>in-memory database")]
        S4 --- HANA
    end

    subgraph LOB["Line of business and cloud applications"]
        SF["SuccessFactors<br/>HR"]
        AR["Ariba and Fieldglass<br/>procurement and vendors"]
        CX["Customer experience<br/>and CRM"]
    end

    subgraph PLAT["Platform and integration"]
        BTP["SAP BTP<br/>build, integrate, automate"]
        FIO["SAP Fiori<br/>user interface"]
    end

    subgraph SEC["Security, risk and compliance"]
        GRC["SAP GRC<br/>Access Control, Process Control"]
        IAM["Cloud Identity Services<br/>and Identity Management"]
        ETD["Enterprise Threat Detection"]
        ILM["Information Lifecycle Management"]
    end

    LOB <--> CORE
    PLAT <--> CORE
    SEC -. "protects and governs" .-> CORE
    SEC -. "protects and governs" .-> LOB
    SEC -. "protects and governs" .-> PLAT
```

For a business owner, the important point is that these products are `connected`. A weakness in one place, such as an over-privileged HR administrator or an exposed integration between two systems, can become a path into the finance core.

## 3. SAP HANA and S/4HANA: The Modern Core

Two names cause the most confusion, so let's separate them.

`SAP HANA` is a `database`. SAP launched it in 2010 as an in-memory, column-oriented database. Instead of reading data from slow disks for every question, it keeps data in memory, which makes near real-time analytics possible.

`SAP S/4HANA` is an `application suite` built to run on that database. The name is short for "SAP Business Suite 4 SAP HANA". It was announced in 2014 as a finance tool (SAP Simple Finance), grew into SAP's new core ERP, and the S/4HANA suite arrived in 2015. It is the successor to the long-running `SAP ECC` platform and the first major shift in SAP's core offering since `R/3` in 1992. It also introduced the `SAP Fiori` interface, which replaces older screens with simple tiled apps.

```mermaid
timeline
    title Key milestones in SAP's core platform
    1972 : SAP founded in Germany
    1992 : R/3 introduced
    2010 : SAP HANA in-memory database launched
    2014 : S/4HANA announced as SAP Simple Finance
    2015 : S/4HANA suite released with Fiori interface
    Today : Cloud, hybrid and AI-assisted ERP
```

What S/4HANA gives a business:

* `Real-time reporting` instead of waiting for overnight batch jobs.
* `A simplified data model`, which reduces duplicated data and speeds up processing.
* `Flexible deployment`: on-premises, in the cloud (public or private edition) or a hybrid of both.
* `Built-in automation and machine learning` for tasks such as invoice matching and forecasting.

The trade-offs are real. Migration is complex, implementation is expensive, heavy customization may not carry over cleanly, and you need people with specialized skills. This matters for security because `migration projects are exactly when access, configuration and integrations get rebuilt`, and mistakes made in the rush to go live tend to stay for years.

## 4. How SAP Architecture Works

![SAP three-tier architecture: presentation, application and database layers](/blog/sap-security-architecture-business-guide/sap-three-tier-architecture.png)

You do not need to be an engineer to understand the shape of an SAP system. It follows a classic `three-tier` design:

1. `Presentation layer`: what the user sees, either the SAP GUI on a desktop or the Fiori launchpad in a browser.
2. `Application layer`: the servers that run business logic. In most SAP systems this is the `ABAP application server` (ABAP is SAP's own programming language). It includes supporting components such as the message server, the gateway that handles RFC (Remote Function Call) traffic between systems, and the Internet Communication Manager (ICM) that handles web requests. A `Web Dispatcher` often sits in front as the gateway for web traffic.
3. `Database layer`: where the data lives, increasingly SAP HANA, though Oracle and Microsoft SQL Server are also supported.

```mermaid
flowchart TB
    subgraph T1["Tier 1: Presentation"]
        GUI["SAP GUI<br/>desktop client"]
        FIORI["Fiori launchpad<br/>browser"]
    end

    subgraph T2["Tier 2: Application"]
        WD["Web Dispatcher<br/>web traffic gateway"]
        ICM["Internet Communication Manager"]
        APP["ABAP application server<br/>business logic and custom code"]
        MSG["Message server<br/>load balancing"]
        GW["Gateway<br/>RFC communication"]
    end

    subgraph T3["Tier 3: Database"]
        DB[("SAP HANA<br/>or other supported database")]
    end

    EXT["Other systems<br/>banks, partners, cloud apps"]

    GUI --> APP
    FIORI --> WD
    WD --> ICM
    ICM --> APP
    APP --- MSG
    APP --- GW
    APP --> DB
    EXT <-->|"RFC and APIs"| GW
```

### The system landscape

![SAP system landscape: changes move from DEV to QA to PRD](/blog/sap-security-architecture-business-guide/sap-system-landscape-dev-qa-prod.png)

SAP is rarely one box. A mature company runs a `landscape` of separate systems: `Development (DEV)` where changes are built, `Quality / Test (QA)` where they are tested, and `Production (PRD)` where the business actually runs. Changes move between them through `transport requests`. The security principle is simple: `nobody should change the production system directly`. Every change is built, tested and moved through a controlled path that leaves a trail.

```mermaid
flowchart LR
    DEV["DEV<br/>build and configure"]
    QA["QA<br/>test and approve"]
    PRD["PRD<br/>live business"]

    DEV -->|"transport request"| QA
    QA -->|"approved transport"| PRD

    CS{{"Code security scan"}}
    AP{{"Change approval"}}

    DEV -.-> CS
    CS -.-> QA
    QA -.-> AP
    AP -.-> PRD

    NOTE["Direct changes in PRD<br/>blocked by design"]
    PRD --- NOTE
```

Around this core sit dozens of `interfaces` to banks, e-commerce platforms, logistics partners, cloud applications and other SAP systems. Every interface is a door, and in real SAP incidents the forgotten doors are usually the ones that matter.

## 5. How a Company Implements SAP

![The six SAP implementation phases with a security activity in each](/blog/sap-security-architecture-business-guide/sap-activate-implementation-roadmap.png)

Implementing SAP is a business transformation project, not an IT installation. A sensible path, loosely following SAP's own delivery approach, has six phases. The security activities in the second row are the ones that are most often skipped.

```mermaid
flowchart LR
    P1["1. Discover<br/>business case"] --> P2["2. Prepare<br/>team, governance, landscape"]
    P2 --> P3["3. Explore<br/>process workshops"]
    P3 --> P4["4. Realize<br/>configure, build, test"]
    P4 --> P5["5. Deploy<br/>cutover and training"]
    P5 --> P6["6. Run<br/>operate and improve"]

    S1["Data classification<br/>and risk appetite"] -.-> P1
    S2["Security governance<br/>and ownership"] -.-> P2
    S3["Role concept and<br/>SoD rules designed"] -.-> P3
    S4["Code scanning and<br/>access testing"] -.-> P4
    S5["Logging and monitoring<br/>live on day one"] -.-> P5
    S6["Patching, access reviews<br/>and audits"] -.-> P6
```

### The big decisions

* `Deployment model`: on-premises (you run everything), cloud (SAP-managed SaaS in private or public editions) or hybrid.
* `Greenfield vs. brownfield`: a greenfield project starts fresh and redesigns processes, which can cost more because it re-engineers everything. A brownfield project converts an existing SAP system to S/4HANA while keeping most existing workflows.
* `Customization level`: every custom report and extension is code you must secure and maintain forever.

```mermaid
flowchart TD
    Q1{"Do you already<br/>run SAP?"}
    Q2{"Willing to redesign<br/>processes and data?"}
    G["Greenfield<br/>fresh start, redesign"]
    B["Brownfield<br/>system conversion"]
    D1{"Who runs the<br/>infrastructure?"}
    ONP["On-premises<br/>your IT team"]
    CLD["Cloud SaaS<br/>SAP-managed"]
    HYB["Hybrid<br/>core on-prem, select cloud"]

    Q1 -->|"No"| G
    Q1 -->|"Yes"| Q2
    Q2 -->|"Yes"| G
    Q2 -->|"No"| B
    G --> D1
    B --> D1
    D1 -->|"You"| ONP
    D1 -->|"SAP and provider"| CLD
    D1 -->|"Both"| HYB
```

### Where security belongs in the project

The most expensive mistake is treating security as a final-week checklist. In a healthy project, `design` includes the role concept and segregation of duties rules, `build` includes custom code scanning, `test` includes testing access the way a dishonest insider would, and `go-live` includes audit logging, monitoring and incident contacts from day one rather than "phase two".

## 6. Why SAP Security Is a Boardroom Issue

Because SAP holds the crown jewels, attackers target it deliberately. Typical goals:

* `Financial fraud`: creating fake vendors, changing bank accounts, rerouting payments.
* `Data theft`: employee personal data, customer records, intellectual property.
* `Operational disruption`: ransomware or shutdowns that stop manufacturing and supply chains.
* `Espionage`: sophisticated actors who stay quietly inside a landscape for months, learning where the valuable data lives.

Two uncomfortable facts frame the problem. First, security researchers have shown that new SAP vulnerabilities can be weaponized `within about 72 hours` of a patch being released. Second, those same sources note that many enterprises need `60 to 90 days` on average to identify, test, apply and validate the same patch. That gap between attacker speed and defender speed is where breaches happen.

```mermaid
flowchart LR
    A["SAP releases<br/>a security patch"] --> B["Attackers study<br/>the fix"]
    A --> C["Defenders triage,<br/>test and schedule"]
    B -->|"about 72 hours"| D["Working exploit<br/>circulates"]
    C -->|"often 60 to 90 days"| E["Patch applied<br/>and validated"]
    D --> F["Defender's gap:<br/>systems exposed"]
    E --> G["Gap closed"]
    F -.-> G
```

### A typical attack path, at a high level

Most real SAP incidents do not look like movie hacking. They look like a chain of ordinary weaknesses: an exposed service, a missed patch, excess privilege, and no one watching the logs.

```mermaid
sequenceDiagram
    autonumber
    participant ATK as Attacker
    participant EXP as Exposed SAP service
    participant SAP as SAP application
    participant DB as Business data
    participant SOC as Security team

    ATK->>EXP: Finds internet-facing component
    ATK->>EXP: Uses known flaw or default credential
    EXP->>SAP: Gains initial foothold
    ATK->>SAP: Escalates using excess privileges
    SAP->>DB: Reads or changes sensitive records
    Note over ATK,DB: Fraud, data theft or disruption
    SAP--xSOC: No SAP logs reach the SOC, no alert
```

The point of the diagram is the last line: in many companies the SAP system sits outside the view of the security team, so the attacker is not stopped at any step.

There is also a historical shift. SAP security used to mean a narrow question: "does each employee have the right access?" Attackers who steal credentials or exploit an exposed service now look like legitimate users, so access control, cybersecurity operations and compliance have effectively merged into one discipline.

## 7. SAP Security Context: Zones, Trust Boundaries and Layers

![The layers of SAP security: defense in depth](/blog/sap-security-architecture-business-guide/sap-security-layers.png)

A resilient SAP defense is `layered`. No single control protects everything, so each layer assumes the one outside it might fail. First, the security context diagram: where the trust boundaries sit and which controls guard them.

```mermaid
flowchart TB
    subgraph NET["Untrusted: internet and partner networks"]
        USR["Remote users and partners"]
        ATT["Attackers"]
    end

    subgraph DMZ["Boundary zone: DMZ"]
        FW1["Firewall and WAF"]
        WDZ["Web Dispatcher<br/>reverse proxy"]
        SRT["SAProuter<br/>support connections"]
    end

    subgraph APPZ["Protected zone: SAP application network"]
        APPS["SAP application servers<br/>DEV QA PRD separated"]
        GWS["RFC gateway<br/>ACL controlled"]
    end

    subgraph DBZ["Restricted zone: data network"]
        DBS[("Database<br/>encrypted at rest")]
        BKP["Backups<br/>tested restore"]
    end

    subgraph CTRL["Security control plane"]
        IDP["Identity provider<br/>SSO and MFA"]
        GRCS["GRC<br/>access governance"]
        SIEM["SIEM and SOC<br/>SAP logs and detection"]
    end

    USR --> FW1
    ATT -. "blocked or detected" .-> FW1
    FW1 --> WDZ
    FW1 --> SRT
    WDZ -->|"encrypted"| APPS
    SRT --> APPS
    APPS --> GWS
    APPS -->|"encrypted"| DBS
    DBS --> BKP

    IDP -->|"authenticates"| APPS
    GRCS -->|"governs roles"| APPS
    APPS -->|"logs"| SIEM
    DBS -->|"logs"| SIEM
    FW1 -->|"logs"| SIEM
```

Now the layers themselves, working from the outside in.

```mermaid
flowchart TB
    L1["Layer 1: Network<br/>firewalls, segmentation, RFC and SAProuter control"]
    L2["Layer 2: Operating system and database<br/>hardening, patching, admin access"]
    L3["Layer 3: Physical<br/>data center access and environment"]
    L4["Layer 4: Application<br/>configuration, patches, custom code, authorizations"]
    L5["Layer 5: Identity and access<br/>SSO, MFA, role governance, SoD"]
    L6["Layer 6: Monitoring and response<br/>logging, detection, SOC, incident response"]
    DATA[("Business data<br/>the crown jewels")]

    L1 --> L2 --> L3 --> L4 --> L5 --> L6
    L4 --> DATA
    L5 --> DATA
```

* `Network security`: firewalls, segmentation that isolates the SAP landscape, and tight control over protocols such as `RFC`. The `SAProuter` and Web Dispatcher must be configured deliberately, because anything exposed to the internet is found and probed quickly.
* `Operating system and database security`: Linux or Windows, HANA or Oracle, all need regular patching, hardened configuration and strict administrator access. A perfectly configured SAP application can still be bypassed if someone can read the database directly.
* `Physical security`: controlled entry and environmental protection for data centers. For cloud customers this is SAP's and the hyperscaler's job.
* `Application security`: the layer many organizations underinvest in, and where business processes and data live. Protecting the perimeter is important, but if the application at the center is vulnerable, the whole strategy is at risk.
* `Identity and access`: SAP supports `single sign-on (SSO)`, `multi-factor authentication (MFA)` and `SAML` federation, and SAP Cloud Identity Services provide a modern cloud identity layer across SAP and non-SAP applications.
* `Monitoring and response`: logging, detection and a team that actually watches (section 13).

SAP's own published framework for its cloud services follows the same ideas: product security, identity and access management, infrastructure and platform security, tenant isolation and data security, monitoring and incident response, resilience and recovery, physical security, and security culture and awareness.

## 8. Identity, Roles, Authorizations and Segregation of Duties

![SAP roles, authorizations and a segregation of duties conflict](/blog/sap-security-architecture-business-guide/sap-roles-authorization-model.png)

If you only understand one part of SAP security, make it this one, because it is where most fraud and data exposure begins.

### How access works

Access control has three steps: `identity` (who are you?), `authentication` (prove it) and `authorization` (what may you do?). Here is what that looks like when a user opens SAP in a well-built environment.

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant IDP as Identity provider
    participant S as SAP system
    participant A as Authorization check

    U->>S: Opens SAP application
    S->>IDP: Redirect for sign-in (SAML)
    IDP->>U: Request password and MFA
    U->>IDP: Provides credentials and second factor
    IDP->>S: Signed identity assertion
    S->>A: Which roles does this user hold?
    A-->>S: Role and authorization objects
    S-->>U: Shows only permitted apps and data
    Note over S,A: Every transaction is checked again at execution time
```

### The authorization building blocks

* `Authorization objects`: rules with fields that define scope, such as which company codes, plants or transactions a user may work with.
* `Roles`: bundles of authorizations that match a job function, like "Accounts Payable Clerk".
* `Users`: people and technical accounts who are assigned roles.

```mermaid
erDiagram
    USER ||--o{ ROLE_ASSIGNMENT : "holds"
    ROLE ||--o{ ROLE_ASSIGNMENT : "assigned through"
    ROLE ||--|{ AUTHORIZATION_OBJECT : "contains"
    AUTHORIZATION_OBJECT ||--|{ FIELD_VALUE : "restricted by"
    ROLE }o--o{ ROLE : "composite of"

    USER {
        string user_id
        string department
        string status
    }
    ROLE {
        string role_name
        string business_function
    }
    AUTHORIZATION_OBJECT {
        string object_name
        string activity
    }
    FIELD_VALUE {
        string company_code
        string plant
        string transaction
    }
```

The best practice is to `govern access by role`, not individual exceptions. Roles are built by security administrators and assigned to users through a request-and-approval workflow.

### Least privilege

Each person should hold only the access their job needs. The system must be open enough for efficient work, but excess access raises risk, and the price of an excess permission is paid when an account is compromised or abused. Typical red flags: super-user style profiles on ordinary users or consultants, broad access to read any table, developer access in production, and accounts of people who changed roles or left.

### The identity lifecycle: joiners, movers and leavers

Access should follow a person through their time at the company. Most "forgotten access" problems appear at the mover and leaver steps.

```mermaid
stateDiagram-v2
    [*] --> Requested: New hire or new need
    Requested --> Approved: Manager and role owner approve
    Approved --> Active: Account created with least privilege
    Active --> Review: Periodic access certification
    Review --> Active: Access confirmed
    Review --> Adjusted: Excess access found
    Adjusted --> Active: Roles corrected
    Active --> Mover: Role or team change
    Mover --> Adjusted: Old access removed
    Active --> Leaver: Employee exits
    Leaver --> Locked: Immediate lock via central directory
    Locked --> [*]
```

If SAP is federated with your central directory, a departing employee loses SAP access when they lose everything else. Many companies are surprised by how many ex-employees keep access to critical systems because of lapses here.

### Segregation of duties (SoD)

`Segregation of duties` means no single person can both start and approve a risky action. The classic example: someone who can create vendors in accounting should not also be able to pay vendors. Combine the two and one person can invent a vendor and pay it, which is fraud without any hacking.

```mermaid
flowchart LR
    U["One user"]
    R1["Role A<br/>Create vendor master data"]
    R2["Role B<br/>Approve and release payments"]
    C{"SoD conflict<br/>detected by GRC"}
    M1["Remove one role"]
    M2["Compensating control<br/>independent review, time-limited"]
    OK["Risk accepted<br/>and documented"]

    U --> R1
    U --> R2
    R1 --> C
    R2 --> C
    C -->|"Preferred"| M1
    C -->|"If business needs both"| M2
    M2 --> OK
```

SoD problems are rarely visible by eye because they hide in the combination of several roles. They are found with analysis tools (section 9) and mitigated by adjusting roles or adding `compensating controls`, with expiry dates so controls do not silently go stale.

### Emergency access ("firefighter")

Sometimes someone genuinely needs elevated access to fix a production problem, including outside consultants. A well-run company uses `emergency access management`: temporary elevated access, a documented reason, full logging and a review afterwards. Without it, "temporary" powers become permanent.

```mermaid
sequenceDiagram
    autonumber
    participant ENG as Support engineer
    participant GRC as GRC emergency access
    participant OWN as Controller or owner
    participant SAP as SAP production
    participant LOG as Audit log

    ENG->>GRC: Request elevated access with reason and ticket
    GRC->>OWN: Approval request
    OWN-->>GRC: Approves for limited time
    GRC->>SAP: Grants temporary firefighter access
    ENG->>SAP: Performs the fix
    SAP->>LOG: Every action recorded
    GRC->>SAP: Access expires automatically
    LOG-->>OWN: Session report for review
    OWN->>GRC: Signs off or escalates
```

## 9. GRC: Governance, Risk and Compliance Architecture

![The GRC loop: policy, role design, access analysis, mitigation, monitoring, audit](/blog/sap-security-architecture-business-guide/sap-grc-access-control-flow.png)

`GRC` stands for `Governance, Risk and Compliance`. A simple way to separate the ideas:

* `GRC` looks at what users can do (and are doing), then writes policies to reduce risk and meet regulations.
* `SAP security` implements those policies day to day: provisioning users, building roles, investigating suspicious activity.

Each needs the other. Policies nobody implements are paper; security work without governance has no standard to measure against.

```mermaid
flowchart TB
    subgraph GOV["Governance: decide the rules"]
        POL["Security and access policies"]
        OWNR["Ownership and responsibilities"]
        FRM["Frameworks<br/>NIST CSF, ISO 27001"]
    end

    subgraph RISK["Risk: understand what could go wrong"]
        RID["Identify risks"]
        RAN["Analyze and rate"]
        RTR["Treat and accept"]
    end

    subgraph COMP["Compliance: prove it works"]
        CTL["Controls<br/>preventive and detective"]
        TST["Testing and monitoring"]
        EVD["Evidence and audit reports"]
    end

    subgraph SAPL["SAP implementation layer"]
        AC["Access Control<br/>SoD, firefighter, certification"]
        PC["Process Control<br/>control testing"]
        IAG["Cloud IAG<br/>continuous access analysis"]
        IDM["Identity Management<br/>lifecycle"]
        ILM["ILM<br/>retention and deletion"]
    end

    GOV --> RISK
    RISK --> COMP
    COMP --> SAPL
    SAPL -->|"findings and exceptions"| RISK
    EVD -->|"assurance"| GOV
```

### The main SAP GRC and governance tools

* `SAP GRC Access Control`: the primary on-premises tool for access governance. It identifies SoD violations, manages emergency (firefighter) access, automates access request and approval workflows, and supports role management and periodic access certification.
* `SAP Cloud Identity Access Governance`: a cloud-based tool with continuous access analysis, user assignment optimization and preconfigured audit reporting. It can connect to on-premises Access Control.
* `SAP Process Control`: monitors that business controls work and supports compliance testing and attestation.
* `SAP Identity Management`: covers the identity lifecycle from joiner to leaver, with password self-service and role provisioning support.
* `SAP Information Lifecycle Management (ILM)`: blocks and deletes data according to retention rules.
* `SAP Watch List Screening`: helps check potential business partners against government and international watch lists.

### A three-step GRC routine that works

1. `Establish baseline risks`: review your most powerful roles first, since they carry the greatest exposure. Look closely at custom transactions and run an SoD risk analysis.
2. `Define and assign controls`: document who has what access and why, assign mitigating controls with expiration dates, and verify they are still active once or twice a year.
3. `Perform a system risk assessment`: check for simple but serious problems such as weak passwords, inconsistent settings between environments, an unlocked production system and unnecessary developer keys.

## 10. SAP Risk Management: Finding, Rating and Treating Risk

A risk is not a vulnerability. A vulnerability is a weakness; a risk is the `chance that the weakness is exploited multiplied by the business damage if it is`. Good SAP risk management keeps the conversation in business terms: money, operations, customers and law.

```mermaid
flowchart LR
    I["1. Identify<br/>assets, interfaces,<br/>roles, custom code"] --> A["2. Analyze<br/>likelihood and impact"]
    A --> E["3. Evaluate<br/>against risk appetite"]
    E --> T{"4. Treat"}
    T -->|"Reduce"| R1["Add or strengthen controls"]
    T -->|"Avoid"| R2["Remove the exposure"]
    T -->|"Transfer"| R3["Insurance or contract"]
    T -->|"Accept"| R4["Documented sign-off"]
    R1 --> M["5. Monitor<br/>and report"]
    R2 --> M
    R3 --> M
    R4 --> M
    M -->|"continuous"| I
```

### A sample SAP risk register

| Risk | Example scenario | Business impact | Primary controls |
|---|---|---|---|
| `Segregation of duties conflict` | One user can create and pay a vendor | Fraud, audit failure | SoD analysis, role redesign, compensating controls |
| `Excessive privilege` | Super-user profile held by a consultant | Full data access, untraceable changes | Least privilege, firefighter access, access reviews |
| `Unpatched vulnerability` | A critical Security Note not applied | System takeover, ransomware | Patch Day process, risk-based prioritization, validation |
| `Exposed interface or service` | Internet-reachable gateway or web service | Initial foothold for attackers | Network segmentation, RFC gateway ACLs, ICM hardening |
| `Insecure custom code` | Custom ABAP with missing authorization check | Data exposure, backdoor | Code scanning, secure development, transport gates |
| `Leaver access not removed` | Ex-employee account still active | Insider misuse, data theft | Directory federation, automated lock on exit |
| `Blind spot in monitoring` | SAP logs not sent to SIEM | Long dwell time for attackers | Security Audit Log, SIEM and SOC integration |
| `Privacy non-compliance` | Personal data kept past retention | Regulatory fines | ILM retention and deletion, masking, data locking |
| `Cloud responsibility gap` | Assuming the provider manages user access | Unmanaged accounts and logs | Written shared responsibility matrix |

| | `Likely` | `Less likely` |
|---|---|---|
| `High impact` | Fix now | Plan and monitor closely |
| `Lower impact` | Automate and standardize | Accept and review periodically |

The practical rule: start with `high impact, high likelihood` items that are also cheap to fix (excess privilege, exposed services, unpatched critical notes). These usually shrink the most risk in the least time.

## 11. Compliance: Mapping Regulations to SAP Controls

SAP systems store personal, financial and operational data, so they fall under almost every major compliance regime. The key to staying sane is to avoid treating each regulation as a separate project. Instead, map them once onto a shared set of `control objectives`, implement those controls in SAP, and collect evidence automatically.

```mermaid
flowchart LR
    subgraph REGS["Regulations and frameworks"]
        SOX["SOX"]
        GDPR["GDPR and CCPA"]
        NIS2["NIS2"]
        HIPAA["HIPAA"]
        PCI["PCI DSS"]
        ISO["ISO 27001 and NIST CSF"]
    end

    subgraph OBJ["Shared control objectives"]
        O1["Access is authorized<br/>and reviewed"]
        O2["Duties are segregated"]
        O3["Changes are controlled<br/>and traceable"]
        O4["Personal data is minimized,<br/>protected and deletable"]
        O5["Events are logged<br/>and incidents handled"]
        O6["Data is encrypted<br/>and systems hardened"]
    end

    subgraph IMPL["SAP controls"]
        C1["Roles, access certification,<br/>MFA and SSO"]
        C2["GRC SoD rulesets"]
        C3["Transport control,<br/>change logging"]
        C4["ILM, masking,<br/>anonymization"]
        C5["Security Audit Log,<br/>SIEM, incident plan"]
        C6["SNC and SSL,<br/>secure configuration"]
    end

    EVID["Continuous evidence<br/>reports and audit trail"]

    SOX --> O1
    SOX --> O2
    SOX --> O3
    GDPR --> O4
    GDPR --> O5
    NIS2 --> O5
    NIS2 --> O6
    HIPAA --> O1
    HIPAA --> O6
    PCI --> O6
    PCI --> O1
    ISO --> O1
    ISO --> O3
    ISO --> O5

    O1 --> C1
    O2 --> C2
    O3 --> C3
    O4 --> C4
    O5 --> C5
    O6 --> C6

    C1 --> EVID
    C2 --> EVID
    C3 --> EVID
    C4 --> EVID
    C5 --> EVID
    C6 --> EVID
```

### What each regulation cares about in SAP

| Regulation / framework | Why it touches SAP | Typical SAP focus areas |
|---|---|---|
| `SOX` (Sarbanes-Oxley) | Reliable financial reporting and internal controls | Segregation of duties, access reviews, change management, audit evidence |
| `GDPR` | Personal data of people in the EU, including security of processing, deletion rights and breach notification | Data blocking and deletion, masking, access and read logging, breach response |
| `CCPA` | Consumer privacy rights, including deletion of customer data on request | Retention and deletion rules, data discovery |
| `HIPAA` | Protected health information where SAP is used in healthcare | Access control, encryption, audit logging |
| `NIS2` | EU cybersecurity duties for essential and important entities, including incident reporting | Risk management, monitoring, incident response, supply chain security |
| `PCI DSS` | Systems that handle payment card data | Network segmentation, encryption, restricted access |
| `ISO/IEC 27001` | Certified information security management system | Policies, risk assessment, control evidence |
| `NIST Cybersecurity Framework` | A structure for mapping and measuring controls | Identify, protect, detect, respond, recover |

The compliance goal is to turn manual audit scrambles into `continuous evidence`: controls checked automatically and mapped to the regulations you are measured against. The exact obligations vary by country and industry, so confirm them with your legal and compliance advisers.

```mermaid
flowchart LR
    A["Define control<br/>and owner"] --> B["Implement in SAP"]
    B --> C["Automated testing<br/>and monitoring"]
    C --> D{"Control<br/>effective?"}
    D -->|"Yes"| E["Evidence stored<br/>for audit"]
    D -->|"No"| F["Issue raised<br/>and remediated"]
    F --> B
    E --> G["Audit and<br/>management review"]
    G --> A
```

## 12. Secure Configuration, Patching and Custom Code

Even with perfect roles, a misconfigured or unpatched system can be taken over. Three disciplines cover most of the risk.

### Secure configuration

SAP security specialists consistently point to the same foundations:

* `Turn on the Security Audit Log`, the standard record of security-relevant events (the profile parameter `rsau/enable` set to 1).
* `Control the RFC gateway` and filter unauthorized IP addresses, so attackers cannot hop between systems.
* `Reduce the attack surface of the ICM` by deactivating services you do not use.
* `Use the strongest password hashing` your version supports, and enforce password policies.
* `Enable table change logging` so modifications to sensitive tables are recorded.
* `Encrypt data in transit` with Secure Network Communications (SNC) and SSL certificates.
* `Lock production against direct changes`, so everything goes through the transport path.
* `Keep transport tooling patched`, because transport requests from external sources are a known risk.

A formal `SAP security assessment` establishes a baseline of these settings, and continuous checking prevents `configuration drift`, where settings quietly slip out of compliance over time.

```mermaid
flowchart LR
    BASE["Security baseline<br/>approved settings"] --> SCAN["Continuous scan<br/>of every system"]
    SCAN --> DIFF{"Drift from<br/>baseline?"}
    DIFF -->|"No"| OK["Compliant,<br/>evidence recorded"]
    DIFF -->|"Yes"| TKT["Ticket raised<br/>with risk rating"]
    TKT --> FIX["Fix or approve exception"]
    FIX --> SCAN
```

### Patch management

SAP publishes security fixes as `Security Notes`, released monthly on `SAP Patch Day`, the second Tuesday of each month. The real challenge is not downloading patches; it is knowing which apply to your landscape, which are actively exploited, whether manual steps are needed and whether the fix was fully applied. Given the 72-hour weaponization window from section 6, a mature process prioritizes by risk and exploitability, tests quickly and validates after deployment.

```mermaid
flowchart LR
    PD["SAP Patch Day<br/>second Tuesday"] --> REL["Which notes apply<br/>to our landscape?"]
    REL --> PRI["Prioritize by severity<br/>and active exploitation"]
    PRI --> TST["Test in QA"]
    TST --> DEP["Deploy to production"]
    DEP --> VAL["Validate full implementation<br/>including manual steps"]
    VAL --> REP["Report to risk owner"]
    PRI -->|"critical and exploited"| EMG["Emergency path<br/>shortened timeline"]
    EMG --> DEP
```

### Custom code security

Almost every SAP system contains custom ABAP code, and that code can introduce injection flaws, missing authorization checks and backdoors. The sensible approach is to `shift left`: scan custom code and transports in development and QA, before they reach production. SAP offers the `Code Vulnerability Analyzer` for ABAP, and third-party platforms integrate with developer tools and CI/CD pipelines. This matters even more as AI-assisted coding makes it easier for insecure code to slip in.

```mermaid
flowchart LR
    DEVC["Developer writes<br/>custom code"] --> PEER["Peer review"]
    PEER --> SAST["Automated security scan<br/>in IDE and pipeline"]
    SAST --> G1{"Critical findings?"}
    G1 -->|"Yes"| BACK["Back to developer"]
    BACK --> DEVC
    G1 -->|"No"| TR["Transport to QA"]
    TR --> TEST["Security and functional testing"]
    TEST --> G2{"Approved?"}
    G2 -->|"Yes"| PROD["Transport to production"]
    G2 -->|"No"| BACK
```

## 13. Monitoring, Detection and Incident Response

![Monitoring SAP: from logs to threat detection, SIEM and the SOC](/blog/sap-security-architecture-business-guide/sap-security-monitoring-soc.png)

Periodic audits leave gaps between audit cycles, and attackers use that time. The modern approach is `continuous security`: real-time monitoring, ongoing vulnerability management and proactive threat detection.

```mermaid
flowchart LR
    subgraph SRC["SAP and infrastructure sources"]
        L1["Security Audit Log"]
        L2["Change and read access logs"]
        L3["Gateway and web logs"]
        L4["OS and database logs"]
    end

    subgraph DET["Detection"]
        ETD["SAP Enterprise Threat Detection<br/>or specialist SAP detection"]
        SIEM["Central SIEM<br/>correlates across the enterprise"]
    end

    subgraph RESP["Response"]
        SOC["Security operations center"]
        IR["SAP incident response team"]
        BIZ["Business owners<br/>and management"]
    end

    L1 --> ETD
    L2 --> ETD
    L3 --> SIEM
    L4 --> SIEM
    ETD --> SIEM
    SIEM -->|"alerts with business context"| SOC
    SOC --> IR
    IR --> BIZ
```

* `Logging`: the Security Audit Log, change logs and read access logs give you a forensic record of who did what.
* `Threat detection`: tools such as `SAP Enterprise Threat Detection` process large volumes of security events in real time and help find anomalies and damage after an intrusion. Specialist vendors add SAP-specific threat intelligence.
* `SIEM and SOC integration`: SAP has historically been a black box to security teams. Sending SAP alerts into the same SIEM and SOC that watch the rest of your company lets analysts correlate threats across the enterprise.
* `Incident response`: a written plan covering how to identify the source, contain the threat and recover affected systems, with SAP-literate people involved from the start. Alerts that explain business impact, such as "a vendor bank account was changed outside normal hours", speed up root-cause analysis.

```mermaid
stateDiagram-v2
    [*] --> Detect: Alert from SAP or SIEM
    Detect --> Triage: Confirm and rate severity
    Triage --> Contain: Isolate accounts, systems or interfaces
    Contain --> Eradicate: Remove access, fix root cause
    Eradicate --> Recover: Restore from validated backups
    Recover --> Review: Lessons learned and control updates
    Triage --> Closed: False positive
    Review --> [*]
    Closed --> [*]
    Triage --> Notify: Personal data or legal duty involved
    Notify --> Contain: Regulator and stakeholder notification
```

## 14. Data Protection and the Data Lifecycle

SAP holds personal data of employees, customers and partners. Protecting it is partly about access and partly about `not keeping data longer than necessary`. Two groups of tools help:

* `Data lifecycle management`: SAP ILM lets you define how long data is kept, block it when it is no longer actively needed, and delete it on request, with exceptions for legal proceedings.
* `Data protection techniques`: anonymization and pseudonymization, field masking (hiding parts of values such as bank account numbers) and data locking reduce who can see sensitive values. They also protect test and development systems that are often copied from production.

```mermaid
stateDiagram-v2
    [*] --> Active: Data created and in use
    Active --> Blocked: Retention period ends, no longer needed for daily work
    Blocked --> Deleted: Deletion approved and executed
    Blocked --> LegalHold: Legal proceedings or audit requirement
    LegalHold --> Blocked: Hold released
    Active --> Deleted: Valid erasure request and no legal exception
    Deleted --> [*]
```

## 15. Securing SAP in the Cloud: Shared Responsibility

![Shared responsibility across customer, SAP and the cloud provider](/blog/sap-security-architecture-business-guide/sap-shared-responsibility-model.png)

When SAP runs your system in the cloud, for example under `RISE with SAP`, security does not simply become SAP's problem. Responsibility is divided among three parties:

* `The public cloud provider`: physical hardware, data centers, the cloud control plane and the underlying compute, network and storage services.
* `SAP`: security and compliance risk for the cloud services, the applications and the infrastructure and platform configuration, with some system management shared with the customer.
* `You, the customer`: administering the solution, meaning application configuration and logs, user access, data access and application threat detection and response.

```mermaid
flowchart TB
    subgraph CUST["Customer responsibility"]
        U1["User access and roles"]
        U2["Data access and classification"]
        U3["Application configuration and logs"]
        U4["Application threat detection and response"]
    end

    subgraph SAPR["SAP responsibility"]
        S1["Application and cloud service security"]
        S2["Infrastructure and platform configuration"]
        S3["Tenant isolation, encryption and operations"]
    end

    subgraph CSP["Public cloud provider responsibility"]
        C1["Physical hardware and data centers"]
        C2["Cloud control plane"]
        C3["Compute, network and storage services"]
    end

    CUST ---|"shared system management"| SAPR
    SAPR --> CSP
```

The most dangerous assumption is "it's in the cloud, so it's handled." Your users, roles, approvals and monitoring remain yours. Teams used to on-premises SAP often find this a new and uncomfortable shift, which is why you should settle who owns what in writing before migration, not after an incident.

## 16. A Practical Roadmap for Business Leaders

You do not need to become an SAP expert. You do need to ask the right questions and expect real answers.

### Questions to ask your team

* ✅ Do we know exactly which SAP systems, interfaces and cloud services we run, and which are reachable from the internet?
* ✅ When did we last run a segregation of duties analysis, and what happened to the conflicts it found?
* ✅ Who has super-user or developer access in production, and why?
* ✅ How quickly do we apply critical SAP Security Notes after Patch Day, and how do we verify they were fully applied?
* ✅ Are SAP security logs flowing into our SIEM, and does someone actually respond to them?
* ✅ What happens to SAP access when someone leaves the company or changes jobs?
* ✅ If we are in the cloud, who exactly owns which security responsibilities?

### A starting plan

```mermaid
flowchart LR
    A["1. Assess<br/>configuration, patches,<br/>interfaces, privileged access"] --> B["2. Fix the basics<br/>remove excess privilege,<br/>close exposure, enable logs"]
    B --> C["3. Govern access<br/>roles, SoD analysis,<br/>emergency access"]
    C --> D["4. Secure the code<br/>scanning and transport gates"]
    D --> E["5. Monitor<br/>SIEM and SOC integration,<br/>incident rehearsal"]
    E --> F["6. Automate compliance<br/>control mapping and<br/>continuous evidence"]
    F -->|"review regularly"| A
```

## The Bottom Line

SAP is the backbone of the business for thousands of organizations, which means it is also one of the most valuable targets they own. Securing it is not a single product or a one-time audit. It is a `layered discipline`: sound architecture, least-privilege roles, strong governance through GRC, honest risk management, disciplined configuration and patching, secure custom code, continuous monitoring and clear responsibility in the cloud.

The encouraging part is that most of this is preventable. The companies that stay safe are rarely the ones with the most exotic tools. They are the ones that treat SAP security as a business risk that leadership owns, review it regularly and ask "who can do this, and how would we know?" before something goes wrong.

At KodeSec, we help businesses understand and reduce exactly this kind of risk, from architecture review and access assessment to cloud and DevSecOps security. If you want a clear picture of where your own SAP environment stands, get in touch with our team.

## Frequently Asked Questions

### What is SAP security in simple terms?
SAP security means protecting your SAP systems so that only the right people can use them, the data stays safe and the business keeps running without disruption.

### What is the difference between SAP HANA and SAP S/4HANA?
SAP HANA is the in-memory database. S/4HANA is the ERP application suite built to run on it. S/4HANA is the successor to SAP ECC.

### What is GRC in SAP?
GRC is Governance, Risk and Compliance: a suite of tools and practices for managing access, detecting segregation of duties conflicts, controlling emergency access, monitoring controls and supporting audits.

### What is segregation of duties (SoD)?
It is a control that stops one person from holding conflicting powers, such as both creating and paying a vendor, which reduces the risk of fraud and undetected error.

### How often does SAP release security patches?
Monthly, on SAP Patch Day, which falls on the second Tuesday of each month.

### Is SAP security the same as SAP Basis?
No. SAP Basis covers system administration and performance. SAP security focuses on protecting roles, authorizations, configuration, data and compliance, though the two teams must work closely together.

### If we move to RISE with SAP, does SAP handle all our security?
No. SAP and the cloud provider secure the infrastructure and platform, but you remain responsible for user access, data access, application configuration and logs, and application threat detection and response.

## References

1. SAP, *Security — SAP Trust Center* — [https://www.sap.com/about/trust-center/security.html](https://www.sap.com/about/trust-center/security.html)
2. SecurityBridge, *What is SAP Security? A comprehensive guide to protecting SAP systems in 2026* — [https://securitybridge.com/blog/what-is-sap-security/](https://securitybridge.com/blog/what-is-sap-security/)
3. Onapsis, *What Is SAP Security? A Definitive Guide for 2026* — [https://onapsis.com/blog/what-sap-security/](https://onapsis.com/blog/what-sap-security/)
4. SAP PRESS, *SAP Security* — [https://learning.sap-press.com/sap-security](https://learning.sap-press.com/sap-security)
5. SAP Community, *Understanding SAP Security* — [https://community.sap.com/t5/financial-management-blog-posts-by-members/understanding-sap-security/ba-p/13563816](https://community.sap.com/t5/financial-management-blog-posts-by-members/understanding-sap-security/ba-p/13563816)
6. IBM, *Security services and technologies for SAP* — [https://www.ibm.com/services/sap-security](https://www.ibm.com/services/sap-security)
7. IBM Think, *What is SAP S/4HANA?* — [https://www.ibm.com/think/topics/sap-s4hana](https://www.ibm.com/think/topics/sap-s4hana)
8. SAP Community, *What is SAP S/4 HANA and it's basic benefits?* — [https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-members/what-is-sap-s-4-hana-and-it-s-basic-benefits/ba-p/13429357](https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-members/what-is-sap-s-4-hana-and-it-s-basic-benefits/ba-p/13429357)
9. GeeksforGeeks, *SAP S/4 HANA - Introduction, History and Releases* — [https://www.geeksforgeeks.org/business-studies/sap-s-4-hana-introduction-history-and-releases/](https://www.geeksforgeeks.org/business-studies/sap-s-4-hana-introduction-history-and-releases/)

---

*Written for business owners and decision-makers who want to understand SAP and its security risk without needing a technical background.*
