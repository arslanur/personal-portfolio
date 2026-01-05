import { cn } from './Button';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'secondary' | 'outline';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
    return (
        <div
            className={cn(
                'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2',
                {
                    'border-transparent bg-slate-100 text-slate-900 hover:bg-slate-200': variant === 'default',
                    'border-transparent bg-slate-800 text-slate-100 hover:bg-slate-700': variant === 'secondary',
                    'text-slate-200 border-slate-700': variant === 'outline',
                },
                className
            )}
            {...props}
        />
    );
}
