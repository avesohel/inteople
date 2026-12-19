# Google Drive sync: setup

Do these in order. Signed in as **<inteople@gmail.com>** for steps 1–3.

## 1. Paste the script

1. Open <https://script.google.com> → **New project**. Name it `Inteople careers sync`.
2. Replace everything in `Code.gs` with [`netlify/apps-script/Code.gs`](../netlify/apps-script/Code.gs).
   Click **Save**.

## 2. Set the secret

1. In Terminal, run `openssl rand -hex 32` and copy the result. Do not commit or email it.
2. In the script: **Project Settings** (gear) → **Script Properties** → **Add script property**.
   Name `CAREERS_SECRET`, value the string you copied. **Save**.
3. Back in **Editor**, choose the function `setup` and click **Run**. Allow the permissions.
   Google may warn that the app is unverified: it is your own script (**Advanced** → **Go to …**).
   The log shows the new folder and sheet.

## 3. Deploy

1. **Deploy** → **New deployment** → gear → **Web app**.
2. **Execute as:** Me. **Who has access:** Anyone. The secret is what protects it.
3. **Deploy**, then copy the **Web app URL** (it ends in `/exec`).

After changing the script later, use **Deploy** → **Manage deployments** → edit → **Version: New
version**. That keeps the same URL. You only need this when `Code.gs` itself
changes: every field the website sends becomes a column, added by itself. You can rename or move
columns and add your own, but keep the note on each heading cell, which says which field it holds.

## 4. Add the Netlify variables

Netlify → project `inteople` → **Site configuration** → **Environment variables**. For each, choose
**Different value for each deploy context** and fill **Production** only.

| Variable             | Value                |
| -------------------- | -------------------- |
| `GOOGLE_SYNC_URL`    | the `/exec` URL      |
| `GOOGLE_SYNC_SECRET` | the secret, as above |

Then merge the pull request (or **Deploys** → **Trigger deploy** if already merged). Variables apply
only to new deploys.

## 5. Test on production

Submit one application at <https://inteople.com/careers/internship-2027/> with an email address that
has not applied. Check the sheet has the row and the CV link opens, and that the notification email
has no Drive warning. Then remove the test (see "Delete an application" in the README).

## 6. Backfill

Open <https://inteople.com/api/admin/sync-drive> (any username, the admin password). It shows
`{"synced":…,"failed":[…],"remaining":…}` and reloads itself until `remaining` is 0. Run it again
after any failure; it never adds an application twice.

## Optional: test sheet for previews

Make a second script project the same way, with another secret and the script property
`SHEET_LABEL` = `TEST`. Put its URL and secret in `GOOGLE_SYNC_TEST_URL` and
`GOOGLE_SYNC_TEST_SECRET` (Deploy Previews). Without these, previews do not sync at all.
