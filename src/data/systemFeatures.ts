export type SystemFeature = {
  label: string;
  description: string;
  icon: string;
  /** Optional sub-section label, used by groups with nested configuration areas. */
  section?: string;
  enabled?: boolean;
};

export type SystemFeatureGroup = {
  title: string;
  icon: string;
  accent: string;
  /** Soft tint applied to the group header. */
  headerTint: string;
  /** What the toggles inside this group represent. */
  unit: 'module' | 'category';
  items: SystemFeature[];
};

export const systemFeatureGroups: SystemFeatureGroup[] = [
{
  title: 'Front Office',
  icon: 'building',
  accent: 'bg-white text-brand ring-brand-100',
  headerTint: 'bg-brand-50/70',
  unit: 'module',
  items: [
  { label: 'Room Map', description: 'Visual layout of room locations and statuses.', icon: 'home' },
  { label: 'Dashboard', description: 'Overview of hotel performance and key metrics.', icon: 'dashboard' },
  { label: 'Room Availability', description: 'View and manage real-time room inventory.', icon: 'availability' },
  { label: 'Reservation', description: 'Manage guest reservations and booking details.', icon: 'reservation' },
  { label: 'Room Plan', description: 'View and manage planned room assignments.', icon: 'roomPlan' },
  { label: 'Night Audit', description: 'Perform daily end-of-day operations and audits.', icon: 'nightAudit' },
  { label: 'Guest Profile', description: 'Access and manage detailed guest information.', icon: 'guest' }]

},
{
  title: 'Cashiering',
  icon: 'cashier',
  accent: 'bg-white text-amber-600 ring-amber-100',
  headerTint: 'bg-amber-50/70',
  unit: 'module',
  items: [
  { label: 'Cashier Center', description: 'Handle billing, payments, and guest check-outs.', icon: 'cashier' },
  { label: 'Travel Agent', description: 'Manage travel agent accounts and transactions.', icon: 'briefcase' },
  { label: 'Layout Allotment', description: 'Manage allotment contracts and inventory.', icon: 'briefcase' }]

},
{
  title: 'House Keeping',
  icon: 'housekeeping',
  accent: 'bg-white text-sky-600 ring-sky-100',
  headerTint: 'bg-sky-50/70',
  unit: 'module',
  items: [
  { label: 'House Keeping', description: 'Access housekeeping tools and reports quickly.', icon: 'housekeeping' },
  { label: 'Hotel Status', description: 'Monitor real-time room status and housekeeping.', icon: 'hotelStatus' },
  {
    label: 'Management Block',
    description: 'Manage blocked rooms and restricted areas.',
    icon: 'block',
    enabled: false
  },
  { label: 'Maintenance', description: 'Track and manage maintenance work orders.', icon: 'maintenance' }]

},
{
  title: 'Reports',
  icon: 'report',
  accent: 'bg-white text-violet-600 ring-violet-100',
  headerTint: 'bg-violet-50/70',
  unit: 'module',
  items: [
  { label: 'Report', description: 'View reports on various metrics.', icon: 'report' },
  { label: 'Custom Report', description: 'Build and view custom reports.', icon: 'customReport' }]

},
{
  title: 'Settings',
  icon: 'setting',
  accent: 'bg-white text-ink-muted ring-slate-200',
  headerTint: 'bg-slate-100/80',
  unit: 'category',
  items: [
  {
    label: 'Hotel Info',
    description: 'Property profile, address, and contacts.',
    icon: 'hotelInfo',
    section: 'General'
  },
  {
    label: 'Hotel Parameter',
    description: 'Operating parameters and defaults.',
    icon: 'parameter',
    section: 'General'
  },
  { label: 'System', description: 'Core system behaviour and schedules.', icon: 'system', section: 'General' },
  {
    label: 'Checkin Online',
    description: 'Online check-in flow for guests.',
    icon: 'checkinOnline',
    section: 'General'
  },
  {
    label: 'Guest Configuration',
    description: 'Guest fields and profile rules.',
    icon: 'guest',
    section: 'Database Configuration'
  },
  {
    label: 'Statistic Configuration',
    description: 'Statistic groups and reporting codes.',
    icon: 'statistic',
    section: 'Database Configuration'
  },
  {
    label: 'Room Configuration',
    description: 'Room types, numbers, and attributes.',
    icon: 'room',
    section: 'Database Configuration'
  },
  {
    label: 'Rate Configuration',
    description: 'Rate plans, seasons, and pricing.',
    icon: 'rate',
    section: 'Database Configuration'
  },
  {
    label: 'Accounting Configuration',
    description: 'Charge codes and accounting mapping.',
    icon: 'accounting',
    section: 'Database Configuration'
  },
  {
    label: 'Service Configuration',
    description: 'Services and extra charges.',
    icon: 'service',
    section: 'Database Configuration'
  },
  {
    label: 'Categories Configuration',
    description: 'Category trees used across modules.',
    icon: 'categories',
    section: 'Database Configuration'
  },
  {
    label: 'TA Class',
    description: 'Travel agent classes and tiers.',
    icon: 'taClass',
    section: 'Database Configuration'
  },
  {
    label: 'Minibar Configuration',
    description: 'Minibar items and pricing.',
    icon: 'minibar',
    section: 'Database Configuration'
  },
  {
    label: 'Amenities Configuration',
    description: 'Room amenities and packages.',
    icon: 'amenities',
    section: 'Database Configuration'
  },
  {
    label: 'Check Out CheckList',
    description: 'Checklist enforced before check-out.',
    icon: 'checkinOnline',
    section: 'Database Configuration'
  },
  { label: 'Users', description: 'Staff accounts and access.', icon: 'users', section: 'Security' },
  {
    label: 'Groups & Permissions',
    description: 'Role based permission groups.',
    icon: 'permissions',
    section: 'Security'
  },
  { label: 'View Log', description: 'Audit trail of system activity.', icon: 'log', section: 'Security' },
  {
    label: 'Viettel Invoice Setting',
    description: 'Viettel e-invoice integration.',
    icon: 'invoice',
    section: 'Invoice'
  },
  {
    label: 'Vnpt Invoice Setting',
    description: 'VNPT e-invoice integration.',
    icon: 'invoice',
    section: 'Invoice',
    enabled: false
  },
  {
    label: 'Chatbot Configuration',
    description: 'Client chatbot behaviour and tone.',
    icon: 'chatbot',
    section: 'Chatbot'
  },
  {
    label: 'Bot Website Crawl',
    description: 'Crawl the website for bot knowledge.',
    icon: 'web',
    section: 'Chatbot'
  },
  {
    label: 'Knowledge Base',
    description: 'Curated answers for the chatbot.',
    icon: 'knowledge',
    section: 'Chatbot'
  },
  { label: 'Usage', description: 'Chatbot usage and quotas.', icon: 'usage', section: 'Chatbot' },
  { label: 'Billing', description: 'Chatbot plan and invoices.', icon: 'billing', section: 'Chatbot' },
  { label: 'Live Support', description: 'Hand off to a human agent.', icon: 'support', section: 'Chatbot' },
  {
    label: 'Booking Changes',
    description: 'Operational chatbot booking updates.',
    icon: 'bookingChanges',
    section: 'Chatbot',
    enabled: false
  }]

},
{
  title: 'More',
  icon: 'sliders',
  accent: 'bg-white text-teal-600 ring-teal-100',
  headerTint: 'bg-teal-50/70',
  unit: 'module',
  items: [{ label: 'Language', description: 'Set language preferences for the application.', icon: 'language' }]
}];