# AI-Assisted Workflow Comparison

## Round 1: Vague Prompt

For the first round, I gave the AI a single vague instruction: "Create a settings form for my SEO audit dashboard." The AI produced a working React interface with API Configuration, User Preferences, and Audit Settings sections. However, because I provided almost no constraints, I had little control over implementation decisions, validation behavior, accessibility requirements, or verification.

The generated project used Create React App and created a relatively large dependency tree. After installing dependencies, npm reported multiple deprecated packages and 70 vulnerabilities. This increased review effort because I had to determine whether the generated environment was appropriate before evaluating the feature itself. The form ran successfully, but there were no automated tests proving its validation or edge-case behavior.

## Round 2: Structured Prompt

For round two, I started from a fresh branch and session. I instructed the AI to inspect README.md and CLAUDE.md first, then provided explicit requirements for validation, accessibility, component structure, persistence, edge cases, and verification.

The resulting implementation was significantly easier to verify. The branch added reusable components such as `FormField.jsx` and separate API Configuration, User Preferences, and Audit Settings components. It also introduced dedicated `validation.js` and `storage.js` utilities.

Most importantly, Round 2 added automated tests. `SettingsForm.test.jsx`, `validation.test.js`, and `storage.test.js` verify invalid and valid URLs, crawl-depth boundaries, required fields, persistence, and successful save behavior. The AI ran the verification loop and reported 38 passing tests and a successful production build.

The branch diff demonstrates that the difference was structural, not cosmetic: 31 files changed, with 3,089 insertions and 18,183 deletions between the two implementations.

## What I Learned

One AI mistake I caught during the process was assuming the generated project's run command before checking its `package.json`. The two rounds used different toolchains and scripts, reinforcing that AI-generated instructions and assumptions must be verified against the actual project.

Round two required a longer initial prompt, but reduced uncertainty during review because expected behavior was explicitly defined and automatically tested. Going forward, I will give AI file context, concrete constraints, examples, accessibility expectations, and a verification step rather than relying on a vague request.

## Week 3 – React App Development with AI

### Project

AI-Powered SEO Audit Dashboard

The application allows users to enter a website URL and generate a mock SEO audit containing an overall SEO score, issues grouped by severity, and actionable recommendations.

### Prompts Used During Development

1. "Build a React SEO audit dashboard where users can enter a website URL and receive an SEO score, issues grouped by severity, and actionable recommendations."

2. "Break the dashboard into reusable React components for the URL input, SEO score, issue list, recommendations, and settings."

3. "Add URL validation and show a clear error when the user enters an invalid HTTP or HTTPS URL."

4. "Create a responsive modern interface for the SEO audit dashboard."

5. "Review the implementation and verify that the application builds successfully."

### How AI Assisted

AI was used as a development assistant to:

- Suggest the initial React component structure.
- Generate reusable UI components.
- Help implement URL validation.
- Create mock SEO analysis data.
- Suggest responsive styling.
- Identify implementation and build issues.
- Assist with debugging during integration.

### Manual Improvements and Corrections

After reviewing the AI-generated implementation, I manually:

- Integrated the generated components into the existing project instead of replacing the previous application.
- Created a separate `Week3App.jsx` entry component for the Week 3 assignment.
- Updated `main.jsx` to load the Week 3 application.
- Fixed a file-encoding issue in `Week3App.jsx` that caused Vite/Babel to report an unexpected character error.
- Corrected the stylesheet integration by importing `styles.css`.
- Tested the application manually using a real HTTPS URL.
- Verified that the SEO score, severity-based issues, recommendations, and settings render correctly.

### AI Development Approach

AI-generated code was treated as a starting point rather than accepted without review. The generated implementation was inspected, integrated with the existing project structure, corrected where necessary, and manually tested before submission.