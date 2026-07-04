# Publishing Your Site

This site keeps its product database and uploaded photos in real files on
disk, so it needs a host with a **persistent disk** - not a "serverless"
host like Vercel or Netlify (those would silently lose your products after
a while). [Railway](https://railway.app) is the easiest persistent host and
has a free trial, so that's what the one-click publish script uses.

## First-time setup (about 5 minutes)

1. **Create a free Railway account** at https://railway.app (you can sign up
   with GitHub or an email address).
2. In this folder, run:
   ```
   npm run publish
   ```
   This will open your browser to log in, then create a Railway project for
   this site automatically.
3. **Add persistent storage.** In the Railway dashboard, open your new
   service, go to the **Volumes** tab, and add two volumes:
   - Mount path: `/app/data`
   - Mount path: `/app/public/uploads`

   Without this step, your products and photos would disappear every time
   you publish an update.
4. **Copy your environment variables.** Open your local `.env` file, then in
   the Railway dashboard go to **Variables** and add:
   - `SESSION_SECRET` (copy the value from `.env`)
   - `ADMIN_PASSWORD_HASH` (copy the value from `.env`)
   - `NODE_ENV` = `production`
5. Run `npm run publish` again to deploy with the volumes and variables in
   place.

## Every update after that

Just run:

```
npm run publish
```

That's it - one command pushes your latest changes live.

## Connecting your own domain

1. In the Railway dashboard, open your service and go to **Settings > Networking > Custom Domain**.
2. Enter your domain (e.g. `www.yourdomain.com`) and Railway will give you a
   CNAME record.
3. Add that CNAME record at your domain registrar (GoDaddy, Namecheap,
   Google Domains, etc.) - this usually takes 10-60 minutes to go live.
4. Once it's verified, your site will be reachable at your own domain with a
   free SSL certificate, automatically.

## Changing your admin password later

Run:

```
npm run set-password -- "YourNewPassword"
```

Then copy the new `ADMIN_PASSWORD_HASH` value from `.env` into the Railway
dashboard's **Variables** tab, and publish again.
