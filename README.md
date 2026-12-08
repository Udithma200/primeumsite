# FF Store Premium Upgrade

## Included
- Existing Netlify + Blobs backend retained.
- Admin panel at `/admin.html`.
- Editable site name, tagline, badge, announcement, banner image, and small header logo/profile photo (upload, replace, remove).
- Add/remove WhatsApp, call, Telegram, Group and Channel links.
- Group and Channel links appear in a separate Community section.
- Product/category/package editing and product image upload.
- Product search, category filters, sold-out state and WhatsApp order buttons.
- Product badges: Hot, New and Featured; featured products sort first.
- Optional stock quantity and old/new price display; zero stock disables ordering. Stock is manually maintained because checkout is via WhatsApp.
- Admin dashboard counts for products, categories, links and FAQs.
- Customer Help Center with editable FAQs and Support contact link type.
- Responsive premium storefront design.

## Deploy
1. Extract this ZIP.
2. Upload the contents of the `ff-store` folder to the GitHub repository connected to Netlify (keep the `netlify` folder and `netlify.toml`).
3. In Netlify, set the environment variable `ADMIN_PASSWORD` to a strong password.
4. Trigger a fresh deploy.
5. Open `/admin.html`, log in with the `ADMIN_PASSWORD` value.
6. Edit Site settings (including upload/replace/remove header logo), Social links & Contact, Help Center FAQs, and product badges/stock/prices. For Group/Channel, choose the correct type and paste the full invite URL (for example `https://chat.whatsapp.com/...` or `https://t.me/...`).
7. Press **Save all changes**. Then refresh the main site.

## Important
- Keep `ADMIN_PASSWORD` private. Do not put it in `index.html` or share it.
- Product data and settings are stored using Netlify Blobs, so they are shared between visitors and persist across devices.
- The WhatsApp contact number is used for the Buy buttons. Add a WhatsApp contact with the country code (example format: `947XXXXXXXX`).
- Image uploads are compressed in the browser before saving. If a very large collection of images exceeds the provider request limit, upload fewer/smaller images.
