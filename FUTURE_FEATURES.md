# Future Features: Career Guidance Platform

This document describes a proposed product direction for turning the current career guidance platform into a dependable service for people exploring careers, choosing a field of study, or changing careers. It is a planning document, not a claim that these features are already implemented.

The current architecture is documented in [`CAREER_GUIDANCE_ARCHITECTURE.md`](CAREER_GUIDANCE_ARCHITECTURE.md). The existing system has a React and TypeScript web client, an Express and TypeScript API, Prisma with PostgreSQL, Neon Auth, a RIASEC-style assessment, deterministic career matching, optional AI explanations, saved careers, and a dashboard. Future work should preserve the current boundary: the client presents experiences, while the API enforces validation, ownership, business rules, and persistence. AI should support reviewed product content and explain results; it should not invent career records or decide authoritative match rankings.

## Product Direction

Help each user move from uncertainty to an informed next step. The platform should help people understand themselves, explore realistic career options, compare education and work pathways, and make visible progress toward a chosen direction.

The product should serve at least three distinct situations:

- **Career exploration:** a person is unsure what work may suit their interests and strengths.
- **Education planning:** a student is choosing a university course, vocational route, or other training.
- **Career transition:** a person wants to move from their current work into a different field and needs to understand transferable skills and gaps.

## Proposed Features

### 1. Career Library And Career Detail Pages

Build a searchable catalogue that lets users explore careers directly, without first completing an assessment. Each career page should explain:

- What the role involves and what a typical workday may look like.
- Common responsibilities, skills, tools, and working environments.
- Entry routes, including university, vocational education, apprenticeships, certifications, and self-study where applicable.
- Related roles and possible progression routes.
- A realistic beginner activity or sample task that helps users test their interest.
- Salary and employment outlook where reliable information is available, with the region, source, and date clearly shown.

Support search and filters for interests, industries, education level, experience level, and location. Career information should be reviewed and dated because job-market facts change. The existing `Career` model and careers API are a foundation, but richer structured fields and a content review workflow will likely be needed.

### 2. Structured Learning Roadmaps

Let users choose a destination role and follow an ordered path of learning stages. Start with a small number of carefully reviewed roadmaps, for example frontend developer, backend developer, full-stack developer, DevOps engineer, cloud engineer, data analyst, and other careers validated with users.

Each roadmap should include:

- A clear outcome for each stage and the skills or knowledge it builds.
- Prerequisites and alternative routes for beginners or people with relevant experience.
- Written lessons, selected videos, articles, documentation, and other useful resources.
- Practice exercises, short knowledge checks, and projects that demonstrate skills.
- Suggested effort or duration, clearly presented as an estimate rather than a promise.
- Milestones that make it clear what the learner should be able to do before moving on.
- A portfolio checklist and advice for explaining completed work to employers or schools.

For a frontend roadmap, for example, HTML, CSS, and JavaScript should be tied to concrete outcomes and projects. The path should show what a learner can build at each stage, how to evaluate the work, and what comes next. Roadmap content should be authored and reviewed. AI can explain a concept or suggest practice, but should not silently replace the approved path.

### 3. Learning Progress And Personal Workspace

Allow a user to enroll in one or more roadmaps and continue from where they stopped. Track completed stages, lessons, projects, notes, and saved resources. The dashboard can then show the current goal, recent progress, and one useful next action.

Progress should be user-controlled: users can pause, change, or remove a goal without losing unrelated assessment and account data. Optional weekly targets and reminders can help users maintain momentum without making the experience feel punitive.

This will require new API and database concepts for roadmap content, enrollment, and user progress. Keep progress writes authenticated and scoped to the owning user. Model completion so it can be safely retried after network failures.

### 4. Guided Career-Change Planner

Let a user describe their current role, experience, education, available study time, and constraints, then compare those details with a target career. Provide:

- Transferable skills and experience the user may already have.
- Skills, qualifications, or work samples they may need to build.
- A staged transition plan that respects their available time and stated constraints.
- Adjacent careers that may use more of their existing experience.
- A comparison view for a small number of career options.

