![Salvador · Software Developer and Security Researcher](assets/header.svg)

<p align="center">
  <a href="#featured-projects">Projects</a> ·
  <a href="#security-research">Research</a> ·
  <a href="#toolbox">Tools</a> ·
  <a href="#credentials">Credentials</a>
</p>

I study **Cybersecurity Engineering at BUAP** in Puebla, Mexico. I build web and mobile apps for local businesses and research application security through **HackerOne**.

A delivery route and a photography studio gave me the same engineering problem. When two phones work offline, how do you bring their records back together without losing a payment or double-booking a session?

## Featured projects

### <img src="assets/dicon.svg" width="32" height="32" align="middle" alt=""> &nbsp; Dicon

**Local business discovery · In development**

I’m building a directory where people can find nearby businesses on a map, check opening hours, and contact the right branch. My current focus is the backend and the web admin panel.

<details>
<summary><strong>Map search and ownership checks</strong></summary>

- **Search.** PostgreSQL and PostGIS handle location, distance, and map bounds. The directory also accounts for each branch’s regular hours and exceptions.
- **Ownership.** A business owner’s permissions can change while a transfer awaits approval. The database rechecks both parties in the same transaction before changing ownership.
- **Testing.** I use concurrent database sessions to test competing updates and GitHub Actions to exercise migrations and recovery.
- **Progress.** The admin panel connects to a local Supabase environment. The customer and business owner apps have separate Expo workspaces and are still in early development.

`TypeScript` `Next.js` `React Native` `Expo` `Supabase` `PostGIS` `GitHub Actions`

</details>

### <img src="assets/rycsa.svg" width="32" height="32" align="middle" alt=""> &nbsp; RYCSA

**3D catalog · Industrial parts**

I built a catalog of **66 industrial parts and variants**. Buyers can filter by product family, rotate a part in the browser, and request a quote for the exact variant on screen.

<details>
<summary><strong>Inside the 3D viewer</strong></summary>

Each listing pairs a product photo with a GLB model. The detail view loads the interactive viewer on demand, frames the part, and uses HDR lighting to show its surface. The photo stays available when the browser can’t start WebGL.

I also built an animated factory scene with a delivery truck. It respects the visitor’s reduced-motion preference.

`React` `Three.js` `WebGL` `GLTF` `Vite`

</details>

### <img src="assets/route.svg" width="32" height="32" align="middle" alt=""> &nbsp; Dame un Dulce

**Offline delivery · Android and web**

Drivers scan a store’s QR code, record deliveries and sales, and collect partial payments without a signal. Each phone keeps a local copy of the route. When devices sync, the app flags payments that would put a store over its balance.

<details>
<summary><strong>Payment conflicts and daily totals</strong></summary>

- **Conflicting payments.** If two offline payments together exceed the outstanding balance, the second one to sync goes to review. It stays out of the cash total until someone reconciles it.
- **Daily close.** A sale made on Monday and paid on Tuesday counts toward Monday’s sales and Tuesday’s cash receipts. The app calculates amounts in cents and preserves the original sale price.
- **Field reports.** Drivers can generate PDF receipts and export an Excel workbook with separate sheets for the daily summary, visits, payments, and balances.
- **Local storage.** The Android app uses SQLite and Android Keystore. The installable web app uses IndexedDB. Staff can pair devices by QR code and restore encrypted backups.

`React` `TypeScript` `Java` `Android WebView` `SQLite` `IndexedDB` `Supabase`

</details>

### <img src="assets/forum.svg" width="32" height="32" align="middle" alt=""> &nbsp; Foro BUAP

**Anonymous university forum · Privacy and access control**

How do you verify that someone belongs to a university while keeping their email separate from their posts? I built a forum where students verify their institutional email, then use an anonymous session to join discussions in public and private communities.

<details>
<summary><strong>Session and access controls</strong></summary>

The server exchanges a verified login for an anonymous session stored in an HTTP-only cookie. It checks the session on protected routes and applies posting limits to the anonymous session. Database functions handle access to private discussions.

Students can start threads, reply to individual comments, and create communities with their own rules.

`Next.js` `TypeScript` `Supabase Auth` `PostgreSQL` `Tailwind CSS`

</details>

### <img src="assets/plasma.svg" width="32" height="32" align="middle" alt=""> &nbsp; Plasma Ideas

**Studio management · Android and iPhone**

I built a shared schedule for a portrait photography studio. Staff can book sessions offline, record deposits, and track editing and delivery across phones. With **one shooting space**, the studio needs to know when two phones have booked the same slot.

