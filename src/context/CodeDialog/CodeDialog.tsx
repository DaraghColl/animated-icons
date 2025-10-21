import { createContext, useState } from 'react';
import type { ReactNode } from 'react';

interface CodeDialogContextType {
  isOpen: boolean;
  svg: string;
  css: string;
  openDialog: () => void;
  closeDialog: () => void;
  setSvg: (svg: string) => void;
  setCss: (css: string) => void;
}

const CodeDialogContext = createContext<CodeDialogContextType | undefined>(undefined);

interface CodeDialogProviderProps {
  children: ReactNode;
}

const CodeDialogProvider: React.FC<CodeDialogProviderProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [svg, setSvg] = useState('');
  const [css, setCss] = useState('');

  const openDialog = () => setIsOpen(true);
  const closeDialog = () => setIsOpen(false);

  return (
    <CodeDialogContext.Provider
      value={{ isOpen, svg, css, openDialog, closeDialog, setSvg, setCss }}
    >
      {children}
    </CodeDialogContext.Provider>
  );
};

export { CodeDialogProvider, CodeDialogContext };
