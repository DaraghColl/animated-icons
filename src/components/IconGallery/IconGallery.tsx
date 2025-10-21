import { motion } from 'motion/react';
import { getAllIcons } from '../../icons';

const allIcons = getAllIcons();

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.75 },
  },
};

const animationItemVariants = {
  hidden: { scale: 0, y: 20 },
  show: { scale: 1, y: 0 },
};

const IconGallery = () => {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="mt-20 grid grid-cols-3 gap-10 md:grid-cols-6"
    >
      {allIcons.map(icon => (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          variants={animationItemVariants}
          transition={{ duration: 0.1, type: 'spring', stiffness: 100 }}
          key={icon.id}
          className="example-trigger relative w-fit cursor-pointer rounded bg-neutral-50 p-4 shadow-sm dark:border dark:border-neutral-900 dark:bg-neutral-950"
          aria-label={`Icon: ${icon.title} - click to view code`}
        >
          <div
            dangerouslySetInnerHTML={{ __html: icon.svg }}
            style={{ width: '100%', height: '100%' }}
          />
        </motion.button>
      ))}
    </motion.div>
  );
};

export { IconGallery };
