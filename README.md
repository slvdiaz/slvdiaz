# Salvador

**Full-Stack Developer & Security Researcher**  
Puebla, Mexico · Cybersecurity Engineering student at BUAP

[Projects](#selected-projects) · [HackerOne](#security-research) · [Skills](#technical-skills) · [Credentials](#credentials)

I build web and mobile software for local businesses in Mexico. My work includes an offline delivery app, a shared calendar for a photography studio, and a 3D catalog for an industrial manufacturer.

I work mostly in **TypeScript, JavaScript, and SQL**. I use React and React Native for interfaces, Node.js for APIs, and PostgreSQL for the rules that keep data consistent across users and devices.

I also investigate web, API, and Android security through **HackerOne**. My research shapes how I build software, especially where one person’s actions can affect someone else’s account.

## Selected projects

### Dicon

**Local business directory** · In development

I’m building Dicon to help people find nearby businesses in Tepeapulco and Ciudad Sahagún, Hidalgo. The name comes from *“ya di con…”*, a Mexican Spanish way of saying *“I found it.”*

I’m currently working on geospatial search, business verification, and the admin panel. When a listing changes hands, the database checks both parties’ permissions again at approval time. I test that behavior with concurrent database sessions.

`Next.js` `TypeScript` `PostgreSQL` `PostGIS` `Supabase`

### RYCSA

**Industrial catalog and 3D product viewer**

I built a searchable catalog of **66 industrial parts and variants**. Buyers can rotate a model, inspect its components, and request a quote for the exact variant on screen. The viewer loads on demand and keeps a product photo available on devices without WebGL.

`React` `Three.js` `WebGL` `glTF` `Vite`

### Dame un Dulce

**Offline sales and delivery management** · Android and web

Drivers scan a store’s QR code, record deliveries, collect partial payments, and issue PDF receipts without a signal. Each device keeps its own copy of the route.

I designed the daily close to separate sales from cash received. A payment collected today for yesterday’s sale goes into today’s cash total. If two phones record more than a store owes, the conflicting payment stays out of the total until someone reviews it.

`React` `TypeScript` `Java` `SQLite` `IndexedDB` `Supabase`

### Foro BUAP

**Anonymous university forum**

I built a forum where students verify their institutional email and participate through an anonymous session. The server checks that session on protected routes, applies posting limits, and verifies access to private discussions separately.

`Next.js` `TypeScript` `Supabase Auth` `PostgreSQL`

### Plasma Ideas

**Photography studio management** · Android and iPhone

I built a shared calendar that tracks a portrait session from the first deposit through editing, delivery, and final payment. Staff can keep working offline. When two phones book the studio for overlapping times, the app flags both reservations during sync.

Staff can compare conflicting edits, reconcile payments, and recover client records from encrypted backups. Delivering a session leaves any unpaid balance visible until the client settles it.

`React Native` `Expo` `Android WebView` `SQLite` `Supabase`

### Bravo Barber Club

**Appointment booking and digital loyalty** · Demo

I connected appointment scheduling and loyalty rewards in a single customer account. Customers can book through an NFC tag or QR code. Staff confirm paid visits, scan temporary codes for walk-ins, and manage rewards from the same dashboard.

`React` `Node.js` `Express` `PostgreSQL` `PGlite` `Playwright`

## Security research

**HackerOne** · 54 reports submitted · USD 2,800 in rewards and bonuses

My research focuses on authorization, authentication, and data exposure across web applications, REST and GraphQL APIs, and Android SDKs. I use controlled accounts to verify what each user can actually read or change.

| Selected reports | Status at review |
| --- | --- |
| Broken object-level authorization across accounts | Triaged · Medium |
| Unauthenticated access to sample data through GraphQL | Resolved · Medium |
| Sensitive configuration exposed in a mobile SDK | Triaged · Medium |
| Unintended exposure of a user directory | Resolved · Low |

<sub>December 2026. The submission count includes duplicate, informative, and N/A reports. Compensation includes courtesy payments and bonuses. Program names are private.</sub>

## Technical skills

| Area | Experience |
| --- | --- |
| Web | React, Next.js, Tailwind CSS, responsive interfaces and admin dashboards |
| Mobile | React Native, Expo, Java, Android WebView, QR scanning and secure storage |
| Backend | Node.js, Express, Deno, Supabase Edge Functions and REST API design |
| Databases | PostgreSQL, PostGIS, row-level security, transactions, SQLite and offline sync |
| 3D and animation | Three.js, React Three Fiber, WebGL, GSAP and Blender scripting in Python |
| Testing | Playwright, Node.js tests, SQL assertions, concurrency and recovery testing |
| Infrastructure | Linux, Ubuntu Server, SSH, Azure VMs, Docker and GitHub Actions |

<details>
<summary>Other projects and experience</summary>

- **Remodelaciones Díaz** — I generated wall and ceiling models with Python in Blender, then animated their assembly in the browser with Three.js and GSAP.
- **Archivo** — I built a browser game that teaches role-based and attribute-based access control through six decisions about who can read or change a record.
- **Commercial websites** — I developed sites for PlasticFacial, Miland Steel Solutions, Plasma Ideas, and Dame un Dulce.
- **CTFs** — I’ve competed in university Jeopardy-style cybersecurity events.

</details>

## Credentials

- **[AWS Academy Graduate - Cloud Architecting - Training Badge](https://www.credly.com/badges/372a13bd-75e5-4e8b-831a-71e3e536293d/linked_in_profile)**  
  Amazon Web Services (AWS) · Issued December 2026
- **Qualys Certified Specialist — Qualys TotalAppSec**  
  Qualys · November 2026 – November 2028 · Credential ID `80cad19c-658e-4777-aeb0-052fd378c71a`
