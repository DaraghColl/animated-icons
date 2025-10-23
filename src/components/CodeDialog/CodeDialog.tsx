import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { toast } from 'sonner';
import { Clipboard, XCircle } from 'lucide-react';
import { Highlight, themes } from 'prism-react-renderer';
import { useCodeDialog } from '@/context/CodeDialog/useCodeDialog';

const copyCode = (code: string) => {
  try {
    navigator.clipboard.writeText(code);
    toast('Code copied to clipboard', {
      className: 'bg-red-900',
      duration: 3000,
      icon: <Clipboard />,
    });
  } catch (error) {
    console.error('Failed to access clipboard: ', error);
    return;
  }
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
            className="absolute top-4 right-4 cursor-pointer rounded-sm bg-neutral-900 p-1 text-sm font-medium text-neutral-50 transition-transform duration-300 ease-in-out hover:scale-110 dark:bg-neutral-50 dark:text-neutral-950"
            onClick={closeDialog}
            aria-label="Close code dialog"
          >
            <XCircle size={16} />
          </button>

          <div className="mt-4 p-4">
            <div>
              {[svg, css].map((code, index) => (
                <div key={index} className="mb-8 p-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold">{index === 0 ? 'SVG' : 'CSS'}</h2>
                    <button
                      onClick={() => copyCode(code)}
                      className="cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110"
                    >
                      <Clipboard />
                    </button>
                  </div>
                  <Highlight
                    theme={themes.vsDark}
                    code={code}
                    language={index === 0 ? 'html' : 'css'}
                  >
                    {({ className, style, tokens, getLineProps, getTokenProps }) => (
                      <pre
                        className={`${className} overflow-auto rounded p-4 text-xs`}
                        style={{ ...style, backgroundColor: 'transparent' }}
                      >
                        {tokens.map((line, i) => (
                          <div key={i} {...getLineProps({ line })}>
                            {line.map((token, key) => (
                              <span key={key} {...getTokenProps({ token })} />
                            ))}
                          </div>
                        ))}
                      </pre>
                    )}
                  </Highlight>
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
