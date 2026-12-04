import type { AppView } from '../components/TopNav';

export type ModuleItem = {
  label: string;
  description: string;
  icon: string;
  view?: AppView;
  /** Condensed label used when the module is pinned to the top nav. */
  shortLabel?: string;
};

export type ModuleGroup = {
  title: string;
  items: ModuleItem[];
};

export const moduleGroups: ModuleGroup[] = [
{
  title: 'Front Office',
  items: [
  {
    label: 'Room Map',
    description: 'Visual layout of room locations and statuses.',
    icon: 'home',
    view: 'room-map'
  },
  { label: 'Dashboard', description: 'Overview of hotel performance and key metrics.', icon: 'dashboard' },
  {
    label: 'Room Availability',
    description: 'View and manage real-time room inventory.',
    icon: 'availability'
  },
  {
    label: 'Reservation',
    description: 'Manage guest reservations and booking details.',
    icon: 'reservation',
    view: 'reservation'
  },
  { label: 'Room Plan', description: 'View and manage planned room assignments.', icon: 'roomPlan' },
  { label: 'Night Audit', description: 'Perform daily end-of-day operations and audits.', icon: 'nightAudit', view: 'night-audit' },
  {
    label: 'Guest Profile',
    description: 'Access and manage detailed guest information.',
    icon: 'guest',
    view: 'guest-profile'
  }]

},
{
  title: 'Cashiering',
  items: [
  {
    label: 'Cashier Center',
    description: 'Handle billing, payments, and guest check-outs.',
    icon: 'cashier',
    view: 'cashier-center',
    shortLabel: 'Cashier'
  },
  {
    label: 'Travel Agent',
    description: 'Manage travel agent accounts and transactions.',
    icon: 'briefcase',
    view: 'travel-agents'
  },
  {
    label: 'Layout Allotement',
    description: 'Manage layout allotement accounts and transactions.',
    icon: 'briefcase',
    view: 'allotment-contracts'
  }]

},
{
  title: 'House Keeping',
  items: [
  {
    label: 'House Keeping',
    description: 'Access housekeeping tools and reports quickly.',
    icon: 'housekeeping',
    view: 'house-keeping'
  },
  {
    label: 'HK Posting Management',
    description: 'Review and post housekeeping charges to guest folios.',
    icon: 'invoice',
    view: 'hk-posting',
    shortLabel: 'HK Posting'
  },
  {
    label: 'Amenity Stock Management',
    description: 'Track amenity inventory, issues, and replenishment.',
    icon: 'amenities',
    view: 'amenity-stock',
    shortLabel: 'Amenity Stock'
  },
  {
    label: 'WorkSheet Online',
    description: 'Work through rooms by floor, change status and post items.',
    icon: 'worksheet',
    view: 'worksheet-online',
    shortLabel: 'Worksheet'
  },
  {
    label: 'Hotel Status',
    description: 'Monitor real-time room status and housekeeping.',
    icon: 'hotelStatus',
    view: 'hotel-status'
  },
  { label: 'Management Block', description: 'Manage blocked rooms and restricted areas.', icon: 'block' },
  { label: 'Maintenance', description: 'Track and manage maintenance work orders.', icon: 'maintenance' }]

},
{
  title: 'More',
  items: [
  { label: 'Report', description: 'View reports on various metrics.', icon: 'report' },
  { label: 'Custom Report', description: 'View custom reports.', icon: 'customReport' },
  { label: 'Language', description: 'Set language preferences for the application.', icon: 'language' },
  { label: 'Setting', description: 'Customize application preferences and configuration.', icon: 'setting' }]

},
{
  title: 'Module Configuration',
  items: [
  {
    label: 'System Administration',
    description: 'Enable, disable, and license modules across the system.',
    icon: 'shield',
    view: 'system-administration'
  }]

}];


export const quickMenuItems: ModuleItem[] = [
{ label: 'Opening', description: 'Open the daily shift.', icon: 'opening' },
{ label: 'Search', description: 'Search across AVO.', icon: 'search' },
{ label: 'Dashboard', description: 'Overview of hotel performance.', icon: 'dashboard' },
{ label: 'Hotel Status', description: 'Monitor real-time room status.', icon: 'hotelStatus', view: 'hotel-status' },
{ label: 'Room Availability', description: 'View real-time room inventory.', icon: 'availability' }];