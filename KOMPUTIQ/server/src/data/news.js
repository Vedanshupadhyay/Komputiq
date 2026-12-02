/**
 * News & Events Seed Data (In-Memory)
 * TODO: replace with MongoDB Atlas (Mongoose model) — see /services/newsService.js
 */
const news = [
  {
    id: '1',
    slug: 'aeroshield-dsei-2025',
    title: 'AEROSHIELD Showcases IRONNET Command at DSEI 2025',
    excerpt:
      'AEROSHIELD unveiled the latest iteration of its AI-powered command-and-control platform to global defense leaders at DSEI London.',
    content: `AEROSHIELD made a landmark appearance at DSEI 2025 in London's ExCeL Centre, drawing significant attention from NATO member nation procurement agencies, special operations commands, and critical infrastructure operators. The centrepiece of the display was IRONNET Command v3.0, featuring the company's newly developed multi-site federated Common Operational Picture and enhanced AI threat-scoring engine.

Brigadier General (Ret.) Marcus Thwaite, Head of Strategy at AEROSHIELD, addressed a packed audience during the Counter-UAS Theatre session: "The threat landscape has matured. We are now seeing coordinated multi-vector drone attacks designed to overwhelm single-point defences. IRONNET Command was architected from the ground up to handle this reality."

The DSEI demonstration included a live simulation featuring 48 simultaneous simulated UAS incursions across three separate geographic sites, all correlated and prioritised by IRONNET Command's AI engine in under 200 milliseconds. The simulation drew lengthy applause from the audience of defence procurement officials.

AEROSHIELD also announced a new partnership with a tier-1 European defence prime contractor for the joint integration of AEGIS-X1 radar data into the partner's existing battlefield management system. Contract details remain confidential pending final signature.`,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80',
    category: 'Events',
    date: '2025-09-14',
    author: 'AEROSHIELD Communications',
  },
  {
    id: '2',
    slug: 'swift-uav-nato-approval',
    title: 'SWIFT Interceptor UAV Receives NATO Procurement Approval',
    excerpt:
      'The SWIFT kinetic intercept UAS has been approved for procurement by four NATO member nations following extensive trials.',
    content: `After 18 months of rigorous evaluation trials conducted at three separate NATO test ranges, AEROSHIELD's SWIFT Intercept UAV has formally received procurement approval from four NATO member nations. The trials included all-weather intercept testing, electromagnetic hardening verification, and integration testing with existing C2 infrastructure.

The SWIFT system demonstrated a 94.3% single-shot intercept probability against a representative set of commercial off-the-shelf drone targets in independent testing. Trials were conducted under rain, wind speeds up to 15 m/s, and in electronically contested environments where GNSS was deliberately degraded.

"SWIFT represents a step change in kinetic counter-UAS response time," said Dr. Elena Vasquez, Chief Technology Officer at AEROSHIELD. "From IRONNET Command's engagement authorisation to net deployment on target, the total engagement time is under 45 seconds for a 3-kilometre intercept."

The procurement contracts, valued at a combined EUR 220 million over five years, include an options clause allowing participating nations to expand their SWIFT fleet as the threat environment evolves. Deliveries are scheduled to commence in Q2 2026.`,
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1200&q=80',
    category: 'News',
    date: '2025-07-22',
    author: 'AEROSHIELD Communications',
  },
  {
    id: '3',
    slug: 'sensor-fusion-ai-breakthrough',
    title: 'AEROSHIELD AI Engine Achieves 99.1% Drone Classification Accuracy',
    excerpt:
      'Independent benchmarking confirms AEROSHIELD\'s AI sensor fusion engine leads the industry with sub-second classification.',
    content: `An independent evaluation conducted by a leading European defence research institution has confirmed that AEROSHIELD's AI-driven sensor fusion engine achieved 99.1% classification accuracy across a test library of 2,847 unique UAS platforms, completing each classification in an average of 340 milliseconds.

The evaluation tested the engine against radar returns, RF fingerprints, and EO/IR imagery, both individually and in fusion. When all three modalities were available, the accuracy reached 99.1%. Even in degraded conditions with only one sensor modality available, the system maintained above 95% accuracy — a performance level that significantly exceeds competitive systems evaluated in the same framework.

False positive rates — where the system incorrectly flagged a non-UAS object as a threat — remained below 0.3% across all test conditions, an important metric for deployments in civilian airspace where birds, weather balloons, and light aircraft must be reliably distinguished from rogue drones.

The AI engine, developed entirely in-house by AEROSHIELD's 60-person data science and machine learning division, runs on standard NVIDIA GPU hardware and can be updated with new drone signatures via a secure over-the-air push without system downtime.`,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
    category: 'Technology',
    date: '2025-05-10',
    author: 'Dr. Elena Vasquez, CTO',
  },
  {
    id: '4',
    slug: 'aeroshield-korea-partnership',
    title: 'AEROSHIELD Signs Strategic Partnership with Republic of Korea Defense Agency',
    excerpt:
      'A multi-year agreement will see AEROSHIELD technology integrated into Korea\'s national counter-UAS architecture.',
    content: `AEROSHIELD has entered into a comprehensive strategic partnership with the Republic of Korea's Defense Acquisition Program Administration (DAPA) to integrate AEROSHIELD sensor and C2 technologies into Korea's expanding national counter-UAS layered defense architecture.

The agreement, signed at a ceremony in Seoul, encompasses technology transfer provisions, joint research and development initiatives, and local manufacturing arrangements designed to support Korea's defense industry base. The first phase of the program will see AEGIS-X1 radar systems and IRONNET Command deployed across a network of strategic sites by 2027.

Korea's Ministry of National Defense has identified counter-UAS capability as a top defense modernisation priority, following a series of UAS incursion incidents in the region. The AEROSHIELD partnership represents the largest international counter-UAS agreement signed by the ROK in this period.

"This partnership reflects AEROSHIELD's commitment to supporting allied nations in building sovereign counter-drone capabilities," said James Park, President of AEROSHIELD Asia-Pacific. "We look forward to working closely with Korean industry and defence experts to tailor our systems to the specific threat environment of the Korean Peninsula."`,
    image: 'https://images.unsplash.com/photo-1569396116180-210c182bedb8?w=1200&q=80',
    category: 'News',
    date: '2025-03-05',
    author: 'AEROSHIELD Communications',
  },
  {
    id: '5',
    slug: 'aeroshield-webinar-urban-cuas',
    title: 'Webinar: Counter-UAS in Urban Environments — Challenges and Solutions',
    excerpt:
      'Join AEROSHIELD\'s experts for a free live webinar exploring the unique challenges of deploying C-UAS in dense urban settings.',
    content: `AEROSHIELD invites defense professionals, security planners, and technology specialists to join a complimentary live webinar on the evolving challenge of counter-UAS operations in dense urban environments.

Urbanisation creates unique problems for drone defence: RF multipath interference degrades detection performance, tight rules of engagement restrict effector options, and high population density makes GPS jamming politically and legally complex. This webinar will address each of these challenges in depth.

Topics to be covered include:
- Sensor placement optimisation for urban canyons using 3D city model simulation
- Selective jamming techniques that minimise civilian communications impact  
- Legal frameworks governing C-UAS engagement in populated areas
- Case studies from recent deployments in urban critical infrastructure settings
- Q&A with AEROSHIELD's Chief Technology Officer and Head of Legal & Compliance

The webinar will be held on 15 December 2025 at 14:00 UTC / 15:00 CET. Registration is free and open to verified defense and security professionals.`,
    image: 'https://images.unsplash.com/photo-1587920703908-1543d9f2e49a?w=1200&q=80',
    category: 'Events',
    date: '2025-11-20',
    author: 'AEROSHIELD Events Team',
  },
];

module.exports = news;
