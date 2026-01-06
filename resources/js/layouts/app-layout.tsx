import AppLayoutTemplate from '@/layouts/app/app-sidebar-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { useEffect, type ReactNode } from 'react';
import { toast } from 'sonner';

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
    const { success, errors } = usePage<SharedPageProps>().props;

    useEffect(() => {
        if (success) {
            toast.success(success);
        }

        if (errors && Object.keys(errors).length > 0) {
            Object.values(errors).forEach((errorMessages) => {
                errorMessages.forEach((message) => {
                    toast.error(message);
                });
            });
        }
    }, [success, errors]);

    return (
        <AppLayoutTemplate breadcrumbs={breadcrumbs} {...props}>
            <Head title={title} />
            {children}
        </AppLayoutTemplate>
    );
}
