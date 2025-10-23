import { lazy, Suspense, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Toaster } from 'sonner';
import { IconGallery } from './components/IconGallery/IconGallery';
import { GlobalIconStyles } from './components/GlobalStyles/GlobalIconStyles';
import { ThemeToggle } from './components/ThemeToggle/ThemeToggle';
import { CodeDialogProvider } from './context/CodeDialog/CodeDialog';

const CodeDialog = lazy(() =>
  import('./components/CodeDialog/CodeDialog').then(module => ({ default: module.CodeDialog }))
);

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <CodeDialogProvider>
      <div className="mx-auto min-h-screen max-w-4xl p-8">
        <div className="flex justify-end">
          <ThemeToggle />
        </div>
        <Suspense fallback={null}>
          <CodeDialog />
        </Suspense>
        <Toaster theme={theme} />
        {/* Header */}
        <div className="mt-5 mb-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, type: 'tween', stiffness: 50 }}
            className="mb-10 text-center text-7xl"
          >
            Animated Icons
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, type: 'tween', stiffness: 50, delay: 0.25 }}
            className="text-lg"
          >
            Zero dependency, css animated icons based on{' '}
            <a
              href="https://lucide.dev/icons/"
              className="text-indigo-600 underline dark:text-indigo-400"
              target="_blank"
            >
              lucide icons
            </a>
          </motion.p>
        </div>
        <GlobalIconStyles />

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, type: 'tween', stiffness: 50, delay: 0.5 }}
          className="mt-10 text-center text-sm text-neutral-600 dark:text-neutral-200"
        >
          hover to animate - click to get code
        </motion.p>
        <IconGallery />
      </div>
    </CodeDialogProvider>
  );
}

export default App;
