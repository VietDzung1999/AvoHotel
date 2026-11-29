import React, { useState } from 'react';
import type { StockItem } from '../data/amenityStock';
import { stockScreens, type StockScreenKey } from '../data/amenityStockNav';
import { ModuleNav, ModuleNavMobile } from '../components/amenityStock/ModuleNav';
import { InventoryScreen } from '../components/amenityStock/InventoryScreen';
import { StockDetailScreen } from '../components/amenityStock/StockDetailScreen';
import { ScreenBlueprint } from '../components/amenityStock/ScreenBlueprint';
import { ModuleMapScreen } from '../components/amenityStock/ModuleMapScreen';

/**
 * Amenity Stock Management shell. Inventory is the entry point; every other
 * screen is reached from the module menu, which keeps the same architecture on
 * laptop (full menu), tablet (icon rail) and mobile (drawer + quick bar).
 */
export function AmenityStockPage() {
  const [screen, setScreen] = useState<StockScreenKey>('inventory');
  const [detailItem, setDetailItem] = useState<StockItem | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const goTo = (key: StockScreenKey) => {
    setScreen(key);
    setMenuOpen(false);
  };

  // Selecting a row opens the drawer in place; the menu entry then shows the same item.
  const openDetail = (item: StockItem) => setDetailItem(item);

  return (
    <main className="flex h-full w-full overflow-hidden bg-slate-100">
      <ModuleNav active={screen} onSelect={goTo} />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <ModuleNavMobile
          active={screen}
          onSelect={goTo}
          open={menuOpen}
          onOpen={() => setMenuOpen(true)}
          onClose={() => setMenuOpen(false)} />
        

        <div className="min-h-0 flex-1">
          {screen === 'inventory' && <InventoryScreen onOpenDetail={openDetail} />}
          {screen === 'stock-detail' &&
          <StockDetailScreen
            item={detailItem}
            onBack={() => goTo('inventory')}
            onOpenMovements={() => goTo('stock-movement')} />

          }
          {screen === 'module-map' && <ModuleMapScreen onNavigate={goTo} />}
          {screen !== 'inventory' && screen !== 'stock-detail' && screen !== 'module-map' &&
          <ScreenBlueprint screen={stockScreens[screen]} onNavigate={goTo} />
          }
        </div>
      </div>
    </main>);

}