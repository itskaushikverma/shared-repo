import { useState } from 'react';
import { Button } from '../../src/index.js';
import { Example } from '../Example.js';
import { Icon } from '../Icon.js';
import search from '../icons/search.svg?no-inline';

const base =
  'justify-center rounded-[10px] border border-transparent px-2.5 py-[5px] text-sm font-medium ' +
  'transition-colors enabled:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b7a6f] ' +
  '[&>svg]:size-4 [&>svg]:shrink-0';
const solid = `${base} bg-[#13201d] text-white enabled:hover:bg-[#13201d]/85`;
const outline = `${base} border-[#d8e2de] bg-white text-[#13201d] enabled:hover:bg-[#eef3f1]`;

export function ButtonDemo() {
  const [loading, setLoading] = useState(false);

  const load = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      <Example title="Solid">
        <Button className={solid}>Save</Button>
      </Example>
      <Example title="Ripple">
        <Button className={solid}>With ripple</Button>
        <Button className={solid} disableRipple>
          Without ripple
        </Button>
      </Example>
      <Example title="Colors" wide>
        <Button className={`${base} bg-[#0b7a6f] text-white enabled:hover:bg-[#0b7a6f]/85`}>
          Accent
        </Button>
        <Button className={`${base} bg-red-600 text-white enabled:hover:bg-red-700`}>Red</Button>
        <Button className={`${base} bg-red-100 text-red-700 enabled:hover:bg-red-200`}>
          Soft red
        </Button>
        <Button className={outline}>Outline</Button>
        <Button className={`${base} text-[#13201d] enabled:hover:bg-[#eef3f1]`}>Ghost</Button>
        <Button className={`${base} text-[#0b7a6f] underline-offset-4 enabled:hover:underline`}>
          Link
        </Button>
      </Example>
      <Example title="Sizes">
        <Button className={`${solid} px-2 py-0.5 text-xs`}>Small</Button>
        <Button className={solid}>Medium</Button>
        <Button className={`${solid} px-5 py-2.5 text-base`}>Large</Button>
      </Example>
      <Example title="Shapes">
        <Button className={`${solid} rounded-none`}>Square</Button>
        <Button className={`${solid} rounded-full px-4`}>Pill</Button>
        <Button className={`${solid} size-9 rounded-full p-0`} aria-label="Search">
          <Icon src={search} />
        </Button>
      </Example>
      <Example title="Disabled">
        <Button className={solid} disabled>
          Solid
        </Button>
        <Button className={outline} disabled>
          Outline
        </Button>
      </Example>
      <Example title="Loading">
        <Button className={solid} loading disabled>
          Saving
        </Button>
        <Button className={`${solid} size-9 p-0`} loading disabled aria-label="Search">
          <Icon src={search} />
        </Button>
        <Button className={outline} loading={loading} disabled={loading} onClick={load}>
          Click to load
        </Button>
      </Example>
      <Example title="With an icon">
        <Button className={solid}>
          <Icon src={search} />
          Search
        </Button>
        <Button className={outline}>
          Search
          <Icon src={search} />
        </Button>
      </Example>
      <Example title="Long label">
        <div className="max-w-60">
          <Button className={solid}>Continue and accept the updated terms and conditions</Button>
        </div>
      </Example>
    </div>
  );
}
