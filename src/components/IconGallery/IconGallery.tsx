import { motion } from 'motion/react';
import { IconItem } from '../IconItem/IconItem';
import { getAllIcons } from '../../icons';

const allIcons = getAllIcons();

const galleryVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.75 },
  },
};

const IconGallery = () => {
  return (
    <motion.div
      variants={galleryVariants}
      initial="hidden"
      animate="show"
      className="mt-20 grid grid-cols-3 gap-10 md:grid-cols-6"
    >
      {allIcons.map(icon => (
        <IconItem key={icon.id} icon={icon} />
      ))}
    </motion.div>
  );
};

export { IconGallery };
