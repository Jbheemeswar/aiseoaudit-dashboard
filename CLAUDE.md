# AI Development Guidelines

## Project

AI-Powered SEO Audit Dashboard

## Purpose

Build a modern web application that analyzes websites for SEO issues and provides clear, actionable recommendations.

## Planned Tech Stack

- React
- JavaScript
- Node.js
- REST APIs
- HTML
- CSS

## Development Conventions

- Use clear and descriptive variable and function names.
- Keep React components small and reusable.
- Follow consistent project structure and naming conventions.
- Write clean and readable JavaScript.
- Keep sensitive information in environment variables.
- Do not commit `.env` files.
- Use Conventional Commits for Git history.
- Keep documentation updated when major features change.

## Commit Convention

Examples:

- `feat: add SEO score component`
- `fix: handle invalid website URL`
- `docs: update project documentation`
- `chore: configure development environment`

## Project-Specific AI Rules

1. All SEO dashboard forms must validate required fields before saving. URL fields must accept only valid `http://` or `https://` URLs and display a clear validation message when invalid.

2. Numeric crawl-depth inputs must enforce the supported range of 1–10. Values outside this range must be rejected and covered by automated tests.

3. Every form control must have an associated accessible label and support keyboard navigation. Validation errors must be understandable to assistive technologies.

4. Settings that should persist between sessions must use the project's storage utility rather than accessing `localStorage` directly from UI components.

5. New form validation or settings behavior must include automated tests. Before considering a feature complete, run the full test suite and production build successfully.

6. Settings form sections should remain separate reusable React components rather than placing the entire form implementation in one component.