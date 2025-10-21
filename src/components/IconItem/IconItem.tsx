import { useState } from 'react';
import { motion } from 'motion/react';
import type { AnimatedIcon } from '@/types/icon';
import { useCodeDialog } from '@/context/CodeDialog/useCodeDialog';

const animationItemVariants = {
  hidden: { scale: 0, y: 20 },
  show: { scale: 1, y: 0 },
};

const IconItem = ({ icon }: { icon: AnimatedIcon }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { openDialog, setSvg, setCss } = useCodeDialog();

  const handleOpenCodeDialog = () => {
    setSvg(icon.svg);
    setCss(icon.css);
    openDialog();
  };

  return (
    <motion.button
      key={icon.id}
      className={`${isHovered ? 'animated' : ''} relative w-fit cursor-pointer rounded bg-neutral-50 p-4 shadow-sm dark:border dark:border-neutral-900 dark:bg-neutral-950`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      variants={animationItemVariants}
      transition={{ duration: 0.1, type: 'spring', stiffness: 100 }}
      onClick={handleOpenCodeDialog}
      aria-label={`Icon: ${icon.title} - click to view code`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        dangerouslySetInnerHTML={{ __html: icon.svg }}
        style={{ width: '100%', height: '100%' }}
      />
    </motion.button>
  );
};

export { IconItem };
