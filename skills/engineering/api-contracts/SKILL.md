---
name: api-contracts
description: "Design or review application API contracts across producers, consumers, schemas, and deployed versions. Use when request/response, events, or public types change."
---
# api-contracts

## Instructions

Define the consumer-visible contract independently of a provider framework: fields, requiredness, nullability, formats, errors, authorization, limits, and compatibility expectations. Validate untrusted runtime input at the boundary; static types alone do not validate network data. Keep generated schemas, documentation, producer behavior, and consumer assumptions aligned.

Trace supported producer and consumer versions, including staged deployments and persisted or queued payloads. Prefer additive evolution, explicit deprecation, and safe defaults; identify breaking changes and a migration or compatibility window. Test representative valid, invalid, boundary, and older-consumer cases at the appropriate layer. Keep framework-specific decorators and transport details with their framework owner. `planning-and-architecture` owns architecture options and migration sequencing.
