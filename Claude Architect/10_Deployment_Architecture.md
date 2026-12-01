# Deployment Architecture
Claude Code Delivery Readiness · Partner Enablement · Product: Claude Code
Time in Skilljar (measured): 1 hr 16 min · Practice/artifact (estimated): 50 min

The deployment path recommendation is one of the most consequential calls on a
Claude Code engagement. It determines who bills the client, how developers
authenticate, where usage data lands, and which features exist. It's also
difficult to change mid-engagement, which is why it needs to land in the
pre-kickoff window, not as a change request after rollout.

## Covers
- The four deployment paths -- Claude for Enterprise direct, Amazon Bedrock, Google Vertex AI, and Microsoft Foundry -- and the four questions that narrow the field: cloud commitments, buying route, compliance posture, and who manages users and budgets
- Feature parity gaps between the paths, including what's unavailable on cloud-native routes (WebSearch, Zero Data Retention eligibility, bundled Claude web access), and how to raise those gaps before contract, not after
- Corporate proxy configuration: HTTPS_PROXY, HTTP_PROXY, TLS inspection, and how enterprise network setups behave during install and at runtime
- LLM gateway patterns for centralized authentication, per-team cost chargeback, and spend controls across large developer cohorts
- Data residency, ZDR eligibility, and how to answer the compliance questions a client's security team will bring to the table

## Artifact
Practice exercise: a deployment path recommendation for a sample client
profile, with rationale on cloud commitments, parity gaps, and compliance
posture. Becomes the course artifact: the Deployment Decision Doc, a
structured template for live engagements.

Offline lessons: [open the lesson index](lessons/10_Deployment_Architecture/INDEX.md).