Keep this guidance transparent. Explain which user-provided details contributed to the plan and distinguish general suggestions from factual requirements. Do not imply that a plan guarantees a job or admission.

### 5. Better Assessment Interpretation And Recommendations

Make assessment results easier to understand and act on. Explain what the RIASEC categories represent, how the user’s responses affected their result, and why each career was recommended. Include alternative interpretations and related careers so the match score does not appear to be a definitive verdict.

Let users add practical preferences that the existing assessment may not capture, such as preferred work environment, learning style, location, accessibility needs, or constraints they choose to share. These preferences should complement the assessment rather than obscure how the deterministic matching algorithm works. Version scoring changes and record the algorithm version so older recommendations remain explainable.

### 6. Projects, Portfolio, And Practical Career Trials

Give users low-risk ways to test interest before committing to a degree or career transition. Roadmap projects can include a brief, expected deliverables, a self-review checklist, and examples of what a finished project might demonstrate. Let users record project links, reflections, and skills practiced.

Keep this distinct from a public social network at first. A private project log is simpler to build and gives users immediate value. Public sharing can be considered after privacy and moderation needs are understood.

### 7. Resource Quality And Content Management

Create a staff-facing workflow for managing careers, roadmaps, lessons, project briefs, and external links. The current API has an admin role and career management endpoints, but there is no complete content authoring and review experience in the client.

The workflow should support:

- Draft, review, publish, and archive states.
- Source links, region applicability, author or reviewer, and last-reviewed date.
- Content revisions and rollback.
- Broken-link checks and a way to flag outdated information.
- Clear ownership and permissions for publishing.

This foundation matters before building a large catalogue: users need consistent, current guidance, and maintainers need to update it without editing production data manually.

### 8. Carefully Scoped Career Guidance Assistant

Add an assistant that answers questions about the platform’s reviewed career and roadmap content, explains assessment results, and helps users reflect on trade-offs. It should cite or link to the content it used, identify uncertainty, and distinguish sourced facts from suggestions.

The assistant should not make authoritative employment, education, salary, or admission guarantees. It must not invent careers, alter deterministic match rankings, or imply that it replaces a qualified human adviser. Provide a way to report an inaccurate answer and review usage and quality before expanding its scope.

### 9. Notifications And Reminders

Offer optional email and, later, mobile push reminders for user-selected roadmap goals or paused learning. Let users control channel, frequency, quiet times, and opt-out. Notifications should be tied to meaningful progress actions, not sent merely to increase activity.

### 10. Mobile Application

Build a mobile app for iOS and Android after the core web journeys, content model, and progress API are stable. The mobile experience can prioritize short learning sessions, roadmap progress, saved resources, assessment access, and reminders.

Use the same authenticated backend and account data as the web client so progress is available on both. Define session handling, deep links, network retry behavior, and offline expectations explicitly. If offline reading is included, document which content is cached and how queued progress changes are reconciled. Treat app-store release, privacy disclosures, account deletion, crash reporting, and support as product work, not last-minute packaging.

### 11. Production Readiness, Privacy, And Trust

Before inviting a broad audience, establish dependable operations and user controls:

- Account recovery and clear account deletion or data export paths.
- A privacy notice that describes what assessment and profile data is stored and why.
- Secure authorization and ownership checks on every new user-specific API.
- Database backups and a tested restoration procedure.
- Application error monitoring, structured logs, uptime checks, and alerting.
- Rate limits and abuse protections for authentication-sensitive and expensive operations.
- Accessible forms, keyboard navigation, readable contrast, and mobile-friendly layouts.
- Clear reporting and correction paths for inaccurate career content.
- Data retention rules and minimal collection of sensitive information.

These are launch requirements that should progress alongside product features, not be postponed until after mobile development.

## Suggested Build Order

### Phase 0: Architecture And Product Baseline

