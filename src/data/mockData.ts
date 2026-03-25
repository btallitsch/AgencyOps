import type { Client, Project, Deliverable } from '@/types';

export const MOCK_CLIENTS: Client[] = [
  {
    id: 'c1',
    name: 'Apex Ventures',
    logoInitials: 'AV',
    color: '#f59e0b',
    contractedDeliverables: 6,
    monthlyValue: 8500,
    startDate: '2024-01-15',
  },
  {
    id: 'c2',
    name: 'Orbit Health',
    logoInitials: 'OH',
    color: '#10b981',
    contractedDeliverables: 4,
    monthlyValue: 12000,
    startDate: '2024-02-01',
  },
  {
    id: 'c3',
    name: 'Pulsar Media',
    logoInitials: 'PM',
    color: '#6366f1',
    contractedDeliverables: 5,
    monthlyValue: 6200,
    startDate: '2024-03-10',
  },
  {
    id: 'c4',
    name: 'Forge & Co.',
    logoInitials: 'FC',
    color: '#ec4899',
    contractedDeliverables: 3,
    monthlyValue: 4800,
    startDate: '2024-01-28',
  },
  {
    id: 'c5',
    name: 'NovaTech Labs',
    logoInitials: 'NT',
    color: '#14b8a6',
    contractedDeliverables: 7,
    monthlyValue: 15000,
    startDate: '2024-02-20',
  },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    clientId: 'c1',
    name: 'Q1 Brand Refresh',
    description: 'Full brand identity and campaign launch',
    startDate: '2024-01-15',
    endDate: '2024-04-15',
  },
  {
    id: 'p2',
    clientId: 'c2',
    name: 'Patient Acquisition Campaign',
    description: 'Multi-channel digital campaign targeting patient growth',
    startDate: '2024-02-01',
    endDate: '2024-05-01',
  },
  {
    id: 'p3',
    clientId: 'c3',
    name: 'Content Strategy & Execution',
    description: 'Monthly content production and distribution',
    startDate: '2024-03-10',
    endDate: '2024-06-10',
  },
  {
    id: 'p4',
    clientId: 'c4',
    name: 'Website Redesign',
    description: 'Full site overhaul with new CMS',
    startDate: '2024-01-28',
    endDate: '2024-04-28',
  },
  {
    id: 'p5',
    clientId: 'c5',
    name: 'Product Launch GTM',
    description: 'Go-to-market strategy and execution for Series B launch',
    startDate: '2024-02-20',
    endDate: '2024-05-20',
  },
];

const today = new Date();
const d = (daysFromNow: number): string => {
  const date = new Date(today);
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().split('T')[0];
};

