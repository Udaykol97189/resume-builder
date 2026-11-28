This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


**My Comments**

# Resume Builder — Development Log

## Project Information
- **Project:** Resume Builder
- **Technology:** Next.js, React, TypeScript, Tailwind CSS
- **Repository:** `resume-builder`
- **Primary branch:** `main`

---

## Daily Development Updates

### 28 November 2026 — Project Foundation and Builder

**Work completed**
1. Created the initial Next.js application structure.
2. Added the templates page and builder route.
3. Fixed the `/builder?template=professional` 404 issue.
4. Fixed the invalid default React component issue.
5. Resolved the Next.js prerendering issue using Suspense and asynchronous search parameters.
6. Created the builder header and two-panel workspace.
7. Added personal information fields.
8. Connected form inputs to React state.
9. Implemented live resume preview updates.

**Old behaviour → New behaviour**
- Builder URL returned 404 → Builder route now opens.
- Builder page had routing/rendering errors → Page renders successfully.
- Form fields were static → Fields now update shared React state.
- Preview was static → Preview reflects personal information changes.

**Files/components involved**
- `src/app/builder/page.tsx`
- `src/app/templates/page.tsx`
- `src/components/builder/BuilderContent.tsx`
- `src/components/builder/BuilderHeader.tsx`
- `src/components/builder/ResumeWorkspace.tsx`
- `src/components/builder/ResumeForm.tsx`
- `src/components/builder/ResumePreview.tsx`
- `src/components/builder/sections/PersonalInfo.tsx`
- `src/components/builder/types.ts`

**Testing**
- [x] Builder route opens.
- [x] No known rendering error.
- [x] Personal information updates the live preview.
- [ ] Refresh persistence.
- [ ] Multi-page A4 preview.
- [ ] PDF export.

**Pending work**
1. Create GitHub repository and push the current project.
2. Add this development log.
3. Create the first pull request.
4. Implement experience, education, and skills sections.
5. Improve multi-page resume rendering.
6. Implement autosave and data persistence.
7. Implement PDF export.

---

## Daily Update Template

### [Date] — [Development Topic]

**Work completed**
1. 
2. 
3. 

**Old behaviour → New behaviour**
- Old:
- New:

**Files changed**
- 

**Reason for changes**
- 

**Testing**
- [ ] Build successful
- [ ] Main functionality tested
- [ ] No known console errors
- [ ] Responsive layout checked

**Issues / blockers**
- 

**Pending work**
1. 
2. 

**Related commit / PR**
- Commit:
- Pull request:
