import { useContext } from 'react';
import { CodeDialogContext } from './CodeDialog';

const useCodeDialog = () => {
  const context = useContext(CodeDialogContext);
  if (!context) {
    throw new Error('useCodeDialog must be used within a CodeDialogProvider');
  }
  return context;
};

export { useCodeDialog };
