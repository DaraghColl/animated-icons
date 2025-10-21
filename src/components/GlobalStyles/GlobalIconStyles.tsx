import React from 'react';
import { getAllIconsCSS } from '../../icons';

const GlobalIconStyles: React.FC = () => {
  const allCSS = getAllIconsCSS();

  return <style>{allCSS}</style>;
};

export { GlobalIconStyles };
