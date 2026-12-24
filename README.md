# Salvador

**Full-Stack Developer & Security Researcher** · Puebla, Mexico

I build web and mobile apps for local businesses and research application security through **HackerOne**. I’m studying Cybersecurity Engineering at **Benemérita Universidad Autónoma de Puebla (BUAP)**.

My main languages are **TypeScript, JavaScript, and SQL**. I also use **Java** for Android integration and **Python** to generate 3D models in Blender.

## Technical skills

| Area | What I can do |
| --- | --- |
| **Web** | Build responsive sites, product catalogs, and admin dashboards with **React, Next.js, and Tailwind CSS**. |
| **Mobile** | Build Android and iOS apps with **React Native and Expo**, including QR scanning, secure storage, and file sharing. |
| **APIs** | Develop REST APIs with **Node.js and Express** and write server-side functions with **Supabase and Deno**. |
| **Data** | Design **PostgreSQL** schemas, transactions, and row-level security policies. Build map searches with **PostGIS**. |
| **Offline sync** | Store changes in **SQLite or IndexedDB** and handle conflicts when devices reconnect. |
| **Security** | Test authentication, sessions, and access control in web apps, **REST and GraphQL APIs**, and Android SDKs. |
| **3D graphics** | Build interactive product viewers and animated scenes with **Three.js, WebGL, React Three Fiber, and GSAP**. |
| **Testing** | Test browser flows with **Playwright** and automate database, concurrency, and recovery tests with **Docker and GitHub Actions**. |
| **Servers** | Configure **Ubuntu Server** on Azure virtual machines, including SSH, user groups, and file permissions. |

## Featured projects

### Dicon

*Local business directory · In development*

I’m building a directory where people can find nearby businesses, check hours, and contact a branch. My work spans **PostGIS** search, the **Next.js** admin panel, and the rules that determine who can manage a listing.

<details>
<summary>Search, authorization, and concurrency tests</summary>

- **Search.** I use PostGIS to find branches within a radius or the visible map area. The directory also accounts for each branch’s regular hours and exceptions.
- **Ownership.** A business owner’s permissions can change while a transfer awaits approval. The database rechecks both parties in the same transaction before changing ownership.
- **Testing.** I use concurrent database sessions to test competing updates and GitHub Actions to exercise migrations and recovery.
- **Progress.** The admin panel connects to a local Supabase environment. The customer and business owner apps have separate Expo workspaces and are still in early development.

</details>

### RYCSA

*Industrial 3D catalog*

I built a searchable catalog in **React** with a **Three.js** viewer for 66 industrial parts and variants. Buyers can filter the catalog, rotate the selected part, and request a quote for that exact version.

<details>
<summary>Model loading, lighting, and WebGL fallback</summary>

Each listing pairs a product photo with a GLB model. The detail view loads the interactive viewer on demand, frames the part, and uses HDR lighting to show its surface. The photo stays available when the browser can’t start WebGL.

I also built an animated factory scene with a delivery truck. It respects the visitor’s reduced-motion preference.

</details>

### Dame un Dulce

*Offline delivery and collections · Android and web*

Drivers scan store QR codes, record deliveries, and collect partial payments offline. I built the app with **SQLite** on Android and **IndexedDB** on the web so every device can keep a local copy of the route.

<details>
<summary>Payment conflicts, daily totals, and backups</summary>

- **Conflicting payments.** If two offline payments together exceed the outstanding balance, the second one to sync goes to review. It stays out of the cash total until someone reconciles it.
- **Daily close.** A sale made on Monday and paid on Tuesday counts toward Monday’s sales and Tuesday’s cash receipts. The app calculates amounts in cents and preserves the original sale price.
- **Field reports.** Drivers can generate PDF receipts and export an Excel workbook with separate sheets for the daily summary, visits, payments, and balances.
- **Local storage.** The Android app uses Android Keystore to protect device credentials. Staff can pair devices by QR code and restore encrypted backups.

</details>

### Foro BUAP

*Anonymous university forum*

I used **Next.js and Supabase Auth** to separate student verification from forum participation. Students verify their university email, then post and reply in public or private communities through an anonymous session.

<details>
<summary>Session validation and private discussions</summary>

The server exchanges a verified login for an anonymous session stored in an HTTP-only cookie. It checks the session on protected routes and applies posting limits to the anonymous session. Database functions handle access to private discussions.

</details>

### Plasma Ideas

*Offline studio management · Android and iPhone*

I built a shared calendar and payment tracker for a portrait studio with one shooting space. Staff can book sessions and record deposits offline. When phones sync through **Supabase**, the app flags overlapping reservations so staff can reschedule.

<details>
<summary>Booking conflicts, payment history, and device access</summary>

- **Concurrent edits.** When two people edit the same record, staff can compare both versions and reconcile missing payments before discarding either version.
- **Delivery and collections.** A delivered session stays in the collections list until the client pays in full. Daily reports distinguish sessions held that day from payments collected that day.
- **Client records.** Staff can scan a client’s QR code, share a PDF receipt, and archive a client without losing session or payment history. The app tracks delivery status without storing the photos.
- **Device access.** Each phone has a local PIN. One-time invitations link new devices, and revocation blocks future syncs. The app supports encrypted backups and Excel exports.
- **Platforms.** Android bundles the interface in a standalone WebView app. The iPhone app uses React Native and Expo. Both keep the schedule in SQLite and sync with Supabase.

</details>

### Bravo Barber Club

*Appointments and digital loyalty · Demo*

My **Express API** connects appointment scheduling and a loyalty card to one customer account. Customers can tap an NFC tag or scan a QR code to book a service and see how close they are to a free haircut.

<details>
<summary>Loyalty rules, walk-ins, and administration</summary>

- **Appointments.** Staff confirm a paid visit to award a stamp. Booking, cancelling, or missing an appointment earns no credit.
- **Walk-ins.** A customer can present a short-lived, single-use QR code. Staff confirm the customer before recording the visit or redeeming a reward.
- **Administration.** The dashboard tracks revenue, appointments, and rewards. The same Express API can run with PGlite locally or PostgreSQL on Supabase.

</details>

<details>
<summary><strong>Other projects</strong></summary>

- **Remodelaciones Díaz** · I used Python in Blender to generate wall and ceiling models, then animated their assembly in the browser with Three.js and GSAP.
- **Archivo** · A browser game that teaches role-based and attribute-based access control through six interactive decisions.
- **Commercial websites** · I built sites for PlasticFacial, Miland Steel Solutions, Plasma Ideas, and Dame un Dulce.

</details>

## Security research

**HackerOne** · 54 reports submitted · USD 2,800 in rewards and bonuses

When I investigate an authorization issue, I use accounts I control to check what each account can read or change. I document the observed behavior, the impact I can demonstrate, and any assumptions that still need verification.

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

## Credentials

- **[AWS Academy Graduate - Cloud Architecting - Training Badge](https://www.credly.com/badges/372a13bd-75e5-4e8b-831a-71e3e536293d/linked_in_profile)**  
  Amazon Web Services (AWS) · Issued December 2026
- **Qualys Certified Specialist — Qualys TotalAppSec**  
  Qualys · November 2026 – November 2028 · Credential ID `80cad19c-658e-4777-aeb0-052fd378c71a`
