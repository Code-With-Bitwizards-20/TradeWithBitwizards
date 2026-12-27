# EmailJS contact form setup

The contact page sends messages with EmailJS from the browser via `emailjs.sendForm()`. The form implementation is in `src/components/ContactFormClient.tsx`, and the HTML notification template is in `docs/emailjs-contact-template.html`.

## EmailJS template settings (`template_pg59het`)

In the EmailJS dashboard, open template `template_pg59het` and configure:

- **Service:** `service_zp95t1j` (Gmail connected as `tradewithbitwizards@gmail.com`)
- **To Email:** `tradewithbitwizards@gmail.com`
- **From Name:** `Trade With BitWizards Website` (or `{{user_name}}` / `{{name}}`)
- **From Email:** Use Default Email Address (recommended so Gmail SPF/DMARC accepts delivery)
- **Reply To:** `{{user_email}}` (or `{{email}}`)
- **Subject:** `New Website Inquiry — {{topic}}` (also supports `Contact Us: {{title}}`)
- **Content:** Switch to **HTML / Code View** and paste the complete contents of `docs/emailjs-contact-template.html`

The form sends both primary and compatibility field names so your existing dashboard bindings work seamlessly:

| Primary Variable | Compatibility Alias | Form Value |
| --- | --- | --- |
| `{{user_name}}` | `{{name}}` | Sender's name |
| `{{user_email}}` | `{{email}}` | Sender's email address |
| `{{topic}}` | `{{title}}` | Selected inquiry topic |
| `{{message}}` | — | Message body |
| `{{submitted_at}}` | — | Submission timestamp (UTC) |
| `{{source_page}}` | — | `/contact` |

## Website environment variables (Local & Vercel)

Set these in `.env.local` locally and in **Vercel → Project → Settings → Environment Variables** (both **Production** and **Preview**), then **Redeploy**:

```env
NEXT_PUBLIC_SITE_URL=https://tradewithbitwizards.vercel.app
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_zp95t1j
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_pg59het
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=YOUR_EMAILJS_PUBLIC_KEY
```

### Security checklist

- Only use the EmailJS **Public Key** in `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`.
- **Never** place an EmailJS **Private Key** in any `NEXT_PUBLIC_` variable, React component, or Git commit.
- If a Private Key was ever pasted or exposed, rotate it immediately in the EmailJS Dashboard (**Account → Security**).
- Enable **Domain Allowlist** for `https://tradewithbitwizards.vercel.app` (and your custom domain when connected) and consider **reCAPTCHA v2** in EmailJS template settings.
