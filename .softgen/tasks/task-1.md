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
- [ ] Set up color system in globals.css (navy primary, gold accent, warm cream bg)
- [ ] Configure fonts: EB Garamond for headings, Lora for body
- [ ] Register custom tokens in tailwind.config.ts
- [ ] Create database schema: properties table (title, description, price, bedrooms, bathrooms, sqft, location, type, images, featured)
- [ ] Create saved_properties table (user-property relationship)
- [ ] Create inquiries table (property inquiries with user details)
- [ ] Create agents table (profiles with properties relationship)
- [ ] Apply RLS policies (T2: public read, auth write for saved/inquiries)
- [ ] Generate TypeScript types

## Acceptance
- Colors render correctly (navy primary, gold accent visible on CTAs)
- Fonts load properly (EB Garamond headings, Lora body)
- Database tables created with proper relationships