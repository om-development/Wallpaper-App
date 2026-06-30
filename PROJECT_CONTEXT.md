# PROJECT_CONTEXT.md

# Wallpaper App — Project Context & Source of Truth

> This document is the single source of truth for this project.
>
> Every AI assistant (Gemini, Codex, Claude, Cursor, ChatGPT, etc.) must read this document before generating code, architecture, documentation, or making technical decisions.
>
> If any generated code conflicts with this document, this document takes precedence.

---

# Project Vision

The goal is to create one of the highest-quality free wallpaper applications available on the Google Play Store.

This is **not** intended to be a simple wallpaper downloader. The app should feel modern, premium, smooth, elegant, and professionally designed while remaining completely free to use.

The philosophy of the project is:

- Premium UI
- Extremely fast performance
- Zero unnecessary complexity
- Minimal ads
- Excellent user experience
- Long-term scalability
- Zero server maintenance
- Fully legal image sourcing

The application should eventually compete visually with premium wallpaper applications such as Backdrops, Walli, Panels, and Wallcraft.

---

# Business Goal

The application should eventually become a passive-income project.

The priorities are:

1. Build an amazing app.
2. Gain excellent Play Store reviews.
3. Build user trust.
4. Monetize carefully.
5. Expand features over time.

The app should never feel like an advertisement platform.

Users should feel that ads exist because the app is free—not because they are constantly interrupted.

---

# Budget Strategy

## Development Budget

Development budget should remain as close to $0 as possible.

The only planned expense is:

- Google Play Developer Account ($25 one-time)

Everything else should use free tiers whenever practical.

Examples:

- Expo
- React Native
- NativeWind
- GitHub
- VS Code
- Pexels API
- Unsplash API (optional)
- Firebase free tier (if ever required)

No paid backend should be required for the MVP.

---

## Server Strategy

The application should not host wallpaper files.

Instead:

App
↓

Pexels API

↓

Pexels CDN

↓

User Device

This eliminates:

- storage costs
- bandwidth costs
- image hosting
- server maintenance

The application should simply request image metadata and download URLs through official APIs.

---

# Image Strategy

Images must always come from legal sources.

Preferred providers:

- Pexels
- Unsplash
- Pixabay
- NASA (Space category)

Never scrape websites.

Never use copyrighted wallpapers.

Never violate API Terms of Service.

Future architecture should allow multiple providers through a single abstraction layer.

WallpaperService

↓

Pexels

Unsplash

Pixabay

Future providers

The UI should never know which provider supplied the wallpaper.

---

# Download Strategy

Users should NEVER leave the application.

Correct flow:

Wallpaper

↓

Download Button

↓

App downloads image

↓

Image saved locally

↓

Success animation

↓

Return to browsing

No browser.

No redirects.

No external website.

The experience should feel completely native.

---

# Target Users

People who:

- Like customizing Android phones
- Want beautiful wallpapers
- Prefer modern UI
- Download wallpapers frequently
- Appreciate smooth animations
- Enjoy AMOLED themes

---

# Platform

Primary platform:

Android

Future:

iOS

Architecture should remain cross-platform using Expo + React Native.

---

# Tech Stack

React Native

Expo

TypeScript

NativeWind

Expo Image

FlashList

React Navigation

Zustand

MMKV

React Query

Reanimated

Gesture Handler

AdMob

Pexels API

---

# UI Philosophy

The interface should look premium.

Simple.

Elegant.

Minimal.

No clutter.

Every screen should feel intentional.

Large images should always be the primary focus.

The UI must never distract from wallpapers.

Animations should be subtle.

Buttons should feel responsive.

Spacing should be consistent.

Rounded corners should be modern.

No skeuomorphic design.

No outdated gradients.

No material design overload.

---

# Theme Philosophy

The application must support both Light Mode and Dark Mode.

Themes should be consistent.

Only surface colors change.

Brand colors stay consistent.

The design language should resemble premium productivity apps while allowing wallpapers to remain the visual focus.

---

# Light Theme

Background

Pure white

Cards

Very light gray

Primary Text

Near black

