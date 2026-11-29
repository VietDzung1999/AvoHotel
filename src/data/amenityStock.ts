export const stockCategories = [
'Amenities',
'Linen',
'Minibar',
'Laundry',
'Chemicals',
'HK Supplies'] as
const;

export type StockCategory = (typeof stockCategories)[number];

export const stockStatuses = ['Safety', 'Low', 'Out of Stock'] as const;

export type StockStatus = (typeof stockStatuses)[number];

export type StockItem = {
  code: string;
  name: string;
  category: StockCategory;
  unit: string;
  /** Stock on hand at the start of the period. */
  opening: number;
  /** Goods received from the store during the period. */
  received: number;
  /** Quantity issued to floors / trolleys. */
  issued: number;
  /** Quantity actually used in rooms. */
  consumed: number;
  /** Reorder level used to derive the stock status. */
  parLevel: number;
  store: string;
  updatedAt: string;
  updatedBy: string;
};

const codeSeed = (code: string) => [...code].reduce((total, char) => total + char.charCodeAt(0), 0);

/** Stock sent back to the source location during the period. */
export function returnedQty(item: StockItem) {
  return Math.round(item.issued * 0.03);
}

/** Net correction posted against the item during the period. */
export function adjustedQty(item: StockItem) {
  const base = Math.max(1, Math.round(item.parLevel * 0.01));
  return codeSeed(item.code) % 2 === 0 ? -base : base;
}

/** Balance at the end of the selected period. */
export function closingStock(item: StockItem) {
  return item.opening + item.received - item.issued + returnedQty(item) + adjustedQty(item);
}

/** Movements posted after the period cut-off, so current can differ from closing. */
export function sinceClosingQty(item: StockItem) {
  return -Math.round(item.issued * 0.02);
}

/** Live stock on hand right now. */
export function currentStock(item: StockItem) {
  return closingStock(item) + sinceClosingQty(item);
}

/**
 * Status is derived from stock on hand against the item's par level.
 * Only three statuses exist in this module: Safety, Low, Out of Stock.
 */
export function stockStatus(item: StockItem): StockStatus {
  const current = currentStock(item);
  if (current <= 0) return 'Out of Stock';
  if (current <= item.parLevel) return 'Low';
  return 'Safety';
}