<details>
<summary><strong>Offline bookings and payment history</strong></summary>

- **Scheduling.** Staff can book sessions offline. If two phones reserve overlapping times, the app flags the conflict during sync so the team can reschedule.
- **Concurrent edits.** When two people edit the same record, staff can compare both versions and reconcile missing payments before discarding either version.
- **Delivery and collections.** A delivered session stays in the collections list until the client pays in full. Daily reports distinguish sessions held that day from payments collected that day.
- **Client records.** Staff can scan a client’s QR code, share a PDF receipt, and archive a client without losing session or payment history. The app tracks delivery status without storing the photos.
- **Device access.** Each phone has a local PIN. One-time invitations link new devices, and revocation blocks future syncs. The app supports encrypted backups and Excel exports.
- **Platforms.** Android bundles the interface in a standalone WebView app. The iPhone app uses React Native and Expo. Both use local SQLite storage and sync with Supabase.

`React` `TypeScript` `React Native` `Expo` `Android WebView` `SQLite` `Supabase`

</details>

### <img src="assets/bravo.svg" width="32" height="32" align="middle" alt=""> &nbsp; Bravo Barber Club

**Bookings and loyalty · Demo**

I built a booking system and loyalty card that share one customer account. Clients can open either flow through NFC or QR, book a service, and track their progress toward a free haircut.

<details>
<summary><strong>Visits, stamps, and rewards</strong></summary>

- **Appointments.** Staff confirm a paid visit to award a stamp. Booking, cancelling, or missing an appointment earns no credit.
- **Walk-ins.** A customer can present a short-lived, single-use QR code. Staff confirm the customer before recording the visit or redeeming a reward.
- **Administration.** The dashboard tracks revenue, appointments, and rewards. The same Express API can run with PGlite locally or PostgreSQL on Supabase.

`React` `Node.js` `Express` `PostgreSQL` `PGlite` `Playwright`

</details>

## Security research

**HackerOne** &nbsp; · &nbsp; **54 reports submitted** &nbsp; · &nbsp; **USD 2,800 in rewards and bonuses**

I study access control, authentication, and data exposure in web apps, REST and GraphQL APIs, and Android SDKs. When testing authorization, I use controlled accounts to distinguish what a client displays from what the server actually allows.

| Selected reports | Outcome |
| --- | --- |
| Broken object-level authorization across accounts | Triaged · Medium |
| Unintended exposure of a user directory | Resolved · Low |
| Unauthenticated access to sample data through GraphQL | Resolved · Medium |
| Sensitive configuration material exposed in a mobile SDK | Triaged · Medium |

<details>
<summary><strong>Reporting context and other research areas</strong></summary>

As of December 2026, the 54 submissions include reports marked Duplicate, Informative, and N/A. The total includes courtesy payments and bonuses for report quality and responsible testing. The outcomes above refer to my own submissions.

I’ve also investigated account recovery, session handling, XSS, CSRF, CORS, Android WebView behavior, and anti-abuse controls. I’ve participated in university Jeopardy-style capture-the-flag competitions.

</details>

## Toolbox

| Area | Technologies |
| --- | --- |
| Languages | TypeScript, JavaScript, SQL, Python, Java |
| Web and mobile | React, Next.js, React Native, Expo, Tailwind CSS, Vite |
| Backend and data | Node.js, Express, Deno, Supabase, PostgreSQL, PostGIS, SQLite |
| Graphics | Three.js, React Three Fiber, WebGL, Blender, GSAP, Framer Motion |
| Tests and infrastructure | Playwright, GitHub Actions, Docker, Linux, Azure |

<details>
<summary><strong>Other projects</strong></summary>

- **Remodelaciones Díaz** · I used Python in Blender to generate wall and ceiling models, then animated their assembly in the browser with Three.js and GSAP.
- **Archivo** · A browser game that teaches role-based and attribute-based access control through six interactive decisions.
- **Commercial websites** · I built sites for PlasticFacial, Miland Steel Solutions, Plasma Ideas, and Dame un Dulce.

</details>

## Credentials

- **[AWS Academy Graduate - Cloud Architecting - Training Badge](https://www.credly.com/badges/372a13bd-75e5-4e8b-831a-71e3e536293d/linked_in_profile)**  
  Amazon Web Services (AWS) · Issued December 2026
- **Qualys Certified Specialist — Qualys TotalAppSec**  
  Qualys · November 2026 – November 2028 · Credential ID `80cad19c-658e-4777-aeb0-052fd378c71a`
