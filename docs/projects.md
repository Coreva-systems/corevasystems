# Projects

Every project has the same page, built from one file. There are two places to keep that file.

## In this repo

Add `src/content/projects/my-project.json` and list it in `src/content/projects/index.js`. Copy an existing one to start. If the file has `"repo": "cheros-web"`, the page shows the date of the last change in that repo.

## In the project's own repo

Put a `coreva.json` file at the top of any repo in the Coreva-systems organization, with its pictures next to it:

```text
coreva.json
coreva/screen.webp
coreva/phone.webp
```

The project shows up on the site by itself. Each push to the main branch refreshes it. If a project with the same `slug` is also in this repo, the one from its own repo wins.

Only the files named in `coreva.json` are shown. The rest of a private repo stays private.

### The file

[coreva.example.json](coreva.example.json) is a complete example.

| Field | Needed | What it is |
| --- | --- | --- |
| `slug` | Yes | The address: `/projects/slug`. Lowercase letters, numbers and dashes. |
| `status` | Yes | `live`, `soon`, `building`, `prototype` or `concept` |
| `name` | Yes | The project's name |
| `kind`, `headline`, `summary`, `problem`, `solution` | Yes | Texts, each with `es` and `en` |
| `client`, `year`, `features`, `stack`, `links`, `note` | No | Left out of the page when missing. Links must start with `https://`. |
| `screen`, `phone`, `gallery` | No | Pictures: `src`, `width`, `height`, `alt` and, in the gallery, `caption` |
| `video` | No | A short silent demo: `src` (mp4), `poster`, `width`, `height` |
| `color` | No | Background behind the screens, such as `#DDE4FF` |
| `order` | No | Lower numbers go first. Give the newest project the lowest number |
| `featured` | No | `true` to show it on the home page, which has room for six. The first four also show in the door |
| `hidden` | No | `true` to take it off the site |

A file with a mistake is skipped and the reason is in the Vercel logs. The rest of the site keeps working.

## Connecting GitHub (once)

1. **Token.** In GitHub, create a fine-grained personal access token. Resource owner: Coreva-systems. Repositories: all. Permissions: Contents, read-only. Save it in Vercel as `GITHUB_PROJECTS_TOKEN`.
2. **Secret.** Make up a long random password and save it in Vercel as `GITHUB_WEBHOOK_SECRET`. Redeploy.
3. **Webhook.** In the organization's settings, add a webhook:
   - Payload URL: `https://www.corevasystems.com/api/github`
   - Content type: `application/json`
   - Secret: the same password
   - Events: only pushes

Without this, the site shows the projects in this repo. With the token but no webhook, it checks GitHub once an hour. The token expires on the date you choose; after that, the projects in this repo stay and the others leave until you renew it.
