![Salvador · Full-stack developer and security researcher in Mexico. Pixel art of Puebla at dusk.](assets/puebla.png)

I build **web and mobile apps** for businesses in Mexico. My projects range from offline tools for delivery drivers to interactive **3D** catalogs. I study Cybersecurity Engineering at **BUAP** and research application security through **HackerOne**.

[Work](#selected-work) · [Skills](#skills) · [HackerOne](#security-research) · [Credentials](#credentials)

## Selected work

![Four projects. RYCSA and Bravo Barber Club on the left, Dame un Dulce in the middle and Plasma Ideas on the right.](assets/projects.png)

<sub>Dame un Dulce and Plasma Ideas are shown with demo data.</sub>

<details>
<summary><strong>RYCSA</strong> &nbsp;·&nbsp; Interactive 3D catalog for an industrial manufacturer</summary>

I built a web catalog for a manufacturer of delivery truck parts in Ciudad Sahagún. The collection spans **66 parts and variants**. Buyers can turn a part around, compare finishes and see details that are easy to miss in a single photo.

[![RYCSA’s public home page showing the factory and a delivery truck.](assets/rycsa-plant.jpg)](https://rycsa.slvjd.uk/)

[Visit RYCSA ↗](https://rycsa.slvjd.uk/)

</details>

<details>
<summary><strong>Dame un Dulce</strong> &nbsp;·&nbsp; Offline sales and deliveries for neighborhood stores</summary>

I built this app for drivers who supply candy to neighborhood stores. A driver can check the day’s sales, see what still needs to go out and keep working on streets with poor reception.

I put store search and QR scanning side by side, just below the brand’s little red van.

<p align="center"><img width="310" src="assets/dame-un-dulce.webp" alt="Dame un Dulce showing a sample route, sales and collections."></p>

</details>

<details>
<summary><strong>Plasma Ideas</strong> &nbsp;·&nbsp; A shared calendar for a portrait studio</summary>

A photographer’s day includes both the people arriving for portraits and the clients waiting for finished work. I built an app for iPhone and Android that gives the studio a shared view of both, even when the internet drops out.

The studio’s handwritten wordmark inspired the quieter typography and warm, paper-like colors of the calendar.

<p align="center"><img width="310" src="assets/plasma-ideas.webp" alt="Plasma Ideas showing a sample studio calendar and payment summary."></p>

</details>

<details>
<summary><strong>Bravo Barber Club</strong> &nbsp;·&nbsp; Online booking and a digital loyalty card</summary>

I built a barbershop demo that brings a familiar paper stamp card to the phone. A customer can book the next haircut and check progress toward a reward. I kept the card’s tiger illustration and scissor stamps front and center.

[![Bravo Barber Club customer demo with its illustrated loyalty card.](assets/bravo-card.jpg)](https://slvdiaz.github.io/bravo/)

[Try the demo ↗](https://slvdiaz.github.io/bravo/)

</details>

<details>
<summary><strong>Foro BUAP</strong> &nbsp;·&nbsp; Anonymous conversations for university students</summary>

Some campus questions are easier to ask without a name attached. I built Foro BUAP so students can ask classmates for advice and share their experiences at the university.

[![Foro Anónimo public sign-in page.](assets/foro-login.jpg)](https://foroanom.com/)

[Visit Foro Anónimo ↗](https://foroanom.com/)

</details>

## Skills

I work primarily in **TypeScript, JavaScript and SQL**. I also use **Java** for Android development and **Python** for 3D modeling in Blender.

| What I build | Tools I use |
| --- | --- |
| Responsive websites and dashboards | React, Next.js, Tailwind CSS |
| Mobile apps that work offline | React Native, Expo, SQLite, IndexedDB |
| APIs and location-based services | Node.js, Express, PostgreSQL, PostGIS, Supabase |
| Interactive product viewers and animations | Three.js, WebGL, Blender, GSAP |

**Testing and deployment** · I write browser tests with Playwright, test database behavior under concurrent requests and automate builds with GitHub Actions. I work with Docker and Linux servers.

## Security research

I’ve submitted **54 reports through HackerOne** across web applications, REST and GraphQL APIs, Android apps, SDKs and developer tools.

**Can one user see or change another user’s data?** I use accounts I control to test that question across roles and sessions. In mobile research, I document what changes on the device and check whether the service behaves differently as a result.

### Identity, access and business logic

- **Authentication and sessions** — Sign-in and recovery responses, account enumeration, anonymous sessions, external account linking and one-time code limits.
- **Authorization** — Object-level access control (BOLA/IDOR), read and write permissions across accounts, service identity, developer features and administrative interfaces.
- **Business logic and abuse prevention** — Rescheduling, revocation, reservation tracking, mass assignment, state changes, automated sign-in and bot protection.

### Web, APIs and privacy

- **REST and GraphQL** — Unauthenticated queries, schema hints, API error messages, differences between client and server permissions, and access to test records.
- **Browser security** — Cross-site scripting (XSS), uploaded SVG content, cross-origin resource sharing (CORS) and trust between origins in embedded messaging.
- **Data exposure** — User directories, contact information, file listings and metadata, public client configuration, location data and telemetry.

### Android and SDKs

- **App navigation** — Deep links, redirects between Android components, WebView behavior, trusted domains, test environments and update discovery.
- **SDK configuration and integrity** — Embedded credentials, signing material, SDK responses, installation records, local integrity checks and tamper protection.
- **Identity verification** — Liveness checks, virtual video sources and references to models in client resources. I distinguish local feedback from the outcome of the full verification process.

### Infrastructure and software components

- **Cloud and automation** — Temporary credentials, permission scope, credential revocation and race conditions in build caches.
- **DNS and email** — Domain ownership checks, email verification and potential subdomain takeover.
- **Frameworks and libraries** — Deserialization, parser defenses against prototype pollution, legacy settings and potential server-side request forgery (SSRF) in download features.

I keep private programs anonymous and leave sensitive evidence and reproduction steps in the original reports.

## Credentials

- [AWS Academy Graduate – Cloud Architecting – Training Badge](https://www.credly.com/badges/372a13bd-75e5-4e8b-831a-71e3e536293d/linked_in_profile) · Amazon Web Services · December 2026
- **Qualys Certified Specialist — Qualys TotalAppSec** · November 2026 – November 2028
