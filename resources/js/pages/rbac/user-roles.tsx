import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { router, useForm, WhenVisible } from '@inertiajs/react';
import { Pencil, Search } from 'lucide-react';

import Input from '@/components/composables/input';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { MouseEvent, useCallback, useEffect, useState } from 'react';

interface UserRolesProps {
    search?: string;
    users: PaginatedData & { data: User[] };
    roles: Role[];
}

export default function UserRoles({ search, users, roles }: UserRolesProps) {
    const breadcrumbs = [
        { title: 'RBAC', href: '#' },
        { title: 'User Roles', href: '/rbac/user-roles' },
    ];
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const userHasRolesForm = useForm({
        roles: selectedUser?.roles.map((role) => role.id) || [],
    });

    const handleUpdateUserRoles = () => {
        if (!selectedUser) return;

        userHasRolesForm.put(
            `/rbac/user-roles/${selectedUser.id}/update-roles`,
            {
                onSuccess: () => {
                    setIsOpen(false);
                },
            },
        );
    };

    const handleSelectUser = (e: MouseEvent, user: User) => {
        e.stopPropagation();
        setIsOpen(true);
        setSelectedUser(user);
        userHasRolesForm.setData(
            'roles',
            user.roles.map((role) => role.id),
        );
    };

    const [searchInput, setSearch] = useState<string>('');

    const debouncedSearch = useCallback((searchTerm: string) => {
        const query: { search?: string } = {
            search: searchTerm,
        };

        router.get('/rbac/user-roles', query, {
            preserveState: true,
            preserveScroll: true,
        });
    }, []);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            debouncedSearch(searchInput);
        }, 1000);

        return () => clearTimeout(timeoutId);
    }, [searchInput, debouncedSearch, search]);

    return (
        <AppLayout title="User Roles Management" breadcrumbs={breadcrumbs}>
            <section className="flex p-4">
                <Input
                    value={searchInput}
                    onChange={(e) => setSearch(e.target.value.toString())}
                    icon={<Search size={16} />}
                    placeholder="Search users"
                    className="w-full max-w-80 rounded-3xl sm:max-w-90"
                />
            </section>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            Edit Roles for {selectedUser?.name}?
                        </DialogTitle>
                        <DialogDescription></DialogDescription>
                    </DialogHeader>

                    {roles?.map((role) => (
                        <label
                            key={role.id}
                            className="flex cursor-pointer items-center"
                        >
                            <input
                                type="checkbox"
                                checked={userHasRolesForm.data.roles.includes(
                                    role.id,
                                )}
                                onChange={() => {
                                    const roles =
                                        userHasRolesForm.data.roles.includes(
                                            role.id,
                                        )
                                            ? userHasRolesForm.data.roles.filter(
                                                  (id) => id !== role.id,
                                              )
                                            : [
                                                  ...userHasRolesForm.data
                                                      .roles,
                                                  role.id,
                                              ];

                                    userHasRolesForm.setData('roles', roles);
                                }}
                                className="mr-2"
                            />
                            {role.name}
                        </label>
                    ))}

                    <DialogFooter>
                        <Button
                            variant="secondary"
                            onClick={() => setIsOpen(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={handleUpdateUserRoles}
                            disabled={userHasRolesForm.processing}
                        >
                            {userHasRolesForm.processing
                                ? 'Updating...'
                                : 'Update Roles'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <div className="mx-4 rounded border px-4">
                <WhenVisible
                    data="userRoles"
                    fallback={<p>Loading user roles...</p>}
                >
                    {users?.data?.length > 0 ? (
                        <>
                            <Accordion type="single" collapsible>
                                {users?.data?.map((user, index) => (
                                    <AccordionItem
                                        value={user.id.toString()}
                                        key={index}
                                    >
                                        <AccordionTrigger className="hover:no-underline">
                                            <>
                                                <div className="flex items-center justify-between gap-2">
                                                    <Avatar>
                                                        <AvatarImage
                                                            src={
                                                                user?.avatar ||
                                                                ''
                                                            }
                                                        />
                                                        <AvatarFallback>
                                                            {user.name
                                                                .charAt(0)
                                                                .toUpperCase()}
                                                        </AvatarFallback>
                                                    </Avatar>

                                                    <div className="flex-1">
                                                        <span className="font-semibold">
                                                            {user.name}
                                                        </span>
                                                    </div>

                                                    <Button
                                                        onClick={(e) => {
                                                            handleSelectUser(
                                                                e,
                                                                user,
                                                            );
                                                        }}
                                                        className="ml-auto h-7 w-7 cursor-pointer text-yellow-500"
                                                        variant="outline"
                                                        size="icon"
                                                    >
                                                        <Pencil className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </>
                                        </AccordionTrigger>
                                        <AccordionContent className="flex flex-col gap-4 text-balance">
                                            {
                                                <ul className="list-disc pl-5">
                                                    {user?.roles.map(
                                                        (role, idx) => (
                                                            <li key={idx}>
                                                                {role.name}
                                                            </li>
                                                        ),
                                                    )}

                                                    {!user?.roles.length && (
                                                        <li className="text-gray-500">
                                                            No roles assigned to
                                                            this user.
                                                        </li>
                                                    )}
                                                </ul>
                                            }
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </>
                    ) : (
                        <p>No user roles found.</p>
                    )}
                </WhenVisible>
            </div>
        </AppLayout>
    );
}
