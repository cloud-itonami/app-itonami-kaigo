<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kaigo — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kaigo-v1`
- **Display Name**: Giemon Kaigo Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kaigoRobotBenefitToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kaigoRobotBenefitToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `RobotModel` (PK: `entityId`) — A home-care robot product listed on the Giemon Kaigo landing page.
- `CareLevelEntitlement` (PK: `entityId`) — A row in the care-level entitlement table showing benefit limits per 要介護度.
- `InsuranceBenefitEstimate` (PK: `entityId`) — A user-facing estimate of 住宅改修費給付 (home renovation benefit) computed from care level and renovation cost.
- `PricingPlan` (PK: `entityId`) — A pricing plan offered alongside robot rental on the landing page.
- `LandingPageSection` (PK: `entityId`) — A section of the Giemon Kaigo single-page landing site.
- `InquiryRequest` (PK: `entityId`) — A customer inquiry submitted through the landing page contact form.
