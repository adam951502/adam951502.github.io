# Personal portfolio

This personal website is adapted from the [@codewithsadee](https://github.com/codewithsadee/vcard-personal-portfolio) portfolio template.
The site is fully responsive and built with HTML, CSS, and JavaScript.

If you want to use this version, feel free to fork it.

## Managing portfolio projects

Project case studies are modular: each project has one JSON file under [`assets/data/projects/`](assets/data/projects/README.md). Edit that file to change its English or Traditional Chinese content, architecture, outcomes, links, image, or technology chips.

To add a project, copy `assets/data/projects/_template.json`, complete the new file, and list it in `assets/data/projects.json`.

## Editing portfolio content

The [main homepage](https://adam951502.github.io/) and [portfolio v1.3.0](https://adam951502.github.io/portfolio-v1.3.0/) share these sources.

| What to change | Where to edit |
| --- | --- |
| Project titles, summaries, case studies, and links | One [project JSON file](assets/data/projects/) per case, with English and Traditional Chinese under `content.en` and `content.zh` |
| Career entries and their order | [Experience data](assets/data/experience.json), with descriptions and bullet points in the translation files |
| Hero copy, education, contact, and translated labels | [English](assets/i18n/en.json) and [Traditional Chinese](assets/i18n/zh.json) translation files. For example, use `hero.lede` for the opening paragraph and `education.freiburg.note` for that school’s note. |

After editing, run `npm run build:content` and `npm run validate` from the repository root. Commit the source edits and any generated changes. The build updates the project bundle, the homepage’s static fallback, and the data embedded in v1.3.0. Edit the source files in the table for content updates.

## Structured-content validation

The portfolio treats JSON Schema as the structural contract for its content:

- `assets/data/projects/project-index.schema.json` validates the project manifest.
- `assets/data/projects/project.schema.json` validates each project case study.
- `assets/data/experience.schema.json` validates experience entries.
- `scripts/validate-schemas.mjs` runs schema validation and checks EN/ZH experience translation keys.
- `scripts/validate-projects.mjs` keeps semantic checks such as file existence, unique project IDs/images, manifest membership, and localized architecture requirements.

Install the exact committed validation dependency graph and run the complete validation suite with:

```bash
npm ci --ignore-scripts
npm run validate
```

`package-lock.json` is committed so local and CI validation resolve the same transitive dependency versions.

GitHub Actions runs the same validation automatically for pull requests and pushes to `main`.

## Website versions

The portfolio footer shows the release version from `package.json` as plain text. Choose the bump that reflects the largest change in each portfolio release.

- **Patch** for fixes, small layout or copy changes, and minor content corrections.
- **Minor** for a new feature, major case study, or section. This resets the patch number to zero.
- **Major** for a substantial redesign or a breaking change to navigation or URLs. This resets the minor and patch numbers to zero.

Run `npm version patch --no-git-tag-version` (substitute `minor` or `major` as appropriate), then run `npm run build:content`. Commit the package files and regenerated homepage together. Validation checks that the published HTML matches the package version.

## License

MIT
