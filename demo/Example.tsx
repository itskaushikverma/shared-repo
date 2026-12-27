import type { ReactNode } from 'react';

interface ExampleProps {
  title: string;
  wide?: boolean;
  children: ReactNode;
}

export function Example({ title, wide, children }: ExampleProps) {
  return (
    <section
      className={`flex flex-col rounded-2xl border border-[#d8e2de] bg-white ${wide ? 'col-span-full' : ''}`}
    >
      <h2 className="px-5 pt-4 text-[14px] font-[550] text-[#55645f]">{title}</h2>
      <div className="flex flex-1 flex-wrap content-start items-center gap-3 px-5 pt-5 pb-6 [&>div:has(>input)]:w-full">
        {children}
      </div>
    </section>
  );
}
