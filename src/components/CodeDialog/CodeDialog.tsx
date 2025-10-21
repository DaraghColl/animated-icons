import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Clipboard, XCircle } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useCodeDialog } from '@/context/CodeDialog/useCodeDialog';

const copyCode = (code: string) => {
  navigator.clipboard.writeText(code).catch(err => {
    console.error('Failed to copy code: ', err);
  });
};

const CodeDialog = () => {
  const { isOpen, closeDialog, svg, css } = useCodeDialog();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        closeDialog();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeDialog]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.dialog
          open={isOpen}
          onClose={closeDialog}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          transition={{ duration: 0.3, type: 'tween' }}
          className="fixed top-1/2 left-1/2 z-20 max-h-[80vh] min-h-[80%] w-11/12 max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-lg border border-neutral-200 bg-white p-6 shadow-lg dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200"
        >
          <button
            className="absolute top-4 right-4 cursor-pointer rounded-lg bg-neutral-900 p-1 px-4 py-2 text-sm font-medium text-neutral-50 dark:bg-neutral-50 dark:text-neutral-950"
            onClick={closeDialog}
            aria-label="Close code dialog"
          >
            <XCircle />
          </button>

          <div className="mt-20 p-4">
            <div>
              {[svg, css].map((code, index) => (
                <div key={index} className="mb-8 p-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold">{index === 0 ? 'SVG' : 'CSS'}</h2>
                    <button onClick={() => copyCode(code)}>
                      <Clipboard />
                    </button>
                  </div>
                  <motion.div className="rounded p-4 text-xs dark:bg-neutral-950 [&_code]:!bg-transparent [&_pre]:!bg-transparent">
                    <SyntaxHighlighter
                      language={code === svg ? 'html' : 'css'}
                      style={vscDarkPlus}
                      customStyle={{
                        backgroundColor: 'transparent',
                      }}
                      wrapLines={true}
                    >
                      {code}
                    </SyntaxHighlighter>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </motion.dialog>
      )}
    </AnimatePresence>
  );
};

export { CodeDialog };
