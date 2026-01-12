import AlertDialog from '@/components/composables/alert-dialog';
import Button from '@/components/composables/button';
import Input from '@/components/composables/input';
import Search from '@/components/composables/search';
import {
    Table,
    TableBody,
    TableData,
    TableHeader,
    TableRow,
} from '@/components/composables/table';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogTitle,
} from '@/components/ui/dialog';
import AppLayout from '@/layouts/app-layout';
import { useForm, WhenVisible } from '@inertiajs/react';
import { Pen } from 'lucide-react';
import { useEffect, useState } from 'react';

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

    const [isOpenEditUser, setIsOpenEditUser] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

    const userForm = useForm<UserForm>({
        name: '',
        email: '',
    });

    useEffect(() => {
        if (selectedUser) {
            userForm.setData('name', selectedUser.name);
            userForm.setData('email', selectedUser.email);
        }
        //eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedUser]);

    const handleUpdateUser = async () => {
        if (!selectedUser) return;
        await userForm.put(`/users/${selectedUser.id}/update`, {
            onSuccess: () => {
                setIsOpenConfirmationDialog(false);
                setSelectedUser(null);
                setIsOpenEditUser(false);
            },
        });
    };

    const [isOpenConfirmationDialog, setIsOpenConfirmationDialog] =
        useState<boolean>(false);

    return (
        <AppLayout title="Users" breadcrumbs={breadcrumbs}>
            <Search href="/users" />

            <AlertDialog
                open={isOpenConfirmationDialog}
                onOpenChange={setIsOpenConfirmationDialog}
                title="Update User"
                description="Are you sure you want to update user?"
                onConfirm={handleUpdateUser}
            />

            <Dialog open={isOpenEditUser} onOpenChange={setIsOpenEditUser}>
                <DialogContent>
                    <DialogTitle>Edit {selectedUser?.name}</DialogTitle>
                    <DialogDescription></DialogDescription>
                    <Input
                        label="Name"
                        value={userForm.data.name}
                        onChange={(e) => {
                            userForm.setData('name', e.target.value.toString());
                        }}
                        error={userForm.errors.name}
                    />
                    <Input
                        label="Email"
                        type="email"
                        value={userForm.data.email}
                        onChange={(e) => {
                            userForm.setData(
                                'email',
                                e.target.value.toString(),
                            );
                        }}
                        error={userForm.errors.email}
                    />

                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button
                            onClick={() => {
                                setIsOpenConfirmationDialog(true);
                            }}
                        >
                            Save Changes
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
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
                                    <TableData className="flex justify-end">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => {
                                                setIsOpenEditUser(true);
                                                setSelectedUser(user);
                                            }}
                                        >
                                            <Pen />
                                        </Button>
                                    </TableData>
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
