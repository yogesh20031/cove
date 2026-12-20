import { Fragment } from 'react'
import { cn } from '@/lib/cn'

type SplitHeadingProps = {
  as: 'h1' | 'h2' | 'h3'
  children: string
  id?: string
  className?: string
}

// The words rise out of a mask. Screen readers get the plain sentence; the masked copy is hidden from them.
export function SplitHeading({ as: Tag, children, id, className }: SplitHeadingProps) {
  return (
    <Tag id={id} className={cn('serif', className)} data-split>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {children.split(' ').map((word, index) => (
          <Fragment key={index}>
            {index > 0 && ' '}
            <span className="split-word">
              <span>{word}</span>
            </span>
          </Fragment>
        ))}
      </span>
    </Tag>
  )
}
