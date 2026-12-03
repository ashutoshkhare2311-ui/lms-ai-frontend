# Learnly LMS — customization notes

This pass keeps the existing framework, routes and demo features in place while tightening the product presentation and everyday code details.

## Changes in this pass
- The browser title and description are more product-focused, dashboard date labels are generated at runtime, and shared focus, selection and reduced-motion states have been refined.
- Existing sample records and demo interactions are retained.
- No production backend, authentication, or persistent business data layer has been added.

## Before production
Review all seeded records, connect the application to approved APIs, add role-based access controls, and run functional, accessibility and security tests. For the hospital system, never use real patient information in this frontend-only demo.
