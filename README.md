# Florida Firefighters Safety And Health Collaborative

![App Preview](https://imgix.cosmicjs.com/cc42c870-5ae7-11f1-8f10-3bfb47a5cb5d-autopilot-photo-1507003211169-0a1dd7228f2d-1780008703597.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive nonprofit website for the **Florida Firefighters Safety And Health Collaborative**, a 501(c)(3) public safety organization based in Lake Worth, FL. Built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🛡️ **Programs & Services** showcase with detailed pages
- 📄 **Dynamic Pages** (About, Contact, etc.) managed in Cosmic
- 💬 **Testimonials** from firefighters and community members
- 👤 **Team Members** directory with bios and roles
- 📱 Fully responsive 2026-style modern design
- ⚡ Server-side rendering for fast performance and SEO
- 🎨 Bold firefighter-inspired theme (deep red, amber, charcoal)
- ♿ Accessible and keyboard-friendly navigation

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a18c69a51055bd030b97652&clone_repository=6a18c7aa51055bd030b9768c)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online business website with products or services, information pages, and customer testimonials.
>
> User instructions: Telephone number +1(321) 330-6739 mail@ejy.info organaization name : Florida Firefighters Safety And Health Collaborative i want to create website fully new style theme 2026 with 10 images ganarate of the organaizarion. Florida Firefighters Safety And Health Collaborative — Lake Worth, FL — Tax-exempt since Jan. 2018 — EIN: 81-4802996. Designated as a 501(c)(3). Category: Public Safety, Disaster Preparedness and Relief / Safety Education (NTEE). Key Employees and Officers: Christopher Bator (President), Gina Hudson (Director), Samuel Eaton (Director), Bert Vergara (Director), Jeff Orrange (Director), Tina O'brien (Secretary)."

### Code Generation Prompt

> Build a Next.js application for an online business called "My Business". The content is managed in Cosmic CMS with the following object types: programs, pages, testimonials, team-members. Create a beautiful, modern, responsive design with a homepage and pages for each content type. Organization: Florida Firefighters Safety And Health Collaborative, Lake Worth, FL. Phone +1(321) 330-6739, email mail@ejy.info. New style theme 2026.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic SDK](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with your bucket containing `programs`, `pages`, `testimonials`, and `team-members` object types

### Installation

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all programs with connected metadata
const { objects: programs } = await cosmic.objects
  .find({ type: 'programs' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)

// Fetch a single page by slug
const { object: page } = await cosmic.objects
  .findOne({ type: 'pages', slug: 'about' })
  .depth(1)
```

## Cosmic CMS Integration

This app reads four object types from your Cosmic bucket:

- **programs** — name, icon, short_description, details, featured_image
- **pages** — page_title, page_type, hero_image, content, contact_phone, contact_email
- **testimonials** — author_name, role, quote, photo, featured
- **team-members** — full_name, title_role, bio, photo, display_order

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

1. **Vercel** — Import the repo and add `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY` env vars.
2. **Netlify** — Connect the repo and configure the same environment variables.

<!-- README_END -->