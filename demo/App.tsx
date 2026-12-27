import { useSyncExternalStore } from 'react';
import { ImportLine } from './ImportLine.js';
import { components } from './components.js';
import logo from './logo.svg';

function subscribeToHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

export function App() {
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash.slice(1));
  const current = components.find(({ id }) => id === hash) ?? components[0];

  return (
    <div className="grid h-screen min-w-[1024px] grid-cols-[232px_minmax(0,1fr)] overflow-hidden">
      <aside className="flex flex-col gap-7 overflow-y-auto overscroll-contain border-r border-[#d8e2de] bg-white px-4 py-6">
        <div className="flex items-center gap-2.5 px-2 text-[17px] font-[650] tracking-[-0.01em]">
          <img src={logo} alt="" width="32" height="32" />
          Shared Repo
        </div>
        <nav aria-label="Components" className="flex flex-col gap-1">
          {components.map(({ id, name }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={id === current.id ? 'page' : undefined}
              className="rounded-[9px] px-3 py-2 text-[15px] text-[#55645f] hover:bg-[#eef3f1] hover:text-[#13201d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b7a6f] aria-[current=page]:bg-[#dcefea] aria-[current=page]:font-semibold aria-[current=page]:text-[#0b7a6f]"
            >
              {name}
            </a>
          ))}
        </nav>
      </aside>
      <main key={current.id} className="overflow-y-auto [scrollbar-gutter:stable]">
        <div className="mx-auto max-w-[1080px] px-10 pt-12 pb-24">
          <header className="mb-9">
            <h1 className="text-[44px] leading-[1.1] font-bold tracking-[-0.03em]">
              {current.name}
            </h1>
            <p className="mt-2.5 mb-5 max-w-[52ch] text-[17px] text-[#55645f]">{current.description}</p>
            <ImportLine code={current.code} />
          </header>
          <current.Demo />
        </div>
      </main>
    </div>
  );
}
