import Search from '@/components/composables/search';
import {
    Table,
    TableBody,
    TableData,
    TableHeader,
    TableRow,
} from '@/components/composables/table';
import AppLayout from '@/layouts/app-layout';
import { WhenVisible } from '@inertiajs/react';

interface UserProps {
    users: PaginatedData & { data: User[] };
    search: string;
}

export default function Users({ users }: UserProps) {
    const breadcrumbs = [
        {
            title: 'Users',
            href: '#',
        },
    ];

    return (
        <AppLayout title="Users" breadcrumbs={breadcrumbs}>
            <Search href="/users" />
            <WhenVisible data="users" fallback={<p>Loading user roles...</p>}>
                <Table className="mx-4">
                    <TableHeader col={3}>
                        <TableData>Name</TableData>
                        <TableData>Email</TableData>
                    </TableHeader>

                    <TableBody className="">
                        {users?.data.length > 0 ? (
                            users?.data?.map((user, index) => (
                                <TableRow col={3} key={'user' + index}>
                                    <TableData>{user.name}</TableData>
                                    <TableData>{user.email}</TableData>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow col={3}>
                                <TableData>No users found.</TableData>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </WhenVisible>
        </AppLayout>
    );
}
