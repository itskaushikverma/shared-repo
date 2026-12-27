import { Button, ToastPosition, useToast } from '../../src/index.js';
import { Example } from '../Example.js';

const outline =
  'rounded-[10px] border border-[#d8e2de] bg-white px-2.5 py-[5px] text-sm font-medium text-[#13201d] ' +
  'cursor-pointer transition-colors hover:bg-[#eef3f1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b7a6f]';

export function ToastDemo() {
  const toast = useToast();

  return (
    <div className="grid grid-cols-2 gap-4">
      <Example title="Types" wide>
        <Button className={outline} onClick={() => toast.normal('Normal toast')}>
          Normal
        </Button>
        <Button className={outline} onClick={() => toast.success('Success toast')}>
          Success
        </Button>
        <Button className={outline} onClick={() => toast.error('Error toast')}>
          Error
        </Button>
      </Example>
      <Example title="Positions">
        {Object.values(ToastPosition).map((position) => (
          <Button
            key={position}
            className={outline}
            onClick={() => toast.normal(position, { position })}
          >
            {position}
          </Button>
        ))}
      </Example>
      <Example title="Options">
        <Button className={outline} onClick={() => toast.normal('Gone in 1 second', 1000)}>
          1 second
        </Button>
        <Button className={outline} onClick={() => toast.normal('Close me', { duration: 0 })}>
          Stays open
        </Button>
        <Button
          className={outline}
          onClick={() => toast.normal('Copy this text', { showCopyButton: true })}
        >
          Copy button
        </Button>
        <Button
          className={outline}
          onClick={() =>
            toast.normal('Custom colors', { backgroundColor: '#0f766e', textColor: '#ecfdf5' })
          }
        >
          Custom colors
        </Button>
      </Example>
    </div>
  );
}