export const amenityStockItems: StockItem[] = [
{
  code: 'AM-1001',
  name: 'Shampoo 30ml',
  category: 'Amenities',
  unit: 'Btl',
  opening: 1200,
  received: 400,
  issued: 620,
  consumed: 574,
  parLevel: 600,
  store: 'HK Main Store',
  updatedAt: 'Jul 30, 09:12',
  updatedBy: 'AIV'
},
{
  code: 'AM-1002',
  name: 'Body Lotion 30ml',
  category: 'Amenities',
  unit: 'Btl',
  opening: 880,
  received: 0,
  issued: 410,
  consumed: 388,
  parLevel: 500,
  store: 'HK Main Store',
  updatedAt: 'Jul 30, 09:12',
  updatedBy: 'AIV'
},
{
  code: 'AM-1003',
  name: 'Dental Kit',
  category: 'Amenities',
  unit: 'Set',
  opening: 640,
  received: 120,
  issued: 540,
  consumed: 512,
  parLevel: 400,
  store: 'HK Main Store',
  updatedAt: 'Jul 30, 08:40',
  updatedBy: 'LINH.NT'
},
{
  code: 'AM-1004',
  name: 'Shaving Kit',
  category: 'Amenities',
  unit: 'Set',
  opening: 300,
  received: 0,
  issued: 296,
  consumed: 281,
  parLevel: 250,
  store: 'HK Main Store',
  updatedAt: 'Jul 29, 17:05',
  updatedBy: 'LINH.NT'
},
{
  code: 'AM-1005',
  name: 'Slipper Disposable',
  category: 'Amenities',
  unit: 'Pair',
  opening: 900,
  received: 300,
  issued: 1200,
  consumed: 1164,
  parLevel: 450,
  store: 'HK Main Store',
  updatedAt: 'Jul 30, 07:55',
  updatedBy: 'AIV'
},
{
  code: 'LN-2001',
  name: 'Bath Towel 70x140',
  category: 'Linen',
  unit: 'Pcs',
  opening: 1450,
  received: 260,
  issued: 980,
  consumed: 940,
  parLevel: 700,
  store: 'Linen Room',
  updatedAt: 'Jul 30, 06:30',
  updatedBy: 'HOA.PT'
},
{
  code: 'LN-2002',
  name: 'Hand Towel 40x70',
  category: 'Linen',
  unit: 'Pcs',
  opening: 1100,
  received: 0,
  issued: 690,
  consumed: 662,
  parLevel: 500,
  store: 'Linen Room',
  updatedAt: 'Jul 30, 06:30',
  updatedBy: 'HOA.PT'
},
{
  code: 'LN-2003',
  name: 'Bed Sheet King',
  category: 'Linen',
  unit: 'Pcs',
  opening: 620,
  received: 60,
  issued: 520,
  consumed: 498,
  parLevel: 300,
  store: 'Linen Room',
  updatedAt: 'Jul 29, 19:20',
  updatedBy: 'HOA.PT'
},
{
  code: 'LN-2004',
  name: 'Duvet Cover Twin',
  category: 'Linen',
  unit: 'Pcs',
  opening: 340,
  received: 0,
  issued: 268,
  consumed: 254,
  parLevel: 180,
  store: 'Linen Room',
  updatedAt: 'Jul 29, 19:20',
  updatedBy: 'HOA.PT'
},
{
  code: 'LN-2005',
  name: 'Pillow Case Standard',
  category: 'Linen',
  unit: 'Pcs',
  opening: 980,
  received: 120,
  issued: 1100,
  consumed: 1064,
  parLevel: 420,
  store: 'Linen Room',
  updatedAt: 'Jul 30, 05:45',
  updatedBy: 'HOA.PT'
},
{
  code: 'MB-3001',
  name: 'Mineral Water 500ml',
  category: 'Minibar',
  unit: 'Btl',
  opening: 1500,
  received: 600,
  issued: 1180,
  consumed: 1142,
  parLevel: 800,
  store: 'Minibar Store',
  updatedAt: 'Jul 30, 10:02',
  updatedBy: 'AIV'
},
{
  code: 'MB-3002',
  name: 'Heineken Can 330ml',
  category: 'Minibar',
  unit: 'Can',
  opening: 540,
  received: 0,
  issued: 402,
  consumed: 386,
  parLevel: 240,
  store: 'Minibar Store',
  updatedAt: 'Jul 30, 10:02',
  updatedBy: 'AIV'
},
{
  code: 'MB-3003',
  name: 'Coca-Cola Can 330ml',
  category: 'Minibar',
  unit: 'Can',
  opening: 480,
  received: 120,
  issued: 530,
  consumed: 512,
  parLevel: 220,
  store: 'Minibar Store',
  updatedAt: 'Jul 30, 10:02',
  updatedBy: 'AIV'
},
{
  code: 'MB-3004',
  name: 'Salted Cashew 40g',
  category: 'Minibar',
  unit: 'Pack',
  opening: 300,
  received: 0,
  issued: 296,
  consumed: 290,
  parLevel: 160,
  store: 'Minibar Store',
  updatedAt: 'Jul 29, 21:10',
  updatedBy: 'TUAN.VM'
},
{
  code: 'MB-3005',
  name: 'Instant Coffee Stick',
  category: 'Minibar',
  unit: 'Stick',
  opening: 1600,
  received: 400,
  issued: 1220,
  consumed: 1180,
  parLevel: 700,
  store: 'Minibar Store',
  updatedAt: 'Jul 30, 08:15',
  updatedBy: 'TUAN.VM'
},
{
  code: 'LD-4001',
  name: 'Laundry Bag Paper',
  category: 'Laundry',
  unit: 'Pcs',
  opening: 620,
  received: 0,
  issued: 470,
  consumed: 442,
  parLevel: 260,
  store: 'Laundry Store',
  updatedAt: 'Jul 29, 16:40',
  updatedBy: 'TUAN.VM'
},
{
  code: 'LD-4002',
  name: 'Laundry List Form',
  category: 'Laundry',
  unit: 'Pcs',
  opening: 400,
  received: 0,
  issued: 388,
  consumed: 372,
  parLevel: 200,
  store: 'Laundry Store',
  updatedAt: 'Jul 29, 16:40',
  updatedBy: 'TUAN.VM'
},
{
  code: 'LD-4003',
  name: 'Garment Hanger Wood',
  category: 'Laundry',
  unit: 'Pcs',
  opening: 520,
  received: 180,
  issued: 700,
  consumed: 684,
  parLevel: 240,
  store: 'Laundry Store',
  updatedAt: 'Jul 30, 07:20',
  updatedBy: 'TUAN.VM'
},
{
  code: 'CH-5001',
  name: 'Glass Cleaner 5L',
  category: 'Chemicals',
  unit: 'Can',
  opening: 46,
  received: 12,
  issued: 28,
  consumed: 26,
  parLevel: 20,
  store: 'Chemical Store',
  updatedAt: 'Jul 30, 08:05',
  updatedBy: 'LINH.NT'
},
{
  code: 'CH-5002',
  name: 'Bathroom Descaler 5L',
  category: 'Chemicals',
  unit: 'Can',
  opening: 30,
  received: 0,
  issued: 24,
  consumed: 22,
  parLevel: 14,
  store: 'Chemical Store',
  updatedAt: 'Jul 29, 15:30',
  updatedBy: 'LINH.NT'
},
{
  code: 'CH-5003',
  name: 'Floor Disinfectant 5L',
  category: 'Chemicals',
  unit: 'Can',
  opening: 24,
  received: 0,
  issued: 24,
  consumed: 23,
  parLevel: 12,
  store: 'Chemical Store',
  updatedAt: 'Jul 29, 15:30',
  updatedBy: 'LINH.NT'
},
{
  code: 'CH-5004',
  name: 'Air Freshener Spray',
  category: 'Chemicals',
  unit: 'Btl',
  opening: 120,
  received: 36,
  issued: 64,
  consumed: 58,
  parLevel: 40,
  store: 'Chemical Store',
  updatedAt: 'Jul 30, 08:05',
  updatedBy: 'LINH.NT'
},
{
  code: 'HK-6001',
  name: 'Microfiber Cloth',
  category: 'HK Supplies',
  unit: 'Pcs',
  opening: 420,
  received: 100,
  issued: 300,
  consumed: 286,
  parLevel: 180,
  store: 'HK Main Store',
  updatedAt: 'Jul 30, 09:40',
  updatedBy: 'HOA.PT'
},
{
  code: 'HK-6002',
  name: 'Garbage Liner 60x80',
  category: 'HK Supplies',
  unit: 'Pcs',
  opening: 900,
  received: 0,
  issued: 780,
  consumed: 762,
  parLevel: 350,
  store: 'HK Main Store',
  updatedAt: 'Jul 30, 09:40',
  updatedBy: 'HOA.PT'
},
{
  code: 'HK-6003',
  name: 'Rubber Glove Pair',
  category: 'HK Supplies',
  unit: 'Pair',
  opening: 160,
  received: 0,
  issued: 160,
  consumed: 154,
  parLevel: 60,
  store: 'HK Main Store',
  updatedAt: 'Jul 29, 14:10',
  updatedBy: 'HOA.PT'
},
{
  code: 'HK-6004',
  name: 'Toilet Brush',
  category: 'HK Supplies',
  unit: 'Pcs',
  opening: 90,
  received: 24,
  issued: 48,
  consumed: 44,
  parLevel: 36,
  store: 'HK Main Store',
  updatedAt: 'Jul 30, 09:40',
  updatedBy: 'HOA.PT'
},
{
  code: 'AM-1001-F1',
  name: 'Shampoo 30ml — Floor 1 pantry',
  category: 'Amenities',
  unit: 'Btl',
  opening: 60,
  received: 180,
  issued: 176,
  consumed: 170,
  parLevel: 80,
  store: 'HK Floor 1',
  updatedAt: 'Jul 30, 11:05',
  updatedBy: 'HOA.PT'
},
{
  code: 'AM-1003-F1',
  name: 'Dental Kit — Floor 1 pantry',
  category: 'Amenities',
  unit: 'Set',
  opening: 40,
  received: 120,
  issued: 96,
  consumed: 92,
  parLevel: 60,
  store: 'HK Floor 1',
  updatedAt: 'Jul 30, 11:05',
  updatedBy: 'HOA.PT'
},
{
  code: 'LN-2001-F2',
  name: 'Bath Towel 70x140 — Floor 2 pantry',
  category: 'Linen',
  unit: 'Pcs',
  opening: 120,
  received: 220,
  issued: 210,
  consumed: 204,
  parLevel: 140,
  store: 'HK Floor 2',
  updatedAt: 'Jul 30, 10:50',
  updatedBy: 'LINH.NT'
},
{
  code: 'MB-3001-F2',
  name: 'Mineral Water 500ml — Floor 2 pantry',
  category: 'Minibar',
  unit: 'Btl',
  opening: 90,
  received: 260,
  issued: 248,
  consumed: 240,
  parLevel: 100,
  store: 'HK Floor 2',
  updatedAt: 'Jul 30, 10:50',
  updatedBy: 'LINH.NT'
},
{
  code: 'AM-1005-F3',
  name: 'Slipper Disposable — Floor 3 pantry',
  category: 'Amenities',
  unit: 'Pair',
  opening: 70,
  received: 150,
  issued: 214,
  consumed: 208,
  parLevel: 90,
  store: 'HK Floor 3',
  updatedAt: 'Jul 30, 09:30',
  updatedBy: 'TUAN.VM'
},
{
  code: 'HK-6001-F3',
  name: 'Microfiber Cloth — Floor 3 pantry',
  category: 'HK Supplies',
  unit: 'Pcs',
  opening: 50,
  received: 60,
  issued: 72,
  consumed: 66,
  parLevel: 40,
  store: 'HK Floor 3',
  updatedAt: 'Jul 30, 09:30',
  updatedBy: 'TUAN.VM'
}];


export const stockStores = ['HK Main Store', 'Linen Room', 'Minibar Store', 'Laundry Store', 'Chemical Store'];

/** Every place that can hold stock: source warehouses plus the floor pantries. */
export const stockLocations = [...stockStores, 'HK Floor 1', 'HK Floor 2', 'HK Floor 3'];

/** Operational destinations that hold issued stock (never the source warehouse). */
export const stockDestinations = ['HK Floor 3', 'HK Floor 5', 'HK Floor 8', 'Laundry Dept.', 'Public Area Team'];

export type MovementType =
'Receiving' |
'Issue' |
'Transfer' |
'Consumption' |
'Return' |
'Adjustment' |
'Damage' |
'Loss';

export type MovementRow = {
  id: string;
  datetime: string;
  type: MovementType;
  reference: string;
  from: string;
  to: string;
  quantity: number;
  user: string;
};

/** Deterministic movement trail derived from the item's period figures. */
export function itemMovements(item: StockItem): MovementRow[] {
  const rows: MovementRow[] = [];
  if (item.received > 0) {
    rows.push({
      id: `${item.code}-rcv`,
      datetime: 'Jul 28, 08:20',
      type: 'Receiving',
      reference: `GRN-${item.code.slice(-4)}-01`,
      from: 'Supplier',
      to: item.store,
      quantity: item.received,
      user: 'AIV'
    });
  }
  const firstIssue = Math.round(item.issued * 0.6);
  const secondIssue = item.issued - firstIssue;
  if (firstIssue > 0) {
    rows.push({
      id: `${item.code}-iss-1`,
      datetime: 'Jul 29, 07:05',
      type: 'Issue',
      reference: `ISS-${item.code.slice(-4)}-11`,
      from: item.store,
      to: 'HK Floor 5',
      quantity: firstIssue,
      user: 'HOA.PT'
    });
  }
  if (secondIssue > 0) {
    rows.push({
      id: `${item.code}-iss-2`,
      datetime: 'Jul 30, 06:45',
      type: 'Issue',
      reference: `ISS-${item.code.slice(-4)}-12`,
      from: item.store,
      to: 'HK Floor 8',
      quantity: secondIssue,
      user: 'LINH.NT'
    });
  }
  const returned = returnedQty(item);
  if (returned > 0) {
    rows.push({
      id: `${item.code}-ret`,
      datetime: 'Jul 30, 12:15',
      type: 'Return',
      reference: `RT-${item.code.slice(-4)}-04`,
      from: 'HK Floor 5',
      to: item.store,
      quantity: returned,
      user: 'HOA.PT'
    });
  }
  if (item.consumed > 0) {
    rows.push({
      id: `${item.code}-con`,
      datetime: 'Jul 30, 15:10',
      type: 'Consumption',
      reference: `CON-${item.code.slice(-4)}-30`,
      from: 'HK Floor 5 / 8',
      to: 'Rooms',
      quantity: item.consumed,
      user: 'HK Shift A'
    });
  }
  const adjusted = adjustedQty(item);
  rows.push({
    id: `${item.code}-adj`,
    datetime: 'Jul 30, 17:40',
    type: adjusted < 0 ? 'Adjustment' : 'Return',
    reference: `ADJ-${item.code.slice(-4)}-07`,
    from: adjusted < 0 ? item.store : 'Variance review',
    to: adjusted < 0 ? 'Variance review' : item.store,
    quantity: Math.abs(adjusted),
    user: 'LINH.NT'
  });
  return rows;
}

