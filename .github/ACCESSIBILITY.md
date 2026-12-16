# Accessibility

BookOrbit is a place to read, so it should work for people who read with a screen reader, a
keyboard, a switch, magnification or high contrast settings. This page explains what we aim for,
what we know does not work yet, and how to report a problem.

## What we aim for

We use the [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/),
level AA, as our reference for the web app. Contributors working to European requirements can
use [RAWeb 1.1](https://accessibilite.public.lu/fr/raweb1/) or
[RGAA 4.1](https://accessibilite.numerique.gouv.fr/methode/criteres-et-tests/): both map their
criteria to WCAG, and some issues and pull requests cite them alongside it.

Our priorities, in order:

1. **Reading**: the EPUB, PDF, comic and audiobook readers, and their controls.
2. **Finding a book**: sign-in, search, the library grid, list and table views, and the book page.
3. **Everything else**: statistics, achievements, settings and administration.

The mobile apps, the KOReader plugin and Kobo sync follow the accessibility features of their
own platforms. This page covers the web app in this repository.

## Supported environments

We aim to work with the current versions of Chrome, Edge, Firefox and Safari, on desktop and
mobile, with:

- keyboard only, without a mouse
- screen readers: NVDA and JAWS on Windows, VoiceOver on macOS and iOS, TalkBack on Android
- browser zoom up to 400 % and text-only zoom up to 200 %
- every theme BookOrbit offers, the operating system's contrast settings and reduced motion

## Known barriers

Some parts of BookOrbit still have known accessibility issues. They are tracked as
[open issues that mention accessibility](https://github.com/bookorbit/bookorbit/issues?q=is%3Aissue%20is%3Aopen%20accessibility).
If something you rely on is not listed there, please tell us.

## Reporting a problem

Please [open a bug report](https://github.com/bookorbit/bookorbit/issues/new?template=bug_report.yml).
Say what you were trying to do, on which page, with which browser and assistive technology, what
happened and what you expected. A screenshot or a short recording helps, but it is not required.

If you are not sure whether it is a bug, [ask a question](https://github.com/bookorbit/bookorbit/issues/new?template=question.yml)
first.

## Contributing

The [contributing guide](../CONTRIBUTING.md) applies to accessibility fixes like any other change.
When you change something people see or use:

- use native elements first (`button`, `a`, `label`, `input`) and the existing components in
  `client/src/components/ui`, which already handle focus and roles; add ARIA only when no element
  does the job
- give every icon-only button an `aria-label`, and every form field a label, through a key in
  `client/src/locales/en.json` like any other text
- make sure everything works with the keyboard alone, with a visible focus indicator and in a
  logical order
- keep text contrast at 4.5:1 or more (3:1 for large text, icons and the borders of controls) in
  every theme, using the theme tokens rather than fixed colours
- keep one `main` landmark per page, and headings that follow the structure of the page
- respect `prefers-reduced-motion` for animations
- add a test for the behaviour you fix; queries such as `getByRole` and `aria-label` selectors fail
  when an element has no role or name

Automated checks catch only part of the problems. Before you open a pull request, please try your
change with the keyboard and, if you can, with a screen reader.

## Maintenance

This page is reviewed when accessibility work is planned or released, and at least once a year.
Changes to it go through a pull request like any other change.

## Contributors

Thanks to everyone who has reported or fixed accessibility issues in BookOrbit.

- [Geoffrey Crofte](https://github.com/geoffreycrofte), first accessibility review and fixes, with
  [CheckFox](https://checkfox.eu), an accessibility audit tool.
