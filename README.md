# Tech Insights Blog

![Tech Insights Blog](https://imgix.cosmicjs.com/36865c00-d196-11f0-b49a-5535b7890621-photo-1620712943543-bcc4688e7485-1764910353690.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern, responsive tech blog platform built with Next.js 16 and powered by Cosmic CMS. Features a clean design, author profiles, category filtering, and optimized content delivery.

## Features

- 📝 Dynamic blog post display with rich content rendering
- 👤 Author profile pages with bios and social links
- 🏷️ Category-based content organization and filtering
- 📱 Fully responsive design for all devices
- 🖼️ Automatic image optimization with imgix
- ⚡ Server-side rendering for optimal performance
- 🎨 Modern UI with Tailwind CSS
- 🔍 SEO-optimized with proper metadata

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=693264923584465d0a2f83ef&clone_repository=693266073584465d0a2f841f)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a modern tech blog with posts, authors with bios, and categories"

### Code Generation Prompt

> Based on the content model I created for "Create a modern tech blog with posts, authors with bios, and categories", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Cosmic SDK** - Content management and delivery
- **React Markdown** - Markdown content rendering

## Getting Started

### Prerequisites

- Node.js 18+ or Bun runtime
- A Cosmic account with the tech blog content model

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd tech-insights-blog
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Add your Cosmic credentials to `.env.local`:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
```

4. Run the development server:
```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Cosmic SDK Examples

### Fetching All Posts

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a Single Post

```typescript
const { object: post } = await cosmic.objects
  .findOne({
    type: 'posts',
    slug: 'post-slug'
  })
  .depth(1)
```

### Fetching Authors

```typescript
const { objects: authors } = await cosmic.objects
  .find({ type: 'authors' })
  .props(['id', 'title', 'slug', 'metadata'])
```

### Fetching Categories

```typescript
const { objects: categories } = await cosmic.objects
  .find({ type: 'categories' })
  .props(['id', 'title', 'slug', 'metadata'])
```

## Cosmic CMS Integration

This application uses Cosmic as a headless CMS for content management. The content model includes:

### Posts
- Title and slug
- Excerpt and markdown content
- Featured image
- Author relationship (object metafield)
- Categories relationship (objects metafield)
- Published date

### Authors
- Name and bio
- Profile photo
- Social media links (Twitter, LinkedIn, GitHub)

### Categories
- Name and description
- Representative icon image

All content is managed through the Cosmic dashboard and delivered via the SDK with proper TypeScript typing and error handling.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
4. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Create a new site in Netlify
3. Configure build settings:
   - Build command: `bun run build`
   - Publish directory: `.next`
4. Add environment variables in Netlify dashboard
5. Deploy!

Remember to set your environment variables in your hosting platform's dashboard for production deployments.

<!-- README_END -->