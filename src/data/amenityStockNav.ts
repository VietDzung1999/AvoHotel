/**
 * Information architecture for the Amenity Stock Management module.
 * One source of truth for the module menu, screen hierarchy and the flows
 * drawn on the module map.
 */

export type StockScreenKey =
'inventory' |
'stock-detail' |
'stock-receiving' |
'issue-handover' |
'consumption' |
'consumption-standard' |
'reconciliation' |
'stock-movement' |
'module-map';

export type StockScreenGroup = 'Inventory' | 'Operations' | 'Control' | 'Audit';

export type StockScreen = {
  key: StockScreenKey;
  /** Full label used in the module map and screen headers. */
  label: string;
  /** Condensed label used in the menu and on narrow viewports. */
  menuLabel: string;
  group: StockScreenGroup;
  description: string;
  purpose: string;
  /** Reached from another screen instead of the menu. */
  nested?: StockScreenKey;
  /** Surfaced first in the mobile quick bar. */
  mobilePriority?: boolean;
  flow: string[];
  capabilities: string[];
  fields: {label: string;detail: string;}[];
  related: {key: StockScreenKey;note: string;}[];
  rules: string[];
};

export const stockScreens: Record<StockScreenKey, StockScreen> = {
  inventory: {
    key: 'inventory',
    label: 'Inventory',
    menuLabel: 'Inventory',
    group: 'Inventory',
    description: 'Central stock overview by period, warehouse and category.',
    purpose:
    'The entry point of the module: what is on hand right now, where it sits, and which items need action.',
    mobilePriority: true,
    flow: ['Select period', 'Filter warehouse / category', 'Review stock status', 'Open stock detail'],
    capabilities: [
    'Search items by name or code',
    'Filter by date period, warehouse / location and category',
    'Review current stock against par level',
    'Act on Low and Out of Stock items',
    'Open Stock Detail for one item'],

    fields: [
    { label: 'Item', detail: 'Code, name, category, unit' },
    { label: 'Current stock', detail: 'Opening + received − issued' },
    { label: 'Stock status', detail: 'Safety · Low · Out of Stock' },
    { label: 'Warehouse', detail: 'Location holding the balance' }],

    related: [
    { key: 'stock-detail', note: 'View Details opens one item' },
    { key: 'issue-handover', note: 'Issue stock to a destination' },
    { key: 'reconciliation', note: 'Start a physical count' }],

    rules: ['Inventory is the central stock overview.', 'Stock status supports only Safety, Low and Out of Stock.']
  },
  'stock-detail': {
    key: 'stock-detail',
    label: 'Stock Detail',
    menuLabel: 'Stock Detail',
    group: 'Inventory',
    description: 'Everything recorded against one stock item.',
    nested: 'inventory',
    purpose: 'Answers one question for a single item: where did this stock come from, where did it go, what remains?',
    flow: ['Item information', 'Stock summary', 'Movements', 'Usage', 'Adjustments'],
    capabilities: [
    'Read item master information',
    'See the current balance and its composition',
    'Trace every movement in the period',
    'Compare usage against the consumption standard',
    'Review adjustment history'],

    fields: [
    { label: 'Item information', detail: 'Code, category, unit, par level, warehouse' },
    { label: 'Stock summary', detail: 'Opening, received, issued, consumed, current' },
    { label: 'Movements', detail: 'Date, type, reference, from → to, quantity' },
    { label: 'Usage', detail: 'Consumption by floor, room type and shift' },
    { label: 'Adjustments', detail: 'Reason, quantity, approved by' }],

    related: [
    { key: 'inventory', note: 'Opened from the inventory list' },
    { key: 'stock-movement', note: 'Full audit trail for the item' }],

    rules: ['Stock Detail is read-only history; corrections are made through Adjustment.']
  },
  'stock-receiving': {
    key: 'stock-receiving',
    label: 'Stock Receiving',
    menuLabel: 'Receiving',
    group: 'Operations',
    description: 'Record stock received from suppliers into a warehouse.',
    purpose: 'Brings stock into the module from suppliers or external sources and increases the warehouse balance.',
    flow: ['Create receiving', 'Add items', 'Confirm receiving', 'Update stock'],
    capabilities: [
    'Create a receiving note against a supplier or source',
    'Add items with quantity, unit and unit cost',
    'Select the receiving warehouse / location',
    'Confirm to post the receiving',
    'Attach a delivery or invoice reference'],

    fields: [
    { label: 'Header', detail: 'Receiving no., date, supplier, warehouse, received by' },
    { label: 'Lines', detail: 'Item, quantity, unit, unit cost, remark' },
    { label: 'Reference', detail: 'PO / delivery note / invoice' },
    { label: 'Status', detail: 'Draft · Confirmed' }],

    related: [
    { key: 'inventory', note: 'Balance increases here' },
    { key: 'stock-movement', note: 'Posts a Receiving transaction' }],

    rules: ['Receiving increases stock at the selected warehouse / location only.']
  },
  'issue-handover': {
    key: 'issue-handover',
    label: 'Issue & Handover',
    menuLabel: 'Issue & Handover',
    group: 'Operations',
    description: 'Move stock from a warehouse to an operational destination.',
    purpose:
    'Issue moves stock out of the source warehouse to a destination; handover is the receiving employee or shift accepting responsibility for it.',
    mobilePriority: true,
    flow: [
    'Source warehouse',
    'Issue stock',
    'Handover',
    'Receiving employee / shift',
    'Stock available at destination'],

    capabilities: [
    'Select the source warehouse / location',
    'Choose a destination: department, floor, location, employee or shift',
    'Issue items with quantity and unit',
    'Capture handover confirmation from the receiver',
    'Print or share the issue slip'],

    fields: [
    { label: 'Issue header', detail: 'Issue no., date, source warehouse, issued by' },
    { label: 'Destination', detail: 'Department / floor / location / employee / shift' },
    { label: 'Lines', detail: 'Item, quantity, unit' },
    { label: 'Handover', detail: 'Received by, time, confirmation status' }],

    related: [
    { key: 'consumption', note: 'Issued stock is consumed later' },
    { key: 'stock-movement', note: 'Posts an Issue transaction' }],

    rules: [
    'Issue moves stock from source to destination; it is not consumption.',
    'Handover confirms responsibility for the issued stock.']

  },
  consumption: {
    key: 'consumption',
    label: 'Room / Floor Consumption',
    menuLabel: 'Consumption',
    group: 'Operations',
    description: 'Record actual usage at the destination and compare it to standard.',
    purpose:
    'Records what was actually used in rooms. Consumption reduces the destination balance — never the main warehouse a second time.',
    mobilePriority: true,
    flow: ['Select floor / shift', 'Record actual usage', 'Compare to expected', 'Review variance'],
    capabilities: [
    'Record usage by room, floor, room type, employee, shift or item',
    'Compare expected usage against actual usage',
    'See the variance per item and per floor',
    'Leave a note on unusual usage',
    'Submit the day’s consumption'],

    fields: [
    { label: 'Scope', detail: 'Date, floor, shift, employee' },
    { label: 'Lines', detail: 'Item, expected qty, actual qty, variance' },
    { label: 'Room context', detail: 'Room no., room type, rooms cleaned' },
    { label: 'Remaining', detail: 'Destination balance after consumption' }],

    related: [
    { key: 'consumption-standard', note: 'Supplies the expected usage' },
    { key: 'reconciliation', note: 'Variance is reviewed there' }],

    rules: [
    'Consumption reduces stock at the destination where it is used.',
    'Consumed quantities are never deducted again from the main warehouse.']

  },
  'consumption-standard': {
    key: 'consumption-standard',
    label: 'Consumption Standard',
    menuLabel: 'Standard',
    group: 'Control',
    description: 'Expected consumption per item and room type.',
    purpose:
    'Defines how much of an item a room type should use. Standards drive expected usage; they never change stock by themselves.',
    flow: ['Select item', 'Set room type standard', 'Set effective period', 'Activate'],
    capabilities: [
    'Set a standard quantity per item and room type',
    'Version a standard with effective from / to dates',
    'Activate or deactivate a standard',
    'Copy standards across room types'],

    fields: [
    { label: 'Item', detail: 'Stock item the standard applies to' },
    { label: 'Room type', detail: 'Standard · Deluxe · Suite' },
    { label: 'Standard quantity', detail: 'Units per room per service' },
    { label: 'Effective', detail: 'Effective from, effective to' },
    { label: 'Status', detail: 'Active · Inactive' }],

    related: [
    { key: 'consumption', note: 'Calculates expected usage' },
    { key: 'reconciliation', note: 'Benchmark for usage variance' }],

    rules: ['A consumption standard defines expected usage; it does not change stock.']
  },
  reconciliation: {
    key: 'reconciliation',
    label: 'Reconciliation / Variance',
    menuLabel: 'Reconciliation',
    group: 'Control',
    description: 'System balance against physical count, with reasoned variance.',
    purpose:
    'Compares system stock and expected usage with the physical result, then records a reason before any adjustment is posted.',
    mobilePriority: true,
    flow: ['System balance', 'Physical count', 'Variance review', 'Reason & note', 'Adjustment'],
    capabilities: [
    'Enter the physical count per item and location',
    'Review system vs physical vs variance',
    'Review expected vs actual usage variance',
    'Assign the responsible person',
    'Record a reason and notes, then submit the adjustment',
    'Mark a line as reviewed'],

    fields: [
    { label: 'Count header', detail: 'Count no., date, warehouse / location, counted by' },
    { label: 'Lines', detail: 'Item, system balance, physical count, variance' },
    { label: 'Usage check', detail: 'Expected usage, actual usage, variance' },
    { label: 'Reason', detail: 'Damaged · Lost · Wrong Entry · Unrecorded Consumption · Returned · Other' },
    { label: 'Outcome', detail: 'Responsible person, note, reviewed, adjustment' }],

    related: [
    { key: 'inventory', note: 'Adjusted balance returns here' },
    { key: 'stock-movement', note: 'Posts an Adjustment transaction' }],

    rules: [
    'Variance is a control mechanism, not automatically a loss.',
    'Adjustment is used only to correct a confirmed discrepancy.']

  },
  'stock-movement': {
    key: 'stock-movement',
    label: 'Stock Movement',
    menuLabel: 'Movement',
    group: 'Audit',
    description: 'Complete audit trail of every stock transaction.',
    purpose: 'One traceable log of every transaction posted by the module, for audit and dispute resolution.',
    flow: ['Filter period / type', 'Trace transaction', 'Open source document'],
    capabilities: [
    'Filter by period, transaction type, item, location and user',
    'Trace a transaction back to its source document',
    'Export the trail for audit'],

    fields: [
    { label: 'When', detail: 'Date / time' },
    { label: 'Type', detail: 'Receiving · Issue · Transfer · Consumption · Return · Adjustment · Damage · Loss' },
    { label: 'Reference', detail: 'Source document number' },
    { label: 'Movement', detail: 'Item, from, to, quantity' },
    { label: 'Who', detail: 'User and action' }],

    related: [{ key: 'stock-detail', note: 'Item-level view of the same trail' }],
    rules: ['Stock Movement is read-only; entries are never edited or deleted.']
  },
  'module-map': {
    key: 'module-map',
    label: 'Module Map',
    menuLabel: 'Module Map',
    group: 'Audit',
    description: 'Screen hierarchy and primary flows of the module.',
    purpose: 'Reference view of how the eight screens relate and how stock travels through them.',
    flow: [],
    capabilities: [],
    fields: [],
    related: [],
    rules: []
  }
};

export const stockMenuGroups: {title: StockScreenGroup;screens: StockScreenKey[];}[] = [
{ title: 'Inventory', screens: ['inventory'] },
{ title: 'Operations', screens: ['stock-receiving', 'issue-handover', 'consumption'] },
{ title: 'Control', screens: ['consumption-standard', 'reconciliation'] },
{ title: 'Audit', screens: ['stock-movement'] }];


export type StockFlow = {
  id: string;
  title: string;
  steps: string[];
};

export const stockFlows: StockFlow[] = [
{
  id: 'flow-1',
  title: 'Receive stock',
  steps: ['Stock Receiving', 'Warehouse stock', 'Inventory', 'Stock Movement']
},
{
  id: 'flow-2',
  title: 'Issue & handover',
  steps: ['Inventory', 'Issue & Handover', 'Floor / employee / shift stock', 'Stock Detail', 'Stock Movement']
},
{
  id: 'flow-3',
  title: 'Consumption',
  steps: ['Issued stock', 'Room / Floor Consumption', 'Actual usage', 'Remaining destination stock', 'Stock Movement']
},
{
  id: 'flow-4',
  title: 'Standard & variance',
  steps: ['Consumption Standard', 'Expected usage', 'Actual usage', 'Variance', 'Reconciliation']
},
{
  id: 'flow-5',
  title: 'Physical reconciliation',
  steps: ['Inventory', 'Physical count', 'Variance review', 'Adjustment', 'Stock Movement']
}];


export const stockLifecycle = [
'Receiving',
'Stock',
'Issue',
'Handover',
'Consumption',
'Reconciliation',
'Adjustment'];