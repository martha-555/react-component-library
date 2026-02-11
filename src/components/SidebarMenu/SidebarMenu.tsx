import { useState, useCallback, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ChevronRightIcon from '../../assets/icons/chevron-right.svg?react';
import CloseIcon from '../../assets/icons/close.svg?react';

export interface MenuItem {
  label: string;
  href?: string;
  icon?: ReactNode;
  children?: MenuItem[];
}

export interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItem[];
}

const sidebarVariants = {
  closed: { x: '100%' },
  open: { x: 0 },
};

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

function AnimatedChevron({ isOpen }: { isOpen: boolean }) {
  return (
    <motion.span
      animate={{ rotate: isOpen ? 90 : 0 }}
      transition={{ duration: 0.2 }}
      className="shrink-0"
    >
      <ChevronRightIcon className="h-4 w-4" />
    </motion.span>
  );
}

function MenuItemComponent({ item, depth }: { item: MenuItem; depth: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  const toggleExpand = useCallback(() => {
    setIsExpanded((prev) => !prev);
  }, []);

  const paddingLeft = 16 + depth * 16;

  const content = (
    <div className="flex items-center gap-3">
      {item.icon && <span className="shrink-0">{item.icon}</span>}
      <span className="flex-1 truncate">{item.label}</span>
      {hasChildren && <AnimatedChevron isOpen={isExpanded} />}
    </div>
  );

  return (
    <li>
      {item.href && !hasChildren ? (
        <a
          href={item.href}
          className="block rounded-md px-4 py-2.5 text-sm text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900"
          style={{ paddingLeft }}
        >
          {content}
        </a>
      ) : (
        <button
          type="button"
          onClick={hasChildren ? toggleExpand : undefined}
          className="w-full rounded-md px-4 py-2.5 text-left text-sm text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900"
          style={{ paddingLeft }}
        >
          {content}
        </button>
      )}

      <AnimatePresence initial={false}>
        {hasChildren && isExpanded && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            {item.children!.map((child, index) => (
              <MenuItemComponent
                key={`${child.label}-${index}`}
                item={child}
                depth={depth + 1}
              />
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

const SidebarMenu = ({ isOpen, onClose, items }: SidebarMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-40">
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/40"
            onClick={onClose}
          />

          <motion.nav
            variants={sidebarVariants}
            initial="closed"
            animate="open"
            exit="closed"
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="absolute right-0 top-0 flex h-full w-80 flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-gray-200 px-4 py-4">
              <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded-md p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <ul className="flex-1 overflow-y-auto px-2 py-3">
              {items.map((item, index) => (
                <MenuItemComponent
                  key={`${item.label}-${index}`}
                  item={item}
                  depth={0}
                />
              ))}
            </ul>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SidebarMenu;
