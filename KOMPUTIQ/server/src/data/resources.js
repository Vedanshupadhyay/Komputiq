/**
 * Resources Seed Data (In-Memory)
 * TODO: replace with MongoDB Atlas (Mongoose model) — see /services/resourceService.js
 */
const resources = [
  {
    id: '1',
    title: 'AEROSHIELD Product Catalogue 2025',
    description:
      'Comprehensive overview of all AEROSHIELD hardware and software products, including specifications, configurations, and integration options.',
    type: 'Brochure',
    fileSize: '8.4 MB',
    fileFormat: 'PDF',
    downloadUrl: '/downloads/aeroshield-product-catalogue-2025.pdf',
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    date: '2025-01-15',
  },
  {
    id: '2',
    title: 'IRONNET Command Technical White Paper',
    description:
      'An in-depth technical paper on the IRONNET Command C2 architecture, AI fusion engine, and integration standards (STANAG 4586, JREAP-C, ASTERIX).',
    type: 'White Paper',
    fileSize: '3.2 MB',
    fileFormat: 'PDF',
    downloadUrl: '/downloads/ironnet-command-whitepaper.pdf',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80',
    date: '2025-04-20',
  },
  {
    id: '3',
    title: 'Counter-UAS Threat Landscape Report 2025',
    description:
      'An annual analysis of the evolving global drone threat environment, tactics, and what the latest threat data means for defensive architecture design.',
    type: 'Report',
    fileSize: '5.7 MB',
    fileFormat: 'PDF',
    downloadUrl: '/downloads/cuas-threat-landscape-2025.pdf',
    thumbnail: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&q=80',
    date: '2025-02-28',
  },
  {
    id: '4',
    title: 'AEROSHIELD Integration & Deployment Guide',
    description:
      'Step-by-step technical guide for integrating AEROSHIELD systems with existing military and government C2 infrastructure, including sample STANAG data formats.',
    type: 'Technical Guide',
    fileSize: '12.1 MB',
    fileFormat: 'PDF',
    downloadUrl: '/downloads/aeroshield-integration-guide.pdf',
    thumbnail: 'https://images.unsplash.com/photo-1518364538800-6bae3c2ea0f2?w=400&q=80',
    date: '2025-06-10',
  },
];

module.exports = resources;
