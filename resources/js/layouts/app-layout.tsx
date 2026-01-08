import AppLayoutTemplate from '@/layouts/app/app-sidebar-layout';
import FlashMessage from '@/middleware/flash-message';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { type ReactNode } from 'react';

interface AppLayoutProps {
    children: ReactNode;
    title?: string;
    breadcrumbs?: BreadcrumbItem[];
}

export default function ({
    children,
    breadcrumbs,
    title,
    ...props
}: AppLayoutProps) {
    return (
        <FlashMessage>
            <>
                <AppLayoutTemplate breadcrumbs={breadcrumbs} {...props}>
                    <Head title={title} />
                    {children}
                </AppLayoutTemplate>
            </>
        </FlashMessage>
    );
}
