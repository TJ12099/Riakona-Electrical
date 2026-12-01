# Riakona Electrical Solutions

Website for Riakona Electrical Solutions and Projects.

## Run

```bash
npm install
npm run dev
```

## Publish

`npm run build` writes the site to `dist`. AWS Amplify uses `amplify.yml` in this folder.

## Change the form inbox or the reviews

Both live in `src/content.js`.

- `formEmail` is where quote requests are sent. It is `tanjanel1303@gmail.com` for now.
- `reviews` is placeholder text. Replace it with real Google reviews when you have them.

The form also prepares a WhatsApp message to +27 79 391 8482. The first time a request is emailed, FormSubmit sends a confirmation to the inbox address. Confirm that message once.
