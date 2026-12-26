// Centralized project data.
// Only include githubUrl / demoUrl when an actual link exists; leave as null otherwise.

export const projects = [
  {
    id: 'recalimo',
    title: 'Recalimo',
    category: 'Lost and Found Platform',
    shortDescription:
      'A web application that helps users report lost and found items, discover matching listings and manage claims.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'HTML/CSS'],
    githubUrl: 'https://github.com/Merxjj/Recalimo',
    demoUrl: 'https://recalimo-5iw5-psi.vercel.app/',
    details: {
      problem:
        'On university campuses and shared spaces, lost items are usually reported across scattered chat groups or notice boards, making it difficult for owners to verify and recover their belongings.',
      solution:
        'Built a centralized lost-and-found web application where users can post structured lost or found reports, filter listings by category and location, and submit ownership claims.',
      features: [
        'Structured lost and found item reporting with category, location, and date metadata',
        'Searchable and filterable item feed to discover matching listings',
        'Ownership claim submission and review workflow to prevent false claims',
        'Listing status tracking across open, claimed, and resolved states'
      ],
      implementation:
        'Designed RESTful endpoints using Node.js and Express.js backed by MongoDB schemas for item listings, claim requests, and status transitions. Built a responsive client interface with HTML, CSS, and vanilla JavaScript.',
      challenges:
        'Structuring claim verification workflows so item owners can review incoming claims without exposing sensitive item details publicly, and maintaining clean state transitions on each listing.'
    }
  },
  {
    id: 'wanderlust',
    title: 'Wanderlust',
    category: 'Property Listing & Rental Platform · Aug 2026 – Nov 2026',
    shortDescription:
      'A full-stack property listing and rental platform with MVC architecture, date-based availability booking, and Passport.js authentication.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'EJS', 'Passport.js', 'Joi', 'Bootstrap'],
    githubUrl: 'https://github.com/Merxjj/MAJORPROJECT',
    demoUrl: 'https://wanderlust-qiil.onrender.com/',
    details: {
      problem:
        'Building a multi-user property listing and booking platform requires preventing overlapping reservations, enforcing owner-only authorization, and validating all server-side inputs cleanly.',
      solution:
        'Developed a full-stack property listing platform structured with MVC architecture (Mongoose models, Express controllers, and EJS templates) featuring CRUD operations, availability-checked bookings, and session-backed authentication.',
      features: [
        'Full CRUD operations for creating, viewing, updating, and deleting property listings in MVC architecture',
        'Date-based property booking with availability checks that prevent overlapping reservations and double-booking',
        'Passport.js (LocalStrategy) authentication with session management persisted in MongoDB and protected routes',
        'Owner-only authorization for editing and deleting listings and reviews, plus Joi server-side validation and centralized error handling'
      ],
      implementation:
        'Implemented MVC routing with Express.js, relational Mongoose schemas linking users, listings, and reviews, and dynamic server-rendered views using EJS and Bootstrap.',
      challenges:
        'Designing overlap-free date-range booking checks, enforcing owner-only authorization middleware across nested review and listing routes, and handling validation errors consistently.'
    }
  },
  {
    id: 'classguard',
    title: 'ClassGuard',
    category: 'Smart Attendance System · Jan 2026 – Mar 2026',
    shortDescription:
      'A full-stack QR-based attendance system with 7-second rotating QR verification, IP validation, device locking, and real-time Socket.IO updates.',
    technologies: ['Node.js', 'Express.js', 'JavaScript', 'Socket.IO', 'Sequelize', 'SQLite / PostgreSQL'],
    githubUrl: 'https://github.com/Merxjj/ClassGuard-Advanced',
    demoUrl: null,
    details: {
      problem:
        'Manual roll calls consume lecture time, while static attendance forms are vulnerable to proxy submissions, repeated check-ins, and off-campus spoofing.',
      solution:
        'Built a full-stack QR-based attendance system using Node.js, Express.js, Vanilla JavaScript, and Sequelize ORM (SQLite/PostgreSQL), where instructors run live sessions and students check in by scanning rotating QR codes.',
      features: [
        'Rotating QR verification every 7 seconds to invalidate shared or screenshots of QR codes',
        'IP-based network validation and device locking via FingerprintJS to block repeated check-ins and proxy attendance',
        'Real-time attendance updates powered by Socket.IO and downloadable Excel reports generated with ExcelJS',
        'JWT authentication, bcrypt password hashing, role-based access control, rate limiting, and audit logging of blocked attempts'
      ],
      implementation:
        'Engineered the backend with Express.js, Sequelize ORM over SQLite/PostgreSQL, Socket.IO for live instructor dashboards, and security middleware for rate limiting and audit logging.',
      challenges:
        'Synchronizing 7-second rotating QR token windows with real-time Socket.IO broadcasts while enforcing device fingerprint locks and IP subnet checks without blocking legitimate students.'
    }
  },
  {
    id: 'smart-waste-segregation',
    title: 'Smart Waste Segregation Assistant',
    category: 'Computer Vision / Machine Learning',
    shortDescription:
      'A computer vision-based waste classification system that identifies waste materials and categorizes them for segregation.',
    technologies: ['Python', 'YOLOv8n', 'MobileNetV3', 'OpenCV', 'PyTorch / TensorFlow'],
    githubUrl: null,
    demoUrl: null,
    details: {
      problem:
        'Improper waste sorting at the point of disposal reduces recycling efficiency and increases contamination across recyclable, organic, and hazardous waste streams.',
      solution:
        'Designed a two-stage computer vision pipeline that first localizes waste items in an image or camera frame using YOLOv8n and then performs fine-grained material classification with MobileNetV3 to assign the correct segregation category.',
      features: [
        'Stage 1 — Object Detection: YOLOv8n detects and crops waste items from camera frames or uploaded images with low inference latency',
        'Stage 2 — Two-Stage Classification: MobileNetV3 classifies cropped regions into specific material types and maps them to segregation categories',
        'Supported Waste Categories: Recyclable (plastic, paper, metal, glass), Organic / Biodegradable, and General / Non-recyclable waste',
        'OpenCV preprocessing pipeline for frame normalization, bounding-box cropping, and annotated output visualization'
      ],
      implementation:
        'Built in Python using OpenCV for image/frame capture and preprocessing, YOLOv8n for real-time bounding-box detection, and a two-stage MobileNetV3 classifier for material categorization.',
      challenges:
        'Handling varying lighting conditions, overlapping waste objects in cluttered frames, and balancing lightweight inference speed (YOLOv8n + MobileNetV3) with classification accuracy.'
    }
  }
];