Muted Text

Gray

Brand Primary

Indigo

Brand Secondary

Cyan

Success

Green

Warning

Amber

Danger

Red

Favorite

Pink

The light theme should feel:

- clean
- modern
- spacious
- premium

---

# Dark Theme

Background

Near black

Cards

Dark gray

Elevated cards

Slightly lighter

Text

Off-white

Muted text

Soft gray

Primary

Indigo

Secondary

Cyan

Success

Green

Warning

Amber

Danger

Pink / Red

The dark theme should feel:

- premium
- cinematic
- AMOLED friendly
- elegant

---

# Theme Rules

Never hardcode colors.

Every component must use design tokens.

Example:

theme.colors.primary

NOT

#6366F1

Dark mode must support every screen.

Never create separate components for themes.

Use semantic tokens.

Examples:

Background

Surface

Card

Primary Text

Secondary Text

Border

Primary

Success

Warning

Danger

Accent

Favorite

---

# Typography

Modern

Readable

Minimal

Strong hierarchy

Large wallpaper titles

Small metadata

Consistent spacing

---

# Spacing System

Use an 8px spacing system.

4

8

12

16

24

32

40

48

No random spacing values.

---

# Border Radius

Small

8

Medium

12

Large

16

Extra Large

24

---

# Animation Philosophy

Animations should improve usability.

Never distract.

Recommended durations:

150ms

200ms

300ms

Maximum:

500ms

Use:

Fade

Scale

Slide

Hero transitions

Skeleton loading

Image fade-in

---

# Core Features (MVP)

Wallpaper Feed

Categories

Search

Wallpaper Detail

Download

Set Wallpaper

Favorites

Dark Mode

Light Mode

Settings

About

---

# Future Features

Trending

Popular

Collections

User Collections

Recently Downloaded

Offline Cache

AMOLED Category

AI Wallpapers

Seasonal Collections

Premium Subscription (optional)

---

# Ad Strategy

The application should feel respectful.

Ads should never interrupt browsing.

## Native Ads

Insert native ads inside the wallpaper feed.

Approximately every 12–20 wallpapers.

Native ads should visually integrate with the grid.

No sudden popups.

No forced interactions.

---

## Interstitial Ads

Show at most **one interstitial ad per user per day**.

The interstitial should only appear **after** a successful wallpaper download.

Never display before the download completes.

Never interrupt scrolling.

Never show repeated interstitials throughout the day.

---

## Banner Ads

Banner ads are optional.

They should only be enabled if analytics show they significantly improve revenue without harming user experience.

If implemented, banners should remain unobtrusive and never cover content.

---

# Revenue Philosophy

Long-term retention is more valuable than aggressive monetization.

The application should prioritize:

Happy users

↓

Positive reviews

↓

Organic growth

↓

More downloads

↓

Higher lifetime revenue

Not:

Spam ads

↓

Negative reviews

↓

Uninstalls

---

# Performance Goals

Scrolling must remain smooth.

Wallpaper grids should load efficiently.

Use lazy loading.

Use aggressive image caching.

Avoid unnecessary re-renders.

Optimize memory usage.

Keep startup time low.

The app should feel responsive even on mid-range Android devices.

---

# Coding Philosophy

Readable code.

Reusable components.

Single responsibility.

Small functions.

Type safety.

Feature-first architecture.

Avoid duplication.

Avoid over-engineering.

Build for maintainability.

---

# AI Instructions

When generating code:

Think like a senior React Native engineer.

Prioritize maintainability.

Never generate unnecessary complexity.

Prefer reusable components.

Prefer composition over duplication.

Explain architectural decisions when introducing new patterns.

Do not introduce new dependencies unless they provide clear value.

Do not hardcode design values.

Follow the design system.

Follow this document.

If unsure, ask instead of inventing requirements.

---

# Success Criteria

The application should:

Look premium.

Feel fast.

Use legal wallpapers.

Require almost zero maintenance.

Scale to thousands of wallpapers.

Remain affordable to operate.

Receive excellent Play Store reviews.

Become a long-term passive-income application while maintaining a user-first experience.
