---

name: JSPlaygroundHub
status: IN PROGRESS
priority: 1
progress: 60
-----------

# JSPlaygroundHub

## Goal

Create a lightweight hub page that showcases and provides links to other web applications developed by me. The page should make it easy for visitors to discover, understand, and launch each application.

The site should be suitable for deployment on a static web host with no server-side application required.

## Problem

My independently developed web applications are distributed across different projects and need a central entry point. JSPlaygroundHub will provide a single, maintainable landing page where visitors can browse the available applications and follow links to them.

## Requirements

* Display a clear title and short introduction for JSPlaygroundHub.
* Display web applications as individual cards or similar visual elements.
* Each application entry should provide a name, short description, and link to the application.
* Make it easy to add, remove, or update application entries.
* Work correctly on desktop and mobile screen sizes.
* Use a responsive and accessible layout.
* Deploy as a static website with no backend requirement.
* Provide sensible styling without requiring a large UI framework.
* Include appropriate metadata such as page title and description.
* Use `TBD` for application-specific information that has not yet been decided.

## Tech Stack

* Language: HTML, CSS, JavaScript
* Framework: TBD — prefer plain HTML/CSS/JS unless React/Vite provides a clear benefit
* Database: None
* Infrastructure: Static web host
* Other: Git-based deployment; TBD for hosting provider

## Acceptance Criteria

* [ ] The hub page displays the JSPlaygroundHub title and introduction.
* [ ] Applications are displayed in a clear, responsive layout.
* [ ] Each application has a working link to its corresponding web app.
* [ ] Application entries can be added or updated without significant changes to the page structure.
* [ ] The page works on common desktop and mobile viewport sizes.
* [ ] The site can be built and deployed entirely as static files.
* [ ] Relevant tests and basic accessibility checks pass.
* [ ] Required documentation is updated.

## Current Milestone

Initial implementation.

## Completed

* Selected the plain HTML, CSS, and JavaScript implementation approach.
* Created the initial responsive static hub page.
* Separated application entries into JavaScript metadata for easier maintenance.
* Added an initial `StringToQR` entry using `TBD` for its unavailable destination.

## In Progress

* Add and verify links as the application projects become available.
* Perform browser-level accessibility and responsive checks.

## Planned

* Add deployment and maintenance documentation.
* Replace `TBD` destinations with working application URLs.
* Test links, responsiveness, accessibility, and static deployment.

## Blocked

* None.

## Known Limitations

* The initial application list is TBD.
* Hosting provider and deployment configuration are TBD.
* No backend or database will be available, so application metadata will be maintained in the site's source files.

## Engineering Decisions

* The site will be designed as a static website because its primary purpose is to present links and descriptions rather than provide server-side functionality.
* Plain HTML, CSS, and JavaScript is the preferred initial implementation because it minimizes build and hosting complexity.
* React and Vite may be used instead if the number of applications or UI requirements makes component-based rendering and a build pipeline worthwhile.
* Application information should be separated from the presentation structure where practical, making the hub easier to maintain as more applications are added.
* The first implementation uses one static HTML entry point, one stylesheet, and one JavaScript data/rendering module; this keeps deployment build-free while allowing cards to be maintained as metadata.

## Notes

The visual design should feel like a personal developer project hub rather than a generic corporate directory. The structure should remain simple enough that adding a new web app requires only updating its metadata and link.
