# Victoria Adma Tender Care LLC

Production website for Victoria Adma Tender Care LLC, a New Jersey home care and healthcare staffing agency.

## Stack
- Next.js 15 App Router
- React 19
- TypeScript
- Responsive custom CSS

## Local development
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm start
```

## Deployment
The intended production domain is `https://victoriaadmatendercare.com`. The Vercel project must be dedicated to this repository and kept separate from the XBang project.

## Content and integrations
- Contact actions use the agency's published phone numbers, email addresses and WhatsApp number.
- Career applications are initiated by email; no non-functional application form is presented as live.
- The privacy page advises visitors not to send sensitive health information through ordinary email.
- Photography and logo are currently referenced from the existing agency website. Confirm asset rights and availability before final production launch.

## Launch checks still required
- Confirm current licensing, insurance/bonding language, address, contact details and accepted payment/insurance options.
- Confirm image usage rights and replace external image references with approved owned assets where needed.
- Configure the dedicated Vercel project, verify domain DNS and HTTPS, and run production smoke tests.
- Add a secure, approved application workflow if online job applications are required.
