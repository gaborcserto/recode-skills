---
name: react-native-expo
description: "Implement or review React Native or Expo behavior, platform lifecycle, navigation, gestures, animation, or device-specific UI. Use when native mobile code is in scope."
---
# react-native-expo

## Instructions

Inspect React Native, Expo SDK, router, and native module versions. Prefer supported platform and framework capabilities; verify version-sensitive APIs and avoid deprecated ones. Account for iOS/Android differences, app foreground/background lifecycle, safe areas, keyboard, network interruption, and resource cleanup.

Measure rendering before memoizing. Avoid unnecessary state and expensive work during render; cancel or deduplicate obsolete requests. Verify caching invalidation and bundle/loading implications when relevant. Keep gesture and animation work responsive on device. Distinguish unit/component tests from simulator and physical-device evidence; report which platforms and devices were actually checked. Preserve semantic controls, focus/keyboard support where available, reduced-motion behavior, and relevant loading/error states.
