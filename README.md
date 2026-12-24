# Salvador

**Full-stack developer & security researcher**

I build offline-first mobile apps, interactive 3D catalogs, and backend systems. I study Cybersecurity Engineering at **BUAP** in Puebla, Mexico, and research web, API, and Android security through **HackerOne**.

I work mainly in **TypeScript, JavaScript, and SQL**, with React, React Native, Node.js, and PostgreSQL.

**This README doubles as a test suite.** [Run six examples](#run-the-cases) with Node.js, change a value in the table, and see which tests fail.

## 01 / Why does the blue mark lap the orange ball?

![An animated bearing. The inner race turns at 120 rpm, the outer race is fixed, and the orange ball orbits at 40 rpm.](diagrams/bearing.svg)

**RYCSA · Interactive 3D**  
I built a catalog with **66 industrial parts and variants**. A buyer can filter by product family, rotate the selected model, and request a quote for that exact part. The viewer loads on demand and falls back to a photo if WebGL is unavailable.

The bearing above is a separate motion study for this profile, built entirely in SVG. Watch the blue mark complete three turns while the orange ball makes one trip around the center.

<details>
<summary><strong>Why 40 rpm? And what do the black dots show?</strong></summary>

The inner and outer contact radii are 20 mm and 40 mm. Each ball’s center travels on a circle of radius 30 mm. With no slipping, the outer contact point is stationary and the inner contact moves with the inner ring. The center moves at the average of those two surface speeds.

The orbital rate is **120 × 20 ÷ (20 + 40) = 40 rpm**. Each black dot tracks a ball’s own spin, 120 rpm in the opposite direction. The SVG slows everything down by a factor of ten and respects reduced-motion settings.

[Read the SVG source](diagrams/bearing.svg) · The catalog itself uses React, Three.js, GLB models, HDR lighting, and WebGL.

</details>

## 02 / How can two phones collect 120 pesos on a 100-peso bill?

**Dame un Dulce · Offline delivery and collections**  
Both drivers saw the same balance before losing signal. One recorded 70 pesos and the other recorded 50. Both entries made sense on their own. How much should the app count when the 70 arrives first?

<details>
<summary><strong>See what goes into the daily cash total</strong></summary>

The first 70 leaves a balance of 30. The second entry exceeds that balance, so the app keeps the full 50 available for review and out of the confirmed cash total. Reverse the order and the 50 is counted first. A person reconciles the actual payments.

I built local storage with **SQLite on Android** and **IndexedDB on the web**. Drivers scan a store’s QR code, record sales and deliveries, and generate PDF receipts. Excel reports separate the date of a sale from the day the money came in.

The Android edition packages the React interface in a Java WebView and uses Android Keystore for device credentials. Linked devices sync through Supabase and can export encrypted backups.

</details>

## 03 / Two phones book the same studio offline

**Plasma Ideas · Android and iPhone**  
A portrait session starts at 10:00 and lasts an hour. On another phone, a second booking starts at 10:30. Comparing start times alone would miss the collision.

<details>
<summary><strong>How the studio reconciles bookings and payments</strong></summary>

The two sessions overlap by **30 minutes**. During sync, the app flags the conflict so staff can reschedule. When two people edit the same client record, they can compare both versions and reconcile missing payments before discarding either copy.

I separated the state of the job from the state of the bill. A photographer can mark a session as delivered on Friday and still see the unpaid balance on Saturday. The daily close lists sessions held and money collected separately.

Both editions keep a local schedule in **SQLite** and sync with **Supabase**. Android uses a standalone WebView app. The iPhone version uses **React Native and Expo**. I integrated client QR codes, one-time device invitations, PDF receipts, encrypted backups, and device revocation. Revocation blocks future syncs while previously downloaded records can remain on the phone.

</details>

## 04 / A transfer was valid yesterday. Can it go through today?

**Dicon · Local business discovery · In development**  
I’m building a directory where people can find nearby businesses and contact a branch. One of the hardest parts is deciding who can take ownership of a listing when permissions change halfway through a request.

<details>
<summary><strong>What happens if the original owner loses access?</strong></summary>

Approval stops. The approval function locks the relevant ownership record and rechecks both parties inside the **PostgreSQL transaction** that would transfer ownership. A failed check leaves the request and existing memberships intact.

I use separate database sessions to test competing changes. Other work includes **PostGIS** searches by radius and map bounds, branch-specific opening hours, row-level security, migration tests, and isolated restore checks with Docker and GitHub Actions.

The **Next.js** admin panel connects to a local Supabase environment. The customer and business apps have separate **Expo** workspaces and are in early development.

</details>

## 05 / Can a verified student still be anonymous?

**Foro BUAP · University discussion platform**  
Students verify their institutional email, then use an anonymous session to publish threads and replies. A valid anonymous session alone doesn’t grant access to a private community.

<details>
<summary><strong>Where identity ends and authorization begins</strong></summary>

**Supabase Auth** verifies the email. The **Next.js** server exchanges the verified login for an anonymous session and stores its token in an HttpOnly cookie. Protected routes validate the session, posting limits apply to that session, and database functions check access to private discussions.

This separates the email used to sign in from the identity shown on posts. It makes no guarantee about anonymity across external providers or infrastructure logs.

</details>

## 06 / When does a haircut earn a stamp?

**Bravo Barber Club · Booking and loyalty demo**  
A client can tap an NFC tag or scan a QR code to book an appointment and open their loyalty card. There’s a difference between reserving a chair and paying for a haircut.

<details>
<summary><strong>How a visit becomes a reward</strong></summary>

Staff confirm a paid visit before a stamp is added. A cancellation or no-show earns nothing. With nine stamps on a ten-stamp card, a paid visit unlocks the reward. A walk-in can present a temporary, single-use QR code instead of a booking.

I built the API with **Node.js, Express, and Zod**. It runs locally with **PGlite** or against PostgreSQL on Supabase. Automated tests cover booking changes, shared accounts, loyalty rules, and mobile browser flows.

</details>

## Run the cases

These are small, independent models of the rules above. [examples.test.mjs](examples.test.mjs) reads the inputs and expected results directly from this table. All data is fictional.

| Case | Input | Expected |
| --- | --- | --- |
| Orbit | 20 mm inner, 40 mm outer, 120 rpm | 40 rpm |
| Payments | 100 MXN due, 70 then 50 | 70 counted, 50 pending |
| Studio | 10:00–11:00 and 10:30–11:30 | 30 min overlap |
| Transfer | Owner restricted, recipient active | Blocked |
| Forum | Valid session, private group, no access | Denied |
| Loyalty | 9 stamps, paid visit, goal 10 | Reward ready |

<details>
<summary><strong>Run locally with Node.js 22+ and Git</strong></summary>

```sh
git clone https://github.com/slvdiaz/slvdiaz.git
cd slvdiaz
node --test examples.test.mjs
```

Try changing the second booking to **11:00–12:00** in your local README. Run the tests again. The studio test will report **0 min overlap**. Update its expected result and rerun.

The runner reads the table as plain text. It uses only Node’s standard library, needs no credentials, and makes no network calls. These examples illustrate individual decisions. They don’t run the private applications or their production test suites.

</details>

## Security research

**HackerOne** · 54 reports submitted · USD 2,800 in rewards and bonuses

I’m interested in the difference between what an interface shows and what the server actually allows. When I investigate an authorization issue, I use accounts I control to establish what each account can read or change and document the impact I can reproduce.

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

## Tools I use

| Area | Tools and experience |
| --- | --- |
| Web | TypeScript, JavaScript, React, Next.js, Tailwind CSS, Vite |
| Mobile | React Native, Expo, Java, Android WebView, camera and file integration |
| Backend | Node.js, Express, Deno, Supabase Edge Functions, REST APIs |
| Data | SQL, PostgreSQL, PostGIS, SQLite, IndexedDB, transactions and row-level security |
| 3D | Three.js, React Three Fiber, WebGL, Blender, Python, GSAP |
| Testing and systems | Playwright, GitHub Actions, Docker, Ubuntu Server, SSH, Azure VMs |

<details>
<summary><strong>More work in graphics, education, and web development</strong></summary>

- **Remodelaciones Díaz** · I generated wall and ceiling models with Python in Blender, then animated their assembly in the browser with Three.js and GSAP.
- **Archivo** · I built a game around six access decisions to teach role-based and attribute-based access control.
- **Commercial websites** · I developed sites for PlasticFacial, Miland Steel Solutions, Plasma Ideas, and Dame un Dulce.

</details>

## Credentials

- **[AWS Academy Graduate - Cloud Architecting - Training Badge](https://www.credly.com/badges/372a13bd-75e5-4e8b-831a-71e3e536293d/linked_in_profile)**  
  Amazon Web Services (AWS) · Issued December 2026
- **Qualys Certified Specialist — Qualys TotalAppSec**  
  Qualys · November 2026 – November 2028 · Credential ID `80cad19c-658e-4777-aeb0-052fd378c71a`
