# Performance Requirements

Google PageSpeed is a first-class requirement.

## Core Web Vitals

Optimize for:

* LCP
* CLS
* INP

## JavaScript

* Ship minimal JavaScript.
* Prefer Server Components.
* Lazy load heavy features.
* Remove unused dependencies.

## Images

* WebP or AVIF.
* Responsive sizes.
* Lazy loading when appropriate.

## Rendering

* Avoid unnecessary re-renders.
* Avoid large client bundles.

## Data

* Cache strategically.
* Avoid duplicate requests.
* Parallelize independent requests.

## Monitoring

Consider:

* Lighthouse
* Web Vitals
* Bundle Analyzer

Every implementation should consider performance impact before code is generated.
