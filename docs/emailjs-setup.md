# EmailJS contact form setup

The contact page sends messages with EmailJS from the browser. The form implementation is in `src/components/ContactFormClient.tsx`, and the HTML notification template is in `docs/emailjs-contact-template.html`.

## EmailJS template settings

In the EmailJS dashboard, open template `template_pg59het` and set:

- **To email:** `tradewithbitwizards@gmail.com`
- **From name:** `Trade With BitWizards Website`
- **From email:** use the connected Gmail service's default sender
- **Reply-to:** `{{user_email}}`
- **Subject:** `New website inquiry: {{topic}}`
- **Content:** paste the contents of `docs/emailjs-contact-template.html` into the template's HTML editor

The template expects these variables, which the contact form submits by name:

| Variable | Form value |
| --- | --- |
| `{{user_name}}` | Sender's name |
| `{{user_email}}` | Sender's email address |
| `{{topic}}` | Selected inquiry topic |
| `{{message}}` | Message body |
| `{{submitted_at}}` | Submission time in UTC |
| `{{source_page}}` | Contact page path |

## Website environment variables

Set these in a root `.env.local` for local development and in the deployment platform's environment settings for production:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_zp95t1j
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_pg59het
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=YOUR_EMAILJS_PUBLIC_KEY
```

The EmailJS public key is used in browser code and is expected to be public. **Never use the EmailJS private key in a `NEXT_PUBLIC_` variable or commit it to this project.** The `.env*` files are ignored by Git. Restart the development server after changing environment variables.

After saving the template and environment variables, send a test inquiry from `/contact` and confirm it arrives at `tradewithbitwizards@gmail.com` with the sender's email set as Reply-to.
