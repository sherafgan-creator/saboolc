import type { HTMLAttributes, ReactNode } from 'react'

type CardProps = HTMLAttributes<HTMLDivElement> & { children: ReactNode }

export function Card({ className = '', children, ...props }: CardProps) {
  return <section className={`card ${className}`.trim()} {...props}>{children}</section>
}