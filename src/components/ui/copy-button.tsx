'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCheck, CopyIcon } from 'lucide-react';

import {
  Button,
  buttonVariants,
} from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useControlledState } from '@/hooks/use-controlled-state';

type CopyButtonProps = Omit<React.ComponentProps<typeof Button>, 'children'> &
  VariantProps<typeof buttonVariants> & {
    content: string;
    copied?: boolean;
    initialText?: string;
    copiedText?: string;
    onCopiedChange?: (copied: boolean, content?: string) => void;
    delay?: number;
  };

function CopyButton({
  className,
  content,
  copied,
  initialText,
  copiedText,
  onCopiedChange,
  onClick,
  variant,
  size,
  delay = 3000,
  ...props
}: CopyButtonProps) {
  const [isCopied, setIsCopied] = useControlledState({
    value: copied,
    onChange: onCopiedChange,
  });

  const handleCopy = React.useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      if (copied) return;
      if (content) {
        navigator.clipboard
          .writeText(content)
          .then(() => {
            setIsCopied(true);
            onCopiedChange?.(true, content);
            setTimeout(() => {
              setIsCopied(false);
              onCopiedChange?.(false);
            }, delay);
          })
          .catch((error) => {
            console.error('Error copying command', error);
          });
      }
    },
    [onClick, copied, content, setIsCopied, onCopiedChange, delay],
  );

  const Icon = isCopied ? CheckCheck : CopyIcon;

  return (
    <Button
      data-slot="copy-button"
      className={cn(className)}
      onClick={handleCopy}
      variant={variant}
      size={size}
      {...props}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isCopied ? 'check' : 'copy'}
          className="flex items-center gap-2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
        >
          <Icon className="size-4" />
          {(initialText || copiedText) && (
            <span>{isCopied ? copiedText : initialText}</span>
          )}
        </motion.span>
      </AnimatePresence>
    </Button>
  );
}

export { CopyButton, type CopyButtonProps };
