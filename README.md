# Salvador

**Software Developer & Security Researcher** · Puebla, Mexico

I study Cybersecurity Engineering at **Benemérita Universidad Autónoma de Puebla (BUAP)**. I build web and mobile software for local businesses and research application security through HackerOne.

Two of my favorite problems so far have been reconciling payments recorded on different phones without a signal and verifying student access to a forum while keeping identities separate from posts.

[Projects](#selected-projects) · [Security research](#security-research) · [Tools](#tools) · [Credentials](#credentials)

## Selected projects

### Dicon · Local business discovery

I’m building a directory where people can find nearby businesses and contact them directly. The monorepo contains a shared backend, a web administration panel, and separate Expo apps for customers and business owners.

My current focus is the backend and admin integration. One problem I’ve worked on is how to handle a business ownership transfer when someone’s permissions change between the request and its approval. The database rechecks both parties inside the transaction, and concurrency tests cover competing updates.

<sub>In development · The admin panel connects to a local backend. Both mobile apps are in early development.</sub>

`TypeScript` `Next.js` `React Native` `Expo` `Supabase` `PostgreSQL` `PostGIS`

### Dame un Dulce · Offline delivery and collections

Drivers scan a store’s QR code, record deliveries and sales, and collect full or partial payments. Each device keeps a local copy of the route so work can continue without a signal.

When devices sync, a payment that would exceed the outstanding balance goes to review and stays out of the cash total. The daily report also separates the date of a sale from the date the money came in. Drivers can generate PDF receipts and Excel reports on the device.

`React` `TypeScript` `Java` `Android WebView` `SQLite` `IndexedDB` `Supabase`

### Foro BUAP · Anonymous university forum

Students verify their institutional email, then participate in public or private communities through an anonymous session. I built the session exchange, server-side access checks, and posting limits alongside discussion threads and nested replies.

`Next.js` `TypeScript` `Supabase Auth` `PostgreSQL`

### Carnitas Ámbar · Restaurant ordering demo

Guests open a table-specific menu by QR code or NFC, customize an order, and track its progress. Kitchen staff manage preparation, delivery, and item availability. The demo supports eight tables and keeps payment outside the app.

[Source code](https://github.com/slvdiaz/carnitas-ambar) · [Try the menu](https://slvdiaz.github.io/carnitas-ambar/?mesa=1)

`React` `JavaScript` `Astryx` `Supabase` `PostgreSQL`

<details>
<summary><strong>More projects · Mobile apps, business software, and interactive 3D</strong></summary>

| Project | What I built |
| --- | --- |
| **Bravo Barber Club** | A booking and loyalty demo where completing a paid appointment earns a stamp. Staff can also scan a temporary QR code for walk-ins. Built with React, Express, and PostgreSQL. |
| **Plasma Ideas** | An iOS app for a photography studio to schedule sessions, track balances, and manage deliveries across devices. Built with Expo, React Native, and SQLite. |
| **RYCSA** | A searchable industrial catalog with 66 product and variant entries. Customers can rotate 3D models and request a quote for the selected part. Built with Three.js and WebGL. |
| **Remodelaciones Díaz** | An interactive view of how walls and ceilings fit together. I generated the models with Python in Blender and animated the assemblies with Three.js and GSAP. |
| **Archivo** | A browser game that teaches role-based and attribute-based access control through six decisions about who can access or change a record. |

I’ve also built commercial websites for PlasticFacial, Miland Steel Solutions, Plasma Ideas, and Dame un Dulce. Most of my business projects are in private repositories.

</details>

## Security research

**HackerOne** · **54 reports submitted** · **USD 2,800 in rewards and bonuses**

I research access control, authentication, and data exposure in web applications, REST and GraphQL APIs, and Android SDKs. I use controlled test accounts to check what a user can actually read or change, then document the impact and the limits of the evidence.

| Selected reports | Outcome |
| --- | --- |
| Broken object-level authorization across accounts | Triaged · Medium |
| Unintended exposure of a user directory | Resolved · Low |
| Unauthenticated access to sample data through GraphQL | Resolved · Medium |
| Sensitive configuration material exposed in a mobile SDK | Triaged · Medium |

<sub>As of December 2026. The count includes reports marked Duplicate, Informative, and N/A. The total includes courtesy payments and bonuses for report quality and responsible testing. Program names and reproduction details are omitted.</sub>

<details>
<summary><strong>Other research areas and CTFs</strong></summary>

I’ve investigated session handling, account recovery, cross-origin behavior, XSS, CSRF, Android WebView interactions, and anti-abuse controls. I’ve also participated in university Jeopardy-style capture-the-flag competitions.

</details>

## Tools

| Area | Technologies |
| --- | --- |
| Languages | TypeScript, JavaScript, SQL, Python, Java |
| Web and mobile | React, Next.js, React Native, Expo, Tailwind CSS, Vite |
| Backend and data | Node.js, Express, Deno, Supabase, PostgreSQL, PostGIS, SQLite |
| Interactive graphics | Three.js, React Three Fiber, WebGL, Blender, GSAP, Framer Motion |
| Testing and infrastructure | Playwright, GitHub Actions, Docker, Linux, Ubuntu Server, Azure |

## Credentials

- **[AWS Academy Graduate - Cloud Architecting - Training Badge](https://www.credly.com/badges/372a13bd-75e5-4e8b-831a-71e3e536293d/linked_in_profile)**  
  Amazon Web Services (AWS) · Issued December 2026
- **Qualys Certified Specialist — Qualys TotalAppSec**  
  Qualys · November 2026 – November 2028 · Credential ID `80cad19c-658e-4777-aeb0-052fd378c71a`
