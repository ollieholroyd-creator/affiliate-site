# Affiliate Picks Site

A minimal, Apple-inspired affiliate product site. Visitors pick the social
platform they came from and see the products you've shared there, each with
a star rating and an Amazon affiliate link. You manage everything from a
password-protected admin dashboard.

## Running it locally

```
npm install
npm run set-password -- "YourPassword"
npm start
```

Then open http://localhost:3000. Click the menu icon (top left) to reach
**Admin Login**.

## Adding products

Log in to the admin dashboard, then fill in a product name, upload a photo,
paste the Amazon affiliate link, set a star rating, and choose which
platform it belongs to.

## Publishing your site live

See [PUBLISH.md](./PUBLISH.md) for the one-click publish flow and connecting
your own domain.

## Changing the admin password

```
npm run set-password -- "YourNewPassword"
```
