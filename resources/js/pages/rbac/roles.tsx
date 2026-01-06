import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import AppLayout from '@/layouts/app-layout';
import { WhenVisible } from '@inertiajs/react';

export default function RBACIndex({ roles }: { roles: Role[] }) {
    const breadcrumbs = [
        { title: 'RBAC', href: '#' },
        { title: 'Roles', href: '#' },
    ];
    return (
        <AppLayout breadcrumbs={breadcrumbs} title="Roles Management">
            <div className="px-4">
                <WhenVisible data="roles" fallback={<p>Loading roles...</p>}>
                    {roles?.length > 0 ? (
                        <>
                            <Accordion
                                type="single"
                                collapsible
                                defaultValue={roles[0]?.id.toString()}
                            >
                                {roles?.map((role, index) => (
                                    <AccordionItem
                                        value={role.id.toString()}
                                        key={index}
                                    >
                                        <AccordionTrigger>
                                            {role.name}
                                        </AccordionTrigger>
                                        <AccordionContent className="flex flex-col gap-4 text-balance">
                                            {
                                                <ul className="list-disc pl-5">
                                                    {role?.permissions.map(
                                                        (permission, idx) => (
                                                            <li key={idx}>
                                                                {
                                                                    permission.name
                                                                }
                                                            </li>
                                                        ),
                                                    )}
                                                </ul>
                                            }
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </>
                    ) : (
                        <p>No roles found.</p>
                    )}
                </WhenVisible>
            </div>
        </AppLayout>
    );
}