1. Review and maintain the architecture handbook against the repository as it changes.
2. Confirm the first target audiences and locations; career requirements and job-market data vary by region.
3. Define the smallest successful user journeys for explorers, students, and career changers.
4. Establish production readiness work: privacy, account lifecycle, backups, monitoring, accessibility, and authorization review.

**Outcome:** a shared product scope and a dependable baseline for adding features.

### Phase 1: Career Library

1. Define the career content fields, source requirements, region support, and review dates.
2. Build career detail pages and searchable/filterable catalogue experiences.
3. Add related careers, entry routes, and “try this career” activities for an initial set of roles.
4. Add tests for filtering, ownership of admin operations, and content display.

**Outcome:** users can explore careers before or after taking an assessment.

### Phase 2: Roadmap Content And Admin Workflow

1. Design roadmap, stage, lesson, resource, and project content structures.
2. Add draft/review/publish and revision support for staff-managed content.
3. Publish a small pilot set of roadmaps and validate them with people pursuing those paths.
4. Add resource source and last-reviewed metadata.

**Outcome:** high-quality structured guidance can be maintained safely and expanded.

### Phase 3: Roadmap Enrollment And Progress

1. Let users select a roadmap and set a personal goal.
2. Track stage and lesson completion, project progress, notes, and saved resources.
3. Add resume behavior and a dashboard view of progress and next actions.
4. Add optional user-controlled reminders after progress tracking is reliable.

**Outcome:** the platform supports ongoing learning, not only one-time assessment results.

### Phase 4: Career-Change Planning And Improved Recommendations

1. Collect optional current-experience and preference information with clear consent and purpose.
2. Show transferable skills, gaps, adjacent careers, and comparable paths.
3. Improve recommendation explanations and show why each career was matched.
4. Version matching logic and preserve explainability for historical results.

**Outcome:** recommendations become more actionable and useful for people with different starting points.

### Phase 5: Projects And Practical Trials

1. Add project briefs and self-review criteria to selected roadmap stages.
2. Let users record private project links and reflections.
3. Add portfolio guidance and optional sharing only after privacy requirements are addressed.

**Outcome:** users can test their interest and build evidence of skills.

### Phase 6: Guidance Assistant

1. Ground answers in reviewed career and roadmap content.
2. Link answers to their sources and communicate uncertainty.
3. Add feedback, quality review, and abuse controls.
4. Expand use only when measured quality supports it.

**Outcome:** users can ask contextual questions without making AI the source of truth.

### Phase 7: Mobile Applications

1. Confirm mobile-specific journeys and shared API contracts.
2. Implement secure session handling, deep links, accessibility, and resilient network behavior.
3. Add offline capabilities only where their data and sync rules are clear.
4. Complete privacy, account deletion, store listing, crash monitoring, and release support work.

**Outcome:** web and mobile users can access the same account, career plans, and progress.

## Cross-Cutting Requirements For Every Phase

- Validate all API input on the server with Zod or the project’s established validation approach.
- Check authenticated user ownership on the API; hiding a button in the client is not authorization.
- Keep business rules in backend modules and use repository boundaries for new database-backed features.
- Add database migrations for schema changes and document deployment order.
- Add automated tests for business logic, API validation and ownership, and key client behaviors.
- Include loading, empty, error, retry, and success states in user journeys.
- Make accessibility and responsive behavior part of acceptance criteria.
- Keep external career facts attributable, dated, and scoped to their region.
- Update the architecture handbook, README files, and this roadmap when implementation changes the system.

## Initial Pilot Recommendation

Start with a small pilot rather than a large content catalogue. Build several career detail pages and three to five roadmaps, then observe whether users can choose a path, understand the next action, and make progress without additional explanation. Use that feedback to refine the content model and progress experience before increasing the number of careers or starting app-store work.

## Decision Notes

- The current deterministic recommendation matcher should remain the source of career ranking; AI can improve explanations and learning support.
- Career and education guidance should be reviewed content with transparent sources, dates, and region applicability.
- Web and mobile should share the API and core domain rules, while each client gets an interface suited to its device.
- Mobile is a strategic goal, but it depends on stable content, account, and progress journeys.