export const MOCK_DELIVERABLES: Deliverable[] = [
  // Apex Ventures — on track except one blocked
  { id: 'd1', clientId: 'c1', projectId: 'p1', title: 'Brand Style Guide', description: 'Full typography, color, logo usage guide', status: 'completed', owner: 'Sarah K.', dueDate: d(-10), createdAt: d(-30), completedAt: d(-12), tags: ['design', 'brand'] },
  { id: 'd2', clientId: 'c1', projectId: 'p1', title: 'Website Wireframes', description: 'Low-fi wireframes for all key pages', status: 'approved', owner: 'Marcus T.', dueDate: d(-3), createdAt: d(-25), tags: ['design', 'web'] },
  { id: 'd3', clientId: 'c1', projectId: 'p1', title: 'Homepage Copy', description: 'Hero, value props, CTAs', status: 'in_review', owner: 'Priya N.', dueDate: d(2), createdAt: d(-20), tags: ['copy'] },
  { id: 'd4', clientId: 'c1', projectId: 'p1', title: 'Social Ad Creative Set', description: '10x static ads for Meta + LinkedIn', status: 'blocked', owner: 'Sarah K.', dueDate: d(1), createdAt: d(-15), tags: ['design', 'paid'] },
  { id: 'd5', clientId: 'c1', projectId: 'p1', title: 'Launch Email Sequence', description: '5-part nurture email sequence', status: 'in_progress', owner: 'Priya N.', dueDate: d(7), createdAt: d(-10), tags: ['email', 'copy'] },
  { id: 'd6', clientId: 'c1', projectId: 'p1', title: 'Paid Search Strategy Doc', description: 'Keyword strategy and bid framework', status: 'not_started', owner: 'Jordan L.', dueDate: d(14), createdAt: d(-5), tags: ['paid', 'strategy'] },
  // SCOPE CREEP: 2 extra deliverables beyond contracted 6
  { id: 'd7', clientId: 'c1', projectId: 'p1', title: 'LinkedIn Banner Set', description: 'Personal + company banners', status: 'in_progress', owner: 'Marcus T.', dueDate: d(5), createdAt: d(-3), tags: ['design', 'social'] },
  { id: 'd8', clientId: 'c1', projectId: 'p1', title: 'Brand Video Script', description: '60s brand story video', status: 'not_started', owner: 'Priya N.', dueDate: d(18), createdAt: d(-2), tags: ['video', 'copy'] },

  // Orbit Health — at risk (overdue deliverables)
  { id: 'd9', clientId: 'c2', projectId: 'p2', title: 'Patient Persona Research', description: 'Interview synthesis + personas', status: 'completed', owner: 'Jordan L.', dueDate: d(-20), createdAt: d(-40), completedAt: d(-22), tags: ['research', 'strategy'] },
  { id: 'd10', clientId: 'c2', projectId: 'p2', title: 'Campaign Landing Page', description: 'Conversion-optimized landing page', status: 'blocked', owner: 'Marcus T.', dueDate: d(-5), createdAt: d(-30), tags: ['web', 'design'] },
  { id: 'd11', clientId: 'c2', projectId: 'p2', title: 'Google Ads Setup', description: 'Account structure, campaigns, tracking', status: 'in_progress', owner: 'Jordan L.', dueDate: d(-2), createdAt: d(-25), tags: ['paid'] },
  { id: 'd12', clientId: 'c2', projectId: 'p2', title: 'Monthly Report Template', description: 'Dashboard + KPI reporting template', status: 'not_started', owner: 'Sarah K.', dueDate: d(10), createdAt: d(-5), tags: ['reporting'] },

  // Pulsar Media — mostly healthy
  { id: 'd13', clientId: 'c3', projectId: 'p3', title: 'Content Calendar Q2', description: '3-month editorial calendar', status: 'completed', owner: 'Priya N.', dueDate: d(-7), createdAt: d(-21), completedAt: d(-8), tags: ['content', 'strategy'] },
  { id: 'd14', clientId: 'c3', projectId: 'p3', title: 'Blog Post — AI Trends', description: '2,000-word SEO piece', status: 'in_review', owner: 'Priya N.', dueDate: d(3), createdAt: d(-14), tags: ['content', 'seo'] },
  { id: 'd15', clientId: 'c3', projectId: 'p3', title: 'Podcast Episode Editing', description: '4 episode backlog edit + publish', status: 'in_progress', owner: 'Marcus T.', dueDate: d(6), createdAt: d(-10), tags: ['audio', 'content'] },
  { id: 'd16', clientId: 'c3', projectId: 'p3', title: 'Newsletter Issue #8', description: 'Monthly newsletter copy + design', status: 'not_started', owner: 'Sarah K.', dueDate: d(20), createdAt: d(-2), tags: ['email', 'content'] },
  { id: 'd17', clientId: 'c3', projectId: 'p3', title: 'Instagram Reel Scripts', description: '4x Reels scripts for the month', status: 'in_progress', owner: 'Priya N.', dueDate: d(9), createdAt: d(-7), tags: ['social', 'content'] },

  // Forge & Co — deadline risk
  { id: 'd18', clientId: 'c4', projectId: 'p4', title: 'Discovery Workshop Output', description: 'Sitemap + user journey maps', status: 'approved', owner: 'Jordan L.', dueDate: d(-14), createdAt: d(-35), completedAt: d(-14), tags: ['strategy', 'ux'] },
  { id: 'd19', clientId: 'c4', projectId: 'p4', title: 'UI Design — Homepage', description: 'Hi-fi Figma mockup', status: 'in_progress', owner: 'Sarah K.', dueDate: d(1), createdAt: d(-21), tags: ['design', 'web'] },
  { id: 'd20', clientId: 'c4', projectId: 'p4', title: 'Dev Handoff Package', description: 'Figma specs + component doc', status: 'not_started', owner: 'Marcus T.', dueDate: d(2), createdAt: d(-14), tags: ['design', 'web'] },

  // NovaTech Labs — healthy, high-value
  { id: 'd21', clientId: 'c5', projectId: 'p5', title: 'GTM Strategy Deck', description: 'Full go-to-market presentation', status: 'completed', owner: 'Jordan L.', dueDate: d(-12), createdAt: d(-35), completedAt: d(-15), tags: ['strategy'] },
  { id: 'd22', clientId: 'c5', projectId: 'p5', title: 'Press Release', description: 'Funding announcement + product launch', status: 'approved', owner: 'Priya N.', dueDate: d(-4), createdAt: d(-28), tags: ['pr', 'copy'] },
  { id: 'd23', clientId: 'c5', projectId: 'p5', title: 'Influencer Outreach List', description: 'Tier 1–3 influencer target list', status: 'in_review', owner: 'Marcus T.', dueDate: d(4), createdAt: d(-20), tags: ['influencer'] },
  { id: 'd24', clientId: 'c5', projectId: 'p5', title: 'Launch Day Social Plan', description: 'Platform-by-platform posting plan', status: 'in_progress', owner: 'Sarah K.', dueDate: d(8), createdAt: d(-15), tags: ['social'] },
  { id: 'd25', clientId: 'c5', projectId: 'p5', title: 'Demo Video Script', description: '3-minute product demo script', status: 'in_progress', owner: 'Priya N.', dueDate: d(11), createdAt: d(-10), tags: ['video', 'copy'] },
  { id: 'd26', clientId: 'c5', projectId: 'p5', title: 'Partner Deck', description: 'Reseller + channel partner pitch', status: 'not_started', owner: 'Jordan L.', dueDate: d(16), createdAt: d(-5), tags: ['strategy', 'sales'] },
  { id: 'd27', clientId: 'c5', projectId: 'p5', title: 'Email Announcement', description: 'Launch day email blast', status: 'not_started', owner: 'Sarah K.', dueDate: d(12), createdAt: d(-3), tags: ['email'] },
];

export const ALL_OWNERS = ['Sarah K.', 'Marcus T.', 'Priya N.', 'Jordan L.'];
