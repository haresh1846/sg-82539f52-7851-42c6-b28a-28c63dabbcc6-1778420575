---
title: Design System & Database Setup
status: in_progress
priority: urgent
type: chore
tags: [foundation, design, database]
created_by: agent
created_at: 2026-05-10T12:57:45Z
position: 1
---

## Notes
Foundation setup: design system (colors, fonts, tokens) + database schema for properties, users, saved properties, inquiries, and agents.

## Checklist
- [x] Create task files for all features
- [x] Set up color system in globals.css (navy primary, gold accent, warm cream bg)
- [x] Configure fonts: EB Garamond for headings, Lora for body
- [x] Register custom tokens in tailwind.config.ts
- [x] Create database schema: properties table (title, description, price, bedrooms, bathrooms, sqft, location, type, images, featured)
- [x] Create saved_properties table (user-property relationship)
- [x] Create inquiries table (property inquiries with user details)
- [x] Create agents table (profiles with properties relationship)
- [x] Apply RLS policies (T2: public read, auth write for saved/inquiries)
- [x] Generate TypeScript types

## Acceptance
- Colors render correctly (navy primary, gold accent visible on CTAs)
- Fonts load properly (EB Garamond headings, Lora body)
- Database tables created with proper relationships