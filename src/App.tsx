import { IconGallery } from './components/IconGallery/IconGallery';
import { GlobalIconStyles } from './components/GlobalStyles/GlobalIconStyles';
import { ThemeToggle } from './components/ThemeToggle/ThemeToggle';

function App() {
  return (
    <div className="mx-auto min-h-screen max-w-4xl p-8">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
      {/* Header */}
      <div className="mt-5 mb-10 text-center">
        <h1 className="mb-10 text-center text-7xl">Animated Icons</h1>
        <p className="text-lg">
          Zero dependency, css animated icons based on{' '}
          <a
            href="https://lucide.dev/icons/"
            className="text-indigo-600 underline dark:text-indigo-400"
            target="_blank"
          >
            lucide icons
          </a>
        </p>
      </div>
      <GlobalIconStyles />

      <p className="mt-10 text-center text-sm text-neutral-600 dark:text-neutral-200">
        hover to animate - click to get code
      </p>
      <IconGallery />
    </div>
  );
}

export default App;
