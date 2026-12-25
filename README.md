# Tracy Maliaka, data analyst

Portfolio built with React, React Router and Vite. No chart or animation library.

```
npm install
npm run dev      # live preview
npm run build    # production files in dist/
```

## The idea

*Messy data becoming clear.* It shows in three places: one shape (the dot, in the logo, the menu, the lists and every chart), one movement (dots settling into place) and one moment (the start page, where 661 loose dots sort themselves into the skills chart, one dot for each point). Visitors can switch between **Raw** and **Clean** themselves.

The menu is a small chart at the left (a full screen on phones): one dot for each thing on a page. The dots lie loose and fall into line for the page you are on. The numbers come from `content.js`, so the menu follows when projects or skills are added.

Type: Gloock for headings, Albert Sans for everything else. Gold is the background in the light theme and the colour of the data in the dark one. The theme follows the visitor's system until they choose.

## Fill in the real details

All text is in `src/data/content.js`:

1. **Email**: `contact.email` is still `tracy@example.com`.
2. **CV**: put the PDF in `public/` and set `cvFile`. The CV buttons appear by themselves, also in the menu.
3. **Photo**: put it in `public/` and set `heroPhoto`. It shows on Home and About.
4. **LinkedIn and GitHub**: replace `your-profile` and `your-username`. Until then the links stay hidden.
5. **Projects, experience and studies**: replace the samples, then remove `sample: true` from each one. Until then the page says they are samples.
6. **Skills**: the numbers are Tracy's own rating from 0 to 100. The charts follow them.

Project charts take `chart: "bar"`, `"line"` or `"parts"` with `chartTitle`, `labels` and `data`. For `"parts"` the numbers must add up to 100.

## Where things are

```
src/dotField.js              the dots on the start page
src/components/SkillsPlot    skills on a scale, with sorting
src/components/Chart         charts for the projects
src/styles.css               colours, type and layout, light and dark
```

## Publishing

Vercel: `vercel.json` is included. GitHub Pages: `.github/workflows/deploy.yml` publishes every push to `main`.
