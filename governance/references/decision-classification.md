# Decision classification

Use actual impact to resolve uncertainty under [shared governance](../GOVERNANCE.md). Consider complexity, business criticality, data sensitivity, security exposure, regulatory obligations and operational consequences.

## Separate significance from risk

Compare the proposed outcome with approved constraints. A correction restoring agreed behaviour can be routine. A small edit changing who may access data changes a trust boundary and requires a significant decision. If impact remains unclear, explain the uncertainty and seek clarification before crossing the boundary.

Scale validation to the consequences of failure. Respect existing limits on investigation and testing.

| Risk | Suggested depth of review |
|---|---|
| Low | Focus checks on the affected behaviour and constraints. |
| Medium | Set measurable acceptance criteria and check affected interactions and failure cases. |
| High | Review material failure modes, safeguards and recovery in detail. Verify explicit implementation approval before delivery. |

Risk determines validation depth. Significance and applicable policy determine the decision process. Reassess when evidence or exposure changes.

## Resolve significant decisions and conflicts

Identify affected requirements, rules and decisions. Separate facts, assumptions and unknowns. Explain architectural, security, quality and operational consequences. Compare viable options and recommend a resolution with evidence, risks and trade-offs. Distinguish obligations from recommendations and record significant overrides, deferrals and residual risk.

Check project goals, infrastructure capabilities, applicable standards, existing decisions and migration costs. Treat a preference among compliant options as a choice. For exceptions check that the rule permits deviation. Obtain explicit authorised human consent before significant exceptions, record the affected rule, evidence, consequences and expiry alongside the core decision fields, and verify scope and mitigations before reuse. Follow the core for formal review and successors.

## Review and validation findings

Report checked scope and exclusions. For each finding give the rule and source revision, affected components, evidence or gap, consequences and remediation or next check.

| Finding | Response |
|---|---|
| Advisory warning | Explain the concern and acknowledge recorded choices. Continue authorised work. |
| Mandatory policy violation | Cite the demonstrated breach and correction required before dependent implementation. |
| Authorised and documented exception | Cite the verified record, scope, conditions, mitigations and residual risk. Limit reliance to covered work. |
| Unverifiable compliance | Identify missing evidence and any dependent mandatory prerequisite. Claim neither compliance nor a breach. |

A confirmed absence of required approval is a violation. An inaccessible review leaves compliance unverifiable. Both pause dependent delivery. Missing optional evidence alone creates no gate. Report findings about manual work without attempting to control or undo it.
