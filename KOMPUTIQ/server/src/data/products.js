/**
 * Products Seed Data (In-Memory)
 * TODO: replace with MongoDB Atlas (Mongoose model) — see /services/productService.js
 */
const products = [
  {
    id: '1',
    slug: 'aegis-x1',
    name: 'AEGIS-X1',
    tagline: 'Next-Generation Fixed-Site C-UAS Radar',
    shortDescription:
      'Long-range, 360° phased-array radar purpose-built for counter-UAS fixed-site operations.',
    description:
      'The AEGIS-X1 is AEROSHIELD\'s flagship ground-based radar, designed to detect, classify, and track class 1–3 UAS targets at ranges up to 20 km. Its AI-driven signal processing distinguishes birds and weather clutter from genuine drone threats with industry-leading accuracy.',
    image: 'https://images.unsplash.com/photo-1518364538800-6bae3c2ea0f2?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518364538800-6bae3c2ea0f2?w=800&q=80',
      'https://images.unsplash.com/photo-1569396116180-210c182bedb8?w=800&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    ],
    category: 'Radar',
    specs: [
      { label: 'Detection Range',         value: 'Up to 20 km (class 3 UAS)' },
      { label: 'Azimuth Coverage',        value: '360°' },
      { label: 'Elevation Coverage',      value: '0° – 90°' },
      { label: 'Frequency Band',          value: 'X-Band (9.3–9.5 GHz)' },
      { label: 'Update Rate',             value: '1 second' },
      { label: 'Simultaneous Tracks',     value: 'Up to 200' },
      { label: 'Operating Temperature',   value: '-40°C to +55°C' },
      { label: 'MTBF',                    value: '>10,000 hours' },
      { label: 'Power Consumption',       value: '3.5 kW (peak)' },
      { label: 'Weight',                  value: '480 kg (complete system)' },
    ],
    features: [
      'AI clutter discrimination',
      'Multi-target tracking',
      'Open architecture C2 interface',
      'Hardened weatherproof enclosure',
    ],
  },
  {
    id: '2',
    slug: 'spectre-rf-200',
    name: 'SPECTRE RF-200',
    tagline: 'Wide-Band RF Detection & Classification System',
    shortDescription:
      'Passive RF sensor that detects and fingerprints commercial and military drone communications.',
    description:
      'SPECTRE RF-200 monitors the full 300 MHz – 6 GHz spectrum simultaneously, passively identifying drone control links, video downlinks, and telemetry signals. Its onboard signature library covers 3,000+ commercial UAS models and is updated via secure cloud push.',
    image: 'https://images.unsplash.com/photo-1495515106065-a5a21451a7ea?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1495515106065-a5a21451a7ea?w=800&q=80',
      'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=800&q=80',
    ],
    category: 'RF Detection',
    specs: [
      { label: 'Frequency Range',          value: '300 MHz – 6 GHz' },
      { label: 'Detection Range',          value: 'Up to 5 km (line of sight)' },
      { label: 'Drone Library',            value: '3,000+ signatures' },
      { label: 'Classification Time',      value: '<0.5 seconds' },
      { label: 'Antenna Configuration',    value: '4-element MIMO array' },
      { label: 'Direction Finding',        value: 'AoA ± 2°' },
      { label: 'Outputs',                  value: 'Ethernet / RS-422 / ATAK plug-in' },
      { label: 'Power',                    value: 'PoE++ or 24 V DC' },
      { label: 'Weight',                   value: '12 kg' },
      { label: 'Certifications',           value: 'CE, FCC, MIL-STD-461F' },
    ],
    features: [
      'Passive — zero RF emission',
      'Automatic OTA library updates',
      'Drone + pilot geolocation',
      'ATAK / TAK-Server integration',
    ],
  },
  {
    id: '3',
    slug: 'falcon-eo-ir',
    name: 'FALCON EO/IR',
    tagline: 'Electro-Optical & Infrared Tracking Turret',
    shortDescription:
      'High-resolution dual-band camera system for drone identification and evidence capture.',
    description:
      'FALCON EO/IR provides continuous-zoom visible and cooled MWIR imaging on a stabilised pan-tilt-zoom platform. When cued by AEGIS-X1 or SPECTRE RF-200, it autonomously slews to the target and locks on for classification and recording.',
    image: 'https://images.unsplash.com/photo-1587920703908-1543d9f2e49a?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1587920703908-1543d9f2e49a?w=800&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    ],
    category: 'Electro-Optical',
    specs: [
      { label: 'EO Resolution',          value: '4K / 30 fps' },
      { label: 'IR Band',                value: 'MWIR (3–5 μm), cooled InSb' },
      { label: 'IR Resolution',          value: '640 × 512 px' },
      { label: 'Optical Zoom (EO)',       value: '30× continuous' },
      { label: 'Digital Zoom',           value: '4×' },
      { label: 'Slew Speed',             value: '60°/s' },
      { label: 'Stabilisation',          value: '5-axis gyroscopic' },
      { label: 'Detection Range (small UAS)', value: 'Up to 3 km' },
      { label: 'Operating Temp',         value: '-30°C to +50°C' },
      { label: 'Weight',                 value: '8.5 kg' },
    ],
    features: [
      'Auto-track with AI classification',
      'GPS geo-stamped video evidence',
      'Hot-pixel correction',
      'Edge AI on-board processing',
    ],
  },
  {
    id: '4',
    slug: 'nullifier-jammer',
    name: 'NULLIFIER-J',
    tagline: 'Directional RF Jammer & GPS Spoofer',
    shortDescription:
      'High-power directional jammer that safely disrupts drone C2 and navigation links.',
    description:
      'NULLIFIER-J combines a high-gain phased-array jammer with optional GPS spoofing to force hostile UAS into return-to-home or controlled-landing behaviour. Its precision directional beam minimises collateral interference on civilian frequencies.',
    image: 'https://images.unsplash.com/photo-1562408590-e32931084e23?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1562408590-e32931084e23?w=800&q=80',
    ],
    category: 'Effector',
    specs: [
      { label: 'Jammer Bands',           value: '433 MHz, 915 MHz, 2.4 GHz, 5.8 GHz, GNSS' },
      { label: 'Output Power',           value: 'Up to 100 W per band' },
      { label: 'Beam Width',             value: '30° (H) × 25° (V)' },
      { label: 'Effective Range',        value: '2 km @ full power' },
      { label: 'GPS Spoofing Option',    value: 'L1/L2/L5 (licence required)' },
      { label: 'Modes',                  value: 'Full-spectrum / Selective / Auto' },
      { label: 'Latency',                value: '<50 ms activation' },
      { label: 'Power Input',            value: '24–48 V DC / 230 V AC' },
      { label: 'Weight',                 value: '14 kg (antenna + electronics)' },
      { label: 'Certifications',         value: 'NATO STANAG 4193, CE' },
    ],
    features: [
      'Selective band jamming',
      'Human-in-the-loop authorisation',
      'Integrated with AEGIS-X1 cueing',
      'Battery backup (30 min)',
    ],
  },
  {
    id: '5',
    slug: 'ironnet-command',
    name: 'IRONNET Command',
    tagline: 'AI-Powered C2 & Sensor Fusion Platform',
    shortDescription:
      'The command brain of AEROSHIELD — fusing all sensor data into a single, actionable Common Operational Picture.',
    description:
      'IRONNET Command is the software backbone of every AEROSHIELD deployment. It ingests data from radars, RF sensors, EO/IR cameras, and third-party systems, correlates detections using AI, and presents operators with a colour-coded threat map, alert log, and one-click engagement authorisation workflow.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    ],
    category: 'Command & Control',
    specs: [
      { label: 'Sensor Inputs',           value: 'Unlimited (REST / STANAG 4586 / ASTERIX)' },
      { label: 'Simultaneous Tracks',     value: 'Up to 1,000' },
      { label: 'AI Engine',               value: 'On-premises GPU cluster (NVIDIA A100)' },
      { label: 'Map Layers',              value: 'OpenStreetMap, ArcGIS, MIL-STD-2525D' },
      { label: 'Latency (sensor → COP)',  value: '<200 ms' },
      { label: 'Deployment',              value: 'On-premises / Hardened cloud / Hybrid' },
      { label: 'User Roles',              value: 'Operator / Supervisor / Admin' },
      { label: 'Audit Log',               value: 'Immutable, AES-256 encrypted' },
      { label: 'OS',                      value: 'CentOS / RHEL / Windows Server' },
      { label: 'API',                     value: 'REST, WebSocket, MQTT' },
    ],
    features: [
      'Real-time AI threat scoring',
      'Multi-site federated COP',
      'Automated engagement workflows',
      'Cyber-hardened architecture',
    ],
  },
  {
    id: '6',
    slug: 'swift-intercept-drone',
    name: 'SWIFT Intercept UAV',
    tagline: 'High-Speed Kinetic Intercept Unmanned Aerial Vehicle',
    shortDescription:
      'An autonomous interceptor drone that physically neutralises rogue UAS targets at high speed.',
    description:
      'SWIFT is a fixed-wing electric interceptor UAS designed to pursue and physically disable hostile drones at speeds up to 180 km/h. When IRONNET Command authorises engagement, SWIFT launches autonomously from its compact ground station, acquires the target using onboard vision AI, and deploys a net-capture payload.',
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80',
      'https://images.unsplash.com/photo-1508444845599-5c89863b1c44?w=800&q=80',
    ],
    category: 'Kinetic Effector',
    specs: [
      { label: 'Max Speed',              value: '180 km/h' },
      { label: 'Cruise Speed',           value: '120 km/h' },
      { label: 'Endurance',              value: '15 minutes' },
      { label: 'Intercept Range',        value: 'Up to 5 km from launch' },
      { label: 'Payload',                value: 'Net-capture / Hard-kill (optional)' },
      { label: 'Launch Method',          value: 'Pneumatic launcher (< 3 s readiness)' },
      { label: 'Target Classes',         value: 'Group 1 & 2 UAS' },
      { label: 'AI Vision',              value: 'Onboard NVIDIA Jetson Orin' },
      { label: 'GNSS',                   value: 'Anti-jam, GPS + GLONASS + Galileo' },
      { label: 'Weight',                 value: '2.8 kg (interceptor)' },
    ],
    features: [
      'Net-capture payload (non-kinetic)',
      'Autonomous intercept AI',
      'All-weather operation',
      'Swarm-capable (up to 8 units)',
    ],
  },
];

module.exports = products;
