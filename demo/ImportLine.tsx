import { Button, useToast } from '../src/index.js';

export function ImportLine({ code }: { code: string }) {
  const toast = useToast();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success('Import copied');
    } catch {
      toast.error('Could not copy. Select the text instead.');
    }
  };

  return (
    <div className="inline-flex max-w-full items-center gap-2 rounded-xl border border-[#d8e2de] bg-white py-[5px] pr-1.5 pl-3.5">
      <code className="overflow-x-auto font-mono text-[13px] whitespace-nowrap">{code}</code>
      <Button
        className="cursor-pointer rounded-[10px] border border-transparent px-2 py-1 text-sm font-medium text-[#13201d] transition-colors hover:bg-[#eef3f1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b7a6f]"
        onClick={copy}
      >
        Copy
      </Button>
    </div>
  );
}
