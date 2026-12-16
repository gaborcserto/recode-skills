---
name: php
description: "Implement or review PHP language behavior, types, errors, resources, and package boundaries. Use when PHP code is directly in scope."
---
# php

## Instructions

Check the project's PHP version and configured tools before relying on syntax or runtime behavior. Prefer strict, intention-revealing types and native language features supported by that version. Handle errors and resource lifecycles explicitly; use Composer autoloading and package boundaries as configured. Keep functions and classes cohesive and avoid generic wrappers without a concrete need.

Use PHPDoc where it clarifies generics, array shapes, invariants, or tooling gaps that native types cannot express; do not restate obvious signatures. Follow framework-specific conventions through the relevant framework skill. Do not impose Laravel conventions on general PHP projects.
