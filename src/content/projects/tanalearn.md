---
title: TanaLearn
slug: tanalearn
summary: "TanaLearn is a private, invite-only learning and opportunities platform for the Sauti Youth Network in Tana River County: scholarships, courses, mentorship, chat and video calls, with access decided on the server for every request."
description: "TanaLearn is a private, invite-only digital campus for the Sauti Youth Network in Tana River County, Kenya. Members apply for scholarships, follow courses, find mentors, chat and join video calls, and see announcements and events. Only people on a pre-approved roster can activate an account, and every page and API call checks the person's role on the server. It is a Next.js front end on a modular Express and MongoDB back end, in one Turborepo."
role: Sole developer
stack:
  - Next.js 16
  - React 19
  - TypeScript
  - Tailwind 4
  - Node.js
  - Express
  - MongoDB
  - Socket.IO
  - LiveKit
  - Cloudflare R2
  - Vitest
  - Turborepo
liveUrl: https://tanalearn.vercel.app
image: ../../assets/projects/tanalearn.webp
imageAlt: "Screenshot of the TanaLearn home page: a dark green page headed \"Unlock Your Potential. Zero Barriers.\", with Request Access and Member Login buttons beside a photo of four young people looking at a laptop"
featured: true
order: 2
status: live
kind: web
---

## The problem

In Tana River County, scholarships, courses and mentors often reach young people by word of mouth, so who hears about an opportunity depends on who they know. The Sauti Youth Network wanted to replace that with one place where opportunities are published once, applications can be followed, and people can reach each other safely.

I built TanaLearn for the network, and I serve on its council. The brief was a private campus: open only to people the network has approved, usable on a phone, and manageable by the network's own team, including members, sub-counties and content.

## What I built

TanaLearn gives each kind of user their own dashboard. The member area covers:

- **Scholarships:** members see scholarships matched to their education level, apply, attach documents and follow the status of each application. Admins and executives publish and manage them.
- **Courses and progress:** members follow courses and see their progress on a home page that links to each area.
- **Mentorship:** a member requests a mentor, the mentor accepts or declines, and a session can be booked with a calendar link and a video call.
- **Community:** a feed, announcements and events with an "I'm going" button, plus direct and group chat with online presence.
- **Profile and legal:** members manage their own details and accept the current version of the terms and privacy policy.

Executives, admins and partner institutions get their own dashboards. They manage the member roster, roles, scholarships, courses, events and announcements, and institutions run their own programmes, with printable briefs and attendance sheets. An admin can be limited to one sub-county, and a log records who did what.

Access is by invitation. A person can only activate an account when their phone number or email is already on the roster, and then signs in with a one-time code. The public site is the front door: a home page, sign-in and activation, help and support, community guidelines, and the privacy policy and terms.

## The tech

TanaLearn is a Turborepo with a Next.js front end, an Express and MongoDB back end, and a shared package.

- **Front end:** Next.js 16, React 19, TypeScript and Tailwind 4, with live chat and presence over Socket.IO and video calls through LiveKit.
- **Back end:** Node.js and Express with MongoDB, split into feature modules such as auth, network, opportunities, programmes, messaging, files and calls. An ESLint boundaries rule stops one module from reaching into another's database models, so the structure cannot quietly decay.
- **Shared package:** the interface components, authentication code and network helpers used by TanaLearn and the other apps in the same repository.
- **Files:** documents live in private Cloudflare R2 storage, not behind public links. The file type is detected from the contents, not the file name.
- **Tests:** Vitest covers the back end against an in-memory MongoDB, the shared package and the main front-end screens.

## Key decisions

- **The server decides.** Roles are built from named permissions and checked on the server for every page and API call. The browser hides buttons, but it is never what grants access.
- **Sockets trust the cookie.** A chat connection takes its identity from the verified login cookie, not from the user id the browser sends.
- **Make double clicks harmless.** Unique indexes, plus handling for duplicate-key errors, stop a retry from creating two applications, two enrolments or two open mentor requests.
- **Normalise contacts in one place.** `0712...` and `+254712...` are the same person, so the roster match and the sign-in agree.
- **Ask again when the terms change.** Each person accepts a specific version of the terms and privacy policy, and a new version asks them again.
- **Build links only for known apps.** Calendar links are generated for apps the server allows, so a link cannot be pointed at an arbitrary site.
- **Page the lists.** Member lists come a page at a time, searched and filtered by the server, instead of loading everyone.

## Screenshots

The member and admin areas are invite-only, so these show the public pages of the live site.

![The TanaLearn home page, with the headline "Unlock Your Potential. Zero Barriers."](../../assets/projects/tanalearn.webp)

![The "Who we are" section: a photo of two people at a laptop, a note that the network is invite only, and three feature points for scholarships, mentorship and the private feed](../../assets/projects/tanalearn-who-we-are.webp)

![The "How TanaLearn works" section: four steps from requesting access to learning and connecting, with a switch between new and existing members](../../assets/projects/tanalearn-how-it-works.webp)

![The TanaLearn home page on a phone, with the headline, the two buttons and the hamburger menu](../../assets/projects/tanalearn-mobile.webp)

## What's next

- **Certificates.** Courses and progress tracking are in, but TanaLearn does not issue certificates yet.
- **Better scholarship matching.** It uses one factor today, education level. Sub-county, field of study and deadlines would make the matches more useful.
- **More end-to-end tests.** The paths for activating an account, applying and chatting would be covered from the browser.
- **Real-service checks.** Video calls and file storage need testing against the real services with real members.
- **Run on more than one server.** Online presence and rate limits are held in memory, so a second back-end server would need Redis.
