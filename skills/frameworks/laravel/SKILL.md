---
name: laravel
description: "Implement or review Laravel application behavior, including HTTP validation, Eloquent, migrations, transactions, and framework tests. Use when Laravel code is in scope."
---
# laravel

## Instructions

Check the installed Laravel and PHP versions and use matching documentation. Use framework-native request validation, authorization, routing, resources, container bindings, and database facilities where they express the requirement directly. Keep controllers and models cohesive; do not add repository layers, CQRS, or service wrappers without a demonstrated boundary or reuse need.

For persistence, inspect migration target, privileges, existing data, drift, deployment order, and recovery. Use transactions and constraints where appropriate; consider external side effects and ambiguous outcomes. Test behavior using the configured PHPUnit/Pest setup and isolated data. Keep project-specific deployment commands and environment assumptions local.
