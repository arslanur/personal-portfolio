import { cn } from '../ui/Button';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    id?: string;
    containerClassName?: string;
}

export function Section({ className, containerClassName, children, ...props }: SectionProps) {
    return (
        <section className={cn('py-16 md:py-24', className)} {...props}>
            <div className={cn('container mx-auto px-4 md:px-6 max-w-5xl', containerClassName)}>
                {children}
            </div>
        </section>
    );
}