export type UsageRow = {
  location: string;
  roomType: string;
  shift: string;
  expected: number;
  actual: number;
};

/** Expected vs actual usage per floor, derived from the consumed quantity. */
export function itemUsage(item: StockItem): UsageRow[] {
  const split = [0.45, 0.33, 0.22];
  const drift = [1.04, 0.97, 1.08];
  return ['HK Floor 3', 'HK Floor 5', 'HK Floor 8'].map((location, index) => {
    const actual = Math.round(item.consumed * split[index]);
    return {
      location,
      roomType: ['Standard', 'Deluxe', 'Suite'][index],
      shift: ['Shift A', 'Shift B', 'Shift A'][index],
      expected: Math.round(actual * drift[index]),
      actual
    };
  });
}

export type AdjustmentRow = {
  id: string;
  date: string;
  quantity: number;
  reason: string;
  note: string;
  approvedBy: string;
};

/** Adjustment history shown on Stock Detail. */
export function itemAdjustments(item: StockItem): AdjustmentRow[] {
  const base = Math.max(1, Math.round(item.parLevel * 0.02));
  return [
  {
    id: `${item.code}-adj-1`,
    date: 'Jul 26',
    quantity: -base,
    reason: 'Damaged',
    note: 'Packaging torn in transit.',
    approvedBy: 'HK Manager'
  },
  {
    id: `${item.code}-adj-2`,
    date: 'Jul 22',
    quantity: base,
    reason: 'Returned',
    note: 'Unused stock returned from Floor 3.',
    approvedBy: 'HK Manager'
  }];

}