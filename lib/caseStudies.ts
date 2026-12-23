// Content for each case study page. One shared layout renders all of them.

export type Shot = { src: string; label: string; alt?: string };
export type Stat = { value: number; suffix?: string; prefix?: string; label: string } | { text: string; label: string };

export type CaseStudy = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  role: string;
  status: string;
  intro: string;
  live?: string;
  // true hides the Live site link (for example when a domain has expired)
  liveOffline?: boolean;
  github?: string;
  links?: { label: string; href: string }[];
  app?: {
    heading: string;
    text: string[];
    image: string;
    templates?: string;
    download: string;
    code: string;
  };
  video: string;
  poster: string;
  stats: Stat[];
  problem: string[];
  approach: string[];
  desktop: Shot[];
  mobile: Shot[];
  solved: { problem: string; solution: string }[];
  stack: string[];
  learned?: string[];
  result: string[];
  next?: { label: string; text: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "powerhand-design",
    title: "Powerhand Designs",
    kind: "Client website",
    year: "2025",
    role: "Design, build, domain and email setup",
    status: "Delivered",
    intro:
      "A business website for a branding agency. I built it from scratch in Django, set up their domain and business email, and handed it over on time.",
    live: "https://www.powerhanddesigns.com",
    // The client's domain has expired. Set to false to show the Live site link again.
    liveOffline: true,
    github: "https://github.com/MairoPedroIsaac/powerhanddesigns",
    video: "/videos/powerhand.mp4",
    poster: "/videos/powerhand-poster.jpg",
    stats: [
      { value: 5, label: "Pages built" },
      { text: "Django", label: "Main stack" },
      { value: 100, suffix: "%", label: "Responsive" },
      { text: "On time", label: "Delivered" },
    ],
    problem: [
      "Powerhand Designs needed a professional website that matched their brand as an agency. It had to work on every device, come with a proper business email, and not depend on a website builder.",
    ],
    approach: [
      "I built five pages in Django: Home, About, Solutions, Portfolio and Contact. I set up the DNS records on Namecheap with Zoho Mail so the team got a real info@powerhanddesigns.com address.",
      "Along the way I fixed layout issues on specific phones and built a client logo slider that scrolls on its own.",
    ],
    desktop: [
      { src: "/images/projects/powerhand-desktop-hero.png", label: "Home" },
      { src: "/images/projects/powerhand-desktop-about.png", label: "About" },
      { src: "/images/projects/powerhand-desktop-solutions.png", label: "Solutions" },
      { src: "/images/projects/powerhand-desktop-collective-1.png", label: "Portfolio" },
      { src: "/images/projects/powerhand-desktop-collective-2.png", label: "Contact" },
    ],
    mobile: [
      { src: "/images/projects/powerhand-mobile-hero.jpeg", label: "Home" },
      { src: "/images/projects/powerhand-mobile-about.jpeg", label: "About" },
      { src: "/images/projects/powerhand-mobile-solutions.jpeg", label: "Solutions" },
      { src: "/images/projects/powerhand-mobile-collective-1.jpeg", label: "Portfolio" },
      { src: "/images/projects/powerhand-mobile-collective-2.jpeg", label: "Contact" },
    ],
    solved: [
      { problem: "The advert banner was cropped on phones and had hover effects nobody wanted.", solution: "Separate desktop and mobile images, shown plainly with no effects." },
      { problem: "On iPhone 13 the contact page was cut off and the navbar covered the content.", solution: "Added CSS for 390px screens with adjusted spacing." },
      { problem: "The client logo section was a static grid and felt flat.", solution: "Built a logo slider that loops on its own and pauses on hover." },
      { problem: "CSS and images were not loading properly in Django.", solution: "Set up Django static files and a clean folder structure." },
      { problem: "Business email needed MX, SPF and DKIM records on Namecheap for Zoho Mail.", solution: "Configured every record so info@powerhanddesigns.com sends and receives." },
    ],
    stack: ["Django", "Python", "HTML", "CSS", "JavaScript", "Namecheap DNS", "Zoho Mail"],
    result: [
      "Powerhand Designs launched with a responsive five page website, a working business email and a Django codebase they can grow. Augustine, the owner, said the delivery was on point and right on time.",
    ],
  },
  {
    slug: "swiftbill",
    title: "SwiftBill",
    kind: "Web and Android app I built",
    year: "2026",
    role: "Product, design, web and mobile build",
    status: "Live on the web, Android app out",
    intro:
      "Invoices for freelancers and small teams. Make one on the website or on your Android phone, send a clean PDF, and get paid. One account works on both.",
    live: "https://swiftbill-swart.vercel.app/",
    github: "https://github.com/MairoPedroIsaac/swiftbill",
    links: [
      { label: "Android app code", href: "https://github.com/MairoPedroIsaac/swiftbill-mobile" },
      { label: "Download the Android app", href: "https://github.com/MairoPedroIsaac/swiftbill-mobile/releases/latest" },
    ],
    app: {
      heading: "On your phone too",
      text: [
        "I built the Android app with React Native and Expo. It signs in to the same account as the website, so an invoice you make on the phone is there when you open your laptop, and the other way round.",
        "Pick a customer, add your items, choose a design and share the PDF straight to WhatsApp or email. You can sign in with Google or with your email, and add your business logo from the phone.",
      ],
      image: "/images/projects/swiftbill-android-app.webp",
      templates: "/images/projects/swiftbill-android-templates.webp",
      download: "https://github.com/MairoPedroIsaac/swiftbill-mobile/releases/latest",
      code: "https://github.com/MairoPedroIsaac/swiftbill-mobile",
    },
    video: "/videos/swiftbill.mp4",
    poster: "/videos/swiftbill-poster.jpg",
    stats: [
      { value: 2, label: "Apps, one account" },
      { value: 3, label: "Invoice designs" },
      { value: 12, label: "Currencies, RWF included" },
      { text: "Live", label: "Status" },
    ],
    problem: [
      "Most accounting tools are too heavy for a freelancer who just needs a clean invoice. Many also make you create an account before you can even try them.",
      "And a lot of people run their whole business from their phone. A website alone was not enough.",
    ],
    approach: [
      "I gave the website a bolder new design and added what people kept needing: three invoice designs, your own logo on every invoice, RWF and other currencies, Google sign in and a forgot password flow. You can still try it without an account and download the PDF straight away.",
      "Then I built the Android app on top of the same backend and database, so web and phone always show the same invoices.",
    ],
    desktop: [
      { src: "/images/projects/swiftbill-web-landing.webp", label: "Landing page" },
      { src: "/images/projects/swiftbill-web-dashboard.webp", label: "Dashboard" },
      { src: "/images/projects/swiftbill-web-builder.webp", label: "Invoice builder" },
      { src: "/images/projects/swiftbill-web-invoices.webp", label: "All invoices" },
      { src: "/images/projects/swiftbill-web-settings.webp", label: "Business settings" },
      { src: "/images/projects/swiftbill-web-signin.webp", label: "Sign in" },
    ],
    mobile: [
      { src: "/images/projects/swiftbill-phone-landing.webp", label: "Landing page" },
      { src: "/images/projects/swiftbill-phone-dashboard.webp", label: "Dashboard" },
      { src: "/images/projects/swiftbill-phone-invoices.webp", label: "All invoices" },
      { src: "/images/projects/swiftbill-phone-builder.webp", label: "Invoice designs" },
      { src: "/images/projects/swiftbill-phone-settings.webp", label: "Business settings" },
      { src: "/images/projects/swiftbill-phone-signin.webp", label: "Sign in" },
    ],
    solved: [
      { problem: "The website signs people in with browser cookies, which a phone app cannot use.", solution: "I added a small mobile layer to the API. The app gets a signed token, and every route accepts either the web cookie or the token. One backend, one database." },
      { problem: "Google sign in had to work inside the Android app.", solution: "The app opens Google sign in through the website, then comes back with a secure link that only opens SwiftBill, so the token cannot go anywhere else." },
      { problem: "Two invoices could get the same number, now from two different apps.", solution: "Invoice numbers are given out by the server inside a database transaction, so web and phone never clash." },
      { problem: "Some currencies, like RWF, have no cents.", solution: "Amounts are formatted per currency, the same way on web and mobile, so FRw 45,000 never shows up as 45,000.00." },
      { problem: "Logos come in every size, and big files make PDFs slow and heavy.", solution: "Logos and photos are resized and compressed before they are saved, so every invoice stays light and sharp." },
      { problem: "Making good looking PDFs without a heavy server.", solution: "PDFs are made on the device, with jsPDF on the web and Expo Print on Android, in the same three designs: Minimal, Modern and Classic." },
    ],
    stack: ["Next.js 15", "React Native", "Expo", "TypeScript", "PostgreSQL", "Prisma", "NextAuth", "Supabase", "jsPDF", "EAS Build"],
    result: [
      "SwiftBill is live on the web, and the Android app is ready to download. Sign in on either one and your clients, items and invoices are already there.",
      "I tested the app on a real Android phone: sign in with email and Google, making invoices, all three designs, and sharing PDFs on WhatsApp.",
    ],
    next: [
      { label: "Next up", text: "A Google Play release." },
      { label: "Also planned", text: "Edit and delete invoices on the phone, and drafts that work offline." },
    ],
  },
  {
    slug: "nephrosasa-rwanda",
    title: "NephroSasa",
    kind: "Capstone project",
    year: "2026",
    role: "Research, machine learning and full-stack build",
    status: "Defended",
    intro:
      "Kidney risk checks and health records for people living with high blood pressure or type 2 diabetes, with secure record sharing and online visits with kidney doctors.",
    live: "https://nephrosasa-rwanda.vercel.app/en",
    github: "https://github.com/MairoPedroIsaac/nephrosasa-rwanda",
    video: "/videos/nephrosasa.mp4",
    poster: "/videos/nephrosasa-poster.jpg",
    stats: [
      { value: 85, suffix: "%", label: "Model accuracy" },
      { value: 1659, label: "Clinical records trained on" },
      { value: 10, label: "Health markers tracked" },
      { value: 100, suffix: "%", label: "Integration tests passing" },
    ],
    problem: [
      "Kidney disease often grows without symptoms in people with high blood pressure or diabetes, and there are very few kidney specialists.",
      "Patients moving between clinics often carry paper notes or nothing at all, so doctors can't see the decline until it is very late.",
    ],
    approach: [
      "Patients log their vitals over time: blood pressure, blood sugar, HbA1c, creatinine, GFR and more. A Random Forest model turns that history into a Low, Medium or High risk level.",
      "When risk goes up, the care team gets an email, and the patient can share their records with a doctor through an encrypted QR code.",
    ],
    desktop: [
      { src: "/projects/nephrosasa/nephrosasa-home.webp", label: "Home", alt: "NephroSasa home page: Monitor your kidneys, before it's too late" },
      { src: "/projects/nephrosasa/nephrosasa-patient-dashboard.webp", label: "Patient dashboard", alt: "Patient dashboard showing a moderate kidney risk level, blood pressure trend and health ID card" },
      { src: "/projects/nephrosasa/nephrosasa-patient-share-record.webp", label: "Sharing a record by QR", alt: "Patient sharing their health record with an active QR code and share link" },
      { src: "/projects/nephrosasa/nephrosasa-doctor-scan-qr.webp", label: "Doctor scans the QR", alt: "Doctor portal page for scanning a patient QR code or entering a share token" },
      { src: "/projects/nephrosasa/nephrosasa-doctor-dashboard.webp", label: "Doctor dashboard", alt: "Doctor dashboard with practice overview, patient alerts and quick actions" },
      { src: "/projects/nephrosasa/nephrosasa-patient-consultations.webp", label: "Booking a consultation", alt: "Patient booking a virtual consultation with a nephrologist, next appointment confirmed" },
      { src: "/projects/nephrosasa/nephrosasa-patient-dashboard-dark.webp", label: "Dark mode", alt: "Patient dashboard in dark mode" },
    ],
    mobile: [
      { src: "/projects/nephrosasa/nephrosasa-phone-home.webp", label: "Home", alt: "NephroSasa home page on a phone" },
      { src: "/projects/nephrosasa/nephrosasa-phone-patient-dashboard.webp", label: "Patient dashboard", alt: "Patient dashboard on a phone showing a moderate kidney risk level" },
      { src: "/projects/nephrosasa/nephrosasa-phone-patient-share-record.webp", label: "Sharing a record by QR", alt: "Health record QR code on a phone" },
      { src: "/projects/nephrosasa/nephrosasa-phone-doctor-scan-qr.webp", label: "Doctor scans the QR", alt: "Scanning a patient QR code on a phone" },
      { src: "/projects/nephrosasa/nephrosasa-phone-doctor-dashboard.webp", label: "Doctor dashboard", alt: "Doctor dashboard on a phone" },
      { src: "/projects/nephrosasa/nephrosasa-phone-patient-consultations.webp", label: "Booking a consultation", alt: "Booking a consultation on a phone" },
      { src: "/projects/nephrosasa/nephrosasa-phone-patient-dashboard-dark.webp", label: "Dark mode", alt: "Patient dashboard on a phone in dark mode" },
    ],
    solved: [
      { problem: "The clinical data was very unbalanced, which risks missing people who are actually sick.", solution: "SMOTE, scaling and 5-fold stratified cross validation on 1,659 records, reaching 84.94% accuracy without missing early cases." },
      { problem: "Moving a patient's records between clinics without special hardware.", solution: "Encrypted QR codes that give a doctor temporary, logged access using any phone camera." },
      { problem: "Getting the right people to act when risk rises.", solution: "Automatic SendGrid emails on every new vitals entry when the risk level changes." },
      { problem: "Database connections timing out on some networks.", solution: "Connection pooling with retries and fallbacks set by environment." },
      { problem: "Keeping patient and doctor data separate and safe.", solution: "JWT authentication in Django REST Framework, patient to doctor mapping, and integration tests across the key endpoints." },
      { problem: "Making the risk levels mean something to doctors.", solution: "Risk thresholds lined up with KDIGO kidney disease stages." },
    ],
    stack: ["Next.js 16", "Django REST Framework", "Python", "Scikit-Learn", "PostgreSQL", "Supabase", "SendGrid", "JWT", "Tailwind CSS"],
    result: [
      "NephroSasa was built and successfully defended as my BSc (Hons) Software Engineering capstone. It shows how a light machine learning model and a simple web app can help catch kidney problems earlier.",
    ],
  },
  {
    slug: "influence-trading-house",
    title: "Influence Trading House",
    kind: "Web app I'm building",
    year: "2026",
    role: "Product, design and full build",
    status: "In progress, AWS deployment next",
    intro:
      "An automatic trade journal for MetaTrader 5. Connect MT5 once, every trade saves itself, and ITH shows which strategy really makes money. It's also my cloud engineering project.",
    github: "https://github.com/MairoPedroIsaac/influence-trading-house",
    video: "/videos/influence.mp4",
    poster: "/videos/influence-poster.jpg",
    stats: [
      { text: "MT5", label: "Trades save themselves" },
      { text: "React 19", label: "Frontend" },
      { text: "Django", label: "Backend, runs in Docker" },
      { text: "AWS", label: "Next, with Terraform" },
    ],
    problem: [
      "I've traded forex for six years. Writing every trade down by hand was slow and stressful, so I kept skipping it and never knew which setups worked.",
    ],
    approach: [
      "MT5 now sends each trade to ITH automatically, and ITH keeps each strategy's numbers apart: win rate, profit and average risk to reward. A small program I wrote for MT5, the ITH Reporter, sends every trade when it opens and when it closes.",
      "You can also add trades by hand, sign in with email or Google, reset your password and add a profile photo.",
      "I redesigned the whole app in black and white, with green for buy and red for sell. I started from the phone and checked the contrast on every page.",
    ],
    desktop: [
      { src: "/images/projects/influence-home-laptop.webp", label: "Home" },
      { src: "/images/projects/influence-overview-laptop.webp", label: "Overview" },
      { src: "/images/projects/influence-journal-laptop.webp", label: "Trade journal" },
      { src: "/images/projects/influence-strategies-laptop.webp", label: "Strategies (sample)" },
      { src: "/images/projects/influence-connect-mt5-laptop.webp", label: "Connect MT5" },
    ],
    mobile: [
      { src: "/images/projects/influence-home-phone.webp", label: "Home" },
      { src: "/images/projects/influence-overview-phone.webp", label: "Overview" },
      { src: "/images/projects/influence-journal-phone.webp", label: "Trade journal" },
      { src: "/images/projects/influence-strategies-phone.webp", label: "Strategies (sample)" },
      { src: "/images/projects/influence-connect-mt5-phone.webp", label: "Connect MT5" },
    ],
    solved: [
      { problem: "MT5 had to send trades to my API safely.", solution: "Each person gets a private key. ITH stores only a SHA-256 hash of it, never the key itself, and limits how many requests can come in." },
      { problem: "The same trade could arrive more than once.", solution: "Every trade is matched by its MT5 ticket number, so sending it again updates it and never makes a copy." },
      { problem: "The app had to work well on a phone.", solution: "I redesigned it for the phone first, then for bigger screens." },
      { problem: "Django had to be ready for AWS.", solution: "I packaged it into a production Docker image with gunicorn and WhiteNoise, ready to run on ECS." },
    ],
    stack: ["React 19", "TypeScript", "Django 5.2", "Django REST Framework", "JWT", "PostgreSQL 16", "Vite", "Tailwind CSS v4", "Docker", "MQL5", "GitHub Actions"],
    learned: [
      "Building ITH taught me that the best tools solve your own daily pain first. I stopped journaling because it was stressful, so I made the journal fill itself.",
      "I also learned to think beyond \"it works on my laptop\": hashing keys, stopping duplicate trades, and packing Django into Docker so it can run the same way on AWS.",
    ],
    result: [
      "The journal works and runs on my own machine today. Every change goes through automatic tests and checks on GitHub. Next, I put it on AWS.",
    ],
    next: [
      { label: "Next: servers", text: "Django on ECS, with the database on RDS" },
      { label: "Next: website and files", text: "S3 and CloudFront" },
      { label: "Next: setup", text: "All of it written in Terraform" },
    ],
  },
  {
    slug: "hibare-stays",
    title: "Hibare Stays",
    kind: "Full-stack web app",
    year: "2026",
    role: "Design and full build, end to end",
    status: "Live",
    intro:
      "A website for Hibare, a Kigali brand for furnished stays and rentals. Browse homes, filter by area and stay length, send an enquiry, get an instant moving quote, or list your own place. The Hibare team runs it all from a private back office.",
    live: "https://hibare-stays.vercel.app",
    github: "https://github.com/MairoPedroIsaac/hibare-stays",
    video: "/videos/hibare.mp4",
    poster: "/videos/hibare-poster.jpg",
    stats: [
      { value: 3, label: "Forms saving to the database" },
      { value: 2, label: "Ways to sign in" },
      { text: "$0", label: "Running cost, all free plans" },
      { text: "Live", label: "Status" },
    ],
    problem: [
      "Finding a trusted place to rent in Kigali means scrolling WhatsApp groups and calling agents. Prices are rarely clear, nobody tells you upfront how long you can stay, and once you find a place you are on your own for the move.",
    ],
    approach: [
      "I designed and built it end to end: the front end, the database, accounts and sign-in, email, photo uploads, the back office, the legal pages and the deployment.",
      "Visitors browse apartments, villas and studios and send an enquiry. Hibare Movers prices a move by vehicle and distance. Owners list their place with photos from their phone. Every form saves to the database, keeps what you typed if you refresh, and fills in your name and WhatsApp number for you.",
      "The team works from a back office: inboxes for enquiries, moves and listing requests, one-click WhatsApp replies, status tracking, publishing a request as a live listing and managing photos.",
    ],
    desktop: [
      { src: "/images/projects/hibare-web-home.webp", label: "Home" },
      { src: "/images/projects/hibare-web-stays.webp", label: "Stays" },
      { src: "/images/projects/hibare-web-listing.webp", label: "A listing" },
      { src: "/images/projects/hibare-web-movers.webp", label: "Movers quote" },
      { src: "/images/projects/hibare-web-signin.webp", label: "Sign in" },
      { src: "/images/projects/hibare-web-admin.webp", label: "Back office" },
    ],
    mobile: [
      { src: "/images/projects/hibare-phone-home.webp", label: "Home" },
      { src: "/images/projects/hibare-phone-stays.webp", label: "Stays" },
      { src: "/images/projects/hibare-phone-listing.webp", label: "A listing" },
      { src: "/images/projects/hibare-phone-movers.webp", label: "Movers quote" },
      { src: "/images/projects/hibare-phone-signin.webp", label: "Sign in" },
      { src: "/images/projects/hibare-phone-admin.webp", label: "Back office" },
    ],
    solved: [
      { problem: "The standard Auth.js database adapter doesn't support Prisma 7 yet.", solution: "I used signed-cookie sessions and save each user myself the first time they sign in." },
      { problem: "Someone could make a password account with another person's email.", solution: "When the real owner signs in with Google, that password is removed, so nobody can take over the account." },
      { problem: "A leaked database should never be enough to sign in.", solution: "Passwords are hashed with scrypt, and reset links are stored only as hashes. A reset link works for 60 minutes and only once." },
      { problem: "The moving price is worked out in the browser, where anyone can change it.", solution: "The server checks the price again before it saves a booking." },
      { problem: "Owners upload photos from their phones, often on mobile data.", solution: "Big photos are shrunk in the browser, sent to Cloudinary with signed uploads and served compressed." },
      { problem: "Listing pages need to be fast and always up to date.", solution: "Each listing has its own link and social preview, is served from cache, and refreshes the moment the team changes it." },
      { problem: "The admin login kept bouncing back to the form.", solution: "I rebuilt it as a plain form post with a redirect. That also lets browsers save the password." },
      { problem: "Listings showed up twice because of a preview copy kept in the browser.", solution: "I removed it, so only published listings appear." },
    ],
    stack: ["Next.js 16", "TypeScript", "Neon Postgres", "Prisma 7", "Auth.js", "Nodemailer", "Cloudinary", "Vercel"],
    result: [
      "Hibare Stays is live. People can sign up with Google or email, send enquiries, book a move and list a property, and the team handles it all from the back office.",
      "It is built for Kigali: prices in US dollars with Rwandan franc estimates, WhatsApp as the main contact, and a Privacy Policy and Terms written for Rwanda's data protection law (Law No. 058/2021).",
    ],
  },
];

export const caseStudyOrder = ["nephrosasa-rwanda", "powerhand-design", "swiftbill", "hibare-stays", "influence-trading-house"];
