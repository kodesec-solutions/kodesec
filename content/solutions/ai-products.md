---
title: Shipping AI Features
slug: ai-products
kind: situation
order: 10
icon: Sparkles
accent: amber
eyebrow: When your product calls a model
heading: AI and LLM application security
tagline: Give the model access without giving away the business.
summary: Security review and testing for AI features — prompt injection, agent and tool permissions, data leakage through context, and what your provider actually receives.
question: How do you secure an AI or LLM feature?
answer: Treat model output as untrusted input, scope every tool and agent permission to the user making the request, keep sensitive data out of context unless it is needed, test for prompt injection and jailbreaks, and document what leaves your systems for the model provider.
seo:
  title: AI & LLM Application Security Testing
  description: Prompt injection testing, agent and tool permission review, data leakage analysis and guardrail design for products with AI and LLM features.
media: /media/solutions/ai-products.svg
pressures:
  - title: The model is a confused deputy
    description: An assistant with your permissions will happily act on instructions hidden in a document, a ticket or a web page. The model is not the attacker — it is the route.
  - title: Context is exfiltration surface
    description: Whatever goes into the prompt can come back out of it. Retrieval over internal data turns an access control question into a prompt engineering question.
  - title: Buyers now ask about AI specifically
    description: Enterprise questionnaires increasingly include what data reaches which provider, whether it trains the model, and how you prevent leakage between customers.
risks:
  - Instructions embedded in user content that the agent follows as if they came from the user
  - Tools and functions callable with broader permissions than the person in the session holds
  - Retrieval that pulls documents the requesting user has no right to read
  - Model output rendered or executed downstream without treating it as untrusted
  - Prompts, keys and conversation logs stored or forwarded with no retention policy
  - No evaluation, so a guardrail change ships with nobody able to say whether it worked
checks:
  - Prompt injection and jailbreak testing against your actual feature, not a generic benchmark
  - Agent and tool permission review, mapped to the identity making the request
  - Retrieval and context review for cross-user and cross-tenant leakage
  - Output handling review for downstream injection into browsers, shells or databases
  - Provider data flow review, documented for customers and questionnaires
  - Guardrail design with evaluations so changes are measurable
services:
  - /services/application-security/ai-llm-application-security
  - /services/application-security/secure-code-review
  - /services/application-security/security-architecture-threat-modelling
  - /services/offensive-security/api-penetration-testing
  - /services/cloud-security/data-exposure-access-review
  - /services/defence-response/security-advisory-compliance
faq:
  - question: Is prompt injection actually exploitable, or theoretical?
    answer: Exploitable, and it is the practical route into most AI features. If an agent can read untrusted content and call a tool, instructions in that content become instructions to the tool. We test the chain end to end rather than the model in isolation.
  - question: Can you test an AI feature that is still in development?
    answer: Yes, and earlier is better. Reviewing the tool and permission design before launch costs far less than retrofitting isolation once the agent already has broad access.
  - question: Do you review which data goes to the model provider?
    answer: Yes. We map what leaves your systems, what the provider's terms say about retention and training, and what you can truthfully tell customers about it.
---

AI features fail in an old way wearing new clothes: a component with more privilege than the person using it, acting on input nobody validated. We test the permissions and the plumbing, not the model's manners.
