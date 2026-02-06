import React from 'react';
import { cn } from '@/lib/utils';
import {
    LucideIcon,
    PlusIcon,
} from 'lucide-react';

type ContactInfoProps = React.ComponentProps<'div'> & {
    icon: LucideIcon;
    label: string;
    value: string;
};

type ContactCardProps = React.ComponentProps<'div'> & {
    title?: string;
    description?: string;
    contactInfo?: ContactInfoProps[];
    formSectionClassName?: string;
};

export function ContactCard({
    title = 'Contact With Us',
    description = 'If you have any questions regarding our Services or need help, please fill out the form here. We do our best to respond within 1 business day.',
    contactInfo,
    className,
    formSectionClassName,
    children,
    ...props
}: ContactCardProps) {
    return (
        <div
            className={cn(
                'bg-black border border-white/20 relative grid h-full w-full shadow-lg md:grid-cols-2 lg:grid-cols-3 rounded-2xl',
                className,
            )}
            {...props}
        >
            <PlusIcon className="absolute -top-3 -left-3 h-6 w-6 text-white/70 drop-shadow-[0_0_4px_white]" />
            <PlusIcon className="absolute -top-3 -right-3 h-6 w-6 text-white/70 drop-shadow-[0_0_4px_white]" />
            <PlusIcon className="absolute -bottom-3 -left-3 h-6 w-6 text-white/70 drop-shadow-[0_0_4px_white]" />
            <PlusIcon className="absolute -right-3 -bottom-3 h-6 w-6 text-white/70 drop-shadow-[0_0_4px_white]" />
            <div className="flex flex-col justify-between lg:col-span-2">
                <div className="relative h-full space-y-4 px-4 py-8 md:p-8">
                    <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl text-white drop-shadow-[0_0_8px_white]">
                        {title}
                    </h1>
                    <p className="text-white/70 max-w-xl text-sm md:text-base lg:text-lg">
                        {description}
                    </p>
                    <div className="grid gap-4 md:grid md:grid-cols-2 lg:grid-cols-3">
                        {contactInfo?.map((info, index) => (
                            <ContactInfo key={index} {...info} />
                        ))}
                    </div>
                </div>
            </div>
            <div
                className={cn(
                    'bg-black flex h-full w-full items-center border-t border-white/10 p-5 md:col-span-1 md:border-t-0 md:border-l rounded-b-2xl md:rounded-bl-none md:rounded-r-2xl',
                    formSectionClassName,
                )}
            >
                {children}
            </div>
        </div>
    );
}

function ContactInfo({
    icon: Icon,
    label,
    value,
    className,
    ...props
}: ContactInfoProps) {
    return (
        <div className={cn('flex items-center gap-3 py-3', className)} {...props}>
            <div className="bg-white/10 rounded-lg p-3">
                <Icon className="h-5 w-5 text-white drop-shadow-[0_0_3px_white]" />
            </div>
            <div>
                <p className="font-medium text-white">{label}</p>
                <p className="text-white/60 text-xs">{value}</p>
            </div>
        </div>
    );
}