import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ColumnDef } from '@tanstack/react-table';
import {
    MoreHorizontal,
    Edit,
    Trash2,
    Mail,
    UserCheck,
    UserX,
    Download,
    Upload,
    Filter,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { DataTable } from '@/components/shared/DataTable';
import { User, UserRole } from '@/types';
import { usersApi, UsersListParams } from '@/lib/api';
import { queryKeys } from '@/lib/query';
import { getInitials, formatRelativeTime, downloadCSV } from '@/lib/utils';
import { useUI } from '@/store/ui';



export function UsersPage() {
    const { addNotification } = useUI();
    const queryClient = useQueryClient();

    // State for pagination and filters
    const [pagination, setPagination] = React.useState({
        pageIndex: 0,
        pageSize: 20,
    });
    const [search, setSearch] = React.useState('');
    const [roleFilter, setRoleFilter] = React.useState<UserRole | 'all'>('all');
    const [statusFilter, setStatusFilter] = React.useState<'all' | 'active' | 'inactive'>('all');
    const [selectedUsers, setSelectedUsers] = React.useState<Record<string, boolean>>({});

    // Build query params
    const queryParams: UsersListParams = {
        limit: pagination.pageSize,
        after: pagination.pageIndex > 0 ? `cursor-${pagination.pageIndex}` : undefined,
        search: search || undefined,
        role: roleFilter !== 'all' ? roleFilter : undefined,
        isActive: statusFilter === 'all' ? undefined : statusFilter === 'active',
        sortBy: 'createdAt',
        sortOrder: 'desc',
    };

    // Fetch users
    const {
        data: usersData,
        isLoading,
        error,
    } = useQuery({
        queryKey: queryKeys.users.list(queryParams),
        queryFn: () => usersApi.list(queryParams),
        placeholderData: (prev) => prev,
    });

    // Mutations
    const updateUserMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: any }) =>
            usersApi.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
            addNotification({
                type: 'success',
                title: 'User updated',
                message: 'User has been updated successfully',
            });
        },
        onError: (error: Error) => {
            addNotification({
                type: 'error',
                title: 'Update failed',
                message: error.message,
            });
        },
    });

    const deleteUserMutation = useMutation({
        mutationFn: usersApi.delete,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
            addNotification({
                type: 'success',
                title: 'User deleted',
                message: 'User has been deleted successfully',
            });
        },
        onError: (error: Error) => {
            addNotification({
                type: 'error',
                title: 'Delete failed',
                message: error.message,
            });
        },
    });

    const bulkUpdateMutation = useMutation({
        mutationFn: usersApi.bulkUpdate,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
            setSelectedUsers({});
            addNotification({
                type: 'success',
                title: 'Bulk update completed',
                message: 'Selected users have been updated successfully',
            });
        },
        onError: (error: Error) => {
            addNotification({
                type: 'error',
                title: 'Bulk update failed',
                message: error.message,
            });
        },
    });

    // Table columns
    const columns: ColumnDef<User>[] = [
        {
            id: 'select',
            header: ({ table }) => (
                <input
                    type="checkbox"
                    className="rounded"
                    checked={table.getIsAllPageRowsSelected()}
                    onChange={(e) => table.toggleAllPageRowsSelected(e.target.checked)}
                    aria-label="Select all"
                />
            ),
            cell: ({ row }) => (
                <input
                    type="checkbox"
                    className="rounded"
                    checked={row.getIsSelected()}
                    onChange={(e) => row.toggleSelected(e.target.checked)}
                    aria-label="Select row"
                />
            ),
            enableSorting: false,
            enableHiding: false,
        },
        {
            accessorKey: 'user',
            header: 'User',
            cell: ({ row }) => {
                const user = row.original;
                return (
                    <div className="flex items-center space-x-3">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={user.avatar} alt={`${user.firstName} ${user.lastName}`} />
                            <AvatarFallback>
                                {getInitials(`${user.firstName} ${user.lastName}`)}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-medium">{user.firstName} {user.lastName}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                    </div>
                );
            },
        },
        {
            accessorKey: 'role',
            header: 'Role',
            cell: ({ row }) => {
                const role = row.getValue('role') as UserRole;
                const roleColors = {
                    [UserRole.SUPER_ADMIN]: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
                    [UserRole.ADMIN]: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
                    [UserRole.INSTRUCTOR]: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
                    [UserRole.STUDENT]: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
                    [UserRole.GUEST]: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300',
                };

                return (
                    <Badge className={roleColors[role]}>
                        {role.replace('_', ' ')}
                    </Badge>
                );
            },
        },
        {
            accessorKey: 'isActive',
            header: 'Status',
            cell: ({ row }) => {
                const isActive = row.getValue('isActive') as boolean;
                return (
                    <Badge variant={isActive ? 'success' : 'secondary'}>
                        {isActive ? 'Active' : 'Inactive'}
                    </Badge>
                );
            },
        },
        {
            accessorKey: 'lastLogin',
            header: 'Last Login',
            cell: ({ row }) => {
                const lastLogin = row.getValue('lastLogin') as string | undefined;
                return lastLogin ? formatRelativeTime(lastLogin) : 'Never';
            },
        },
        {
            accessorKey: 'createdAt',
            header: 'Created',
            cell: ({ row }) => {
                const createdAt = row.getValue('createdAt') as string;
                return formatRelativeTime(createdAt);
            },
        },
        {
            id: 'actions',
            enableHiding: false,
            cell: ({ row }) => {
                const user = row.original;

                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => handleEditUser(user)}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleSendInvitation(user.id)}>
                                <Mail className="mr-2 h-4 w-4" />
                                Send Invitation
                            </DropdownMenuItem>
                            <DropdownMenuItem
                                onClick={() => handleToggleStatus(user.id, !user.isActive)}
                            >
                                {user.isActive ? (
                                    <>
                                        <UserX className="mr-2 h-4 w-4" />
                                        Deactivate
                                    </>
                                ) : (
                                    <>
                                        <UserCheck className="mr-2 h-4 w-4" />
                                        Activate
                                    </>
                                )}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                onClick={() => handleDeleteUser(user.id)}
                                className="text-destructive"
                            >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                );
            },
        },
    ];

    // Handlers
    const handleEditUser = (user: User) => {
        // Open edit dialog
        console.log('Edit user:', user);
    };

    const handleSendInvitation = async (userId: string) => {
        try {
            await usersApi.sendInvitation(userId);
            addNotification({
                type: 'success',
                title: 'Invitation sent',
                message: 'Invitation email has been sent successfully',
            });
        } catch (error) {
            addNotification({
                type: 'error',
                title: 'Failed to send invitation',
                message: error instanceof Error ? error.message : 'Unknown error',
            });
        }
    };

    const handleToggleStatus = (userId: string, isActive: boolean) => {
        updateUserMutation.mutate({
            id: userId,
            data: { isActive },
        });
    };

    const handleDeleteUser = (userId: string) => {
        if (confirm('Are you sure you want to delete this user?')) {
            deleteUserMutation.mutate(userId);
        }
    };

    const handleBulkAction = (action: string) => {
        const userIds = Object.keys(selectedUsers).filter(id => selectedUsers[id]);

        if (userIds.length === 0) {
            addNotification({
                type: 'warning',
                title: 'No users selected',
                message: 'Please select users to perform bulk actions',
            });
            return;
        }

        bulkUpdateMutation.mutate({
            userIds,
            action: action as any,
        });
    };

    const handleExport = async () => {
        try {
            const blob = await usersApi.exportCSV(queryParams);
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `users-${new Date().toISOString().split('T')[0]}.csv`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        } catch (error) {
            addNotification({
                type: 'error',
                title: 'Export failed',
                message: error instanceof Error ? error.message : 'Unknown error',
            });
        }
    };

    const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            // Handle file import
            console.log('Import file:', file);
        }
    };

    const selectedCount = Object.values(selectedUsers).filter(Boolean).length;

    return (
        <div className="space-y-6">
            {/* Page header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Users</h1>
                    <p className="text-muted-foreground">
                        Manage user accounts, roles, and permissions
                    </p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-4">
                <Select value={roleFilter} onValueChange={(value) => setRoleFilter(value as any)}>
                    <SelectTrigger className="w-40">
                        <SelectValue placeholder="Filter by role" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Roles</SelectItem>
                        <SelectItem value={UserRole.SUPER_ADMIN}>Super Admin</SelectItem>
                        <SelectItem value={UserRole.ADMIN}>Admin</SelectItem>
                        <SelectItem value={UserRole.INSTRUCTOR}>Instructor</SelectItem>
                        <SelectItem value={UserRole.STUDENT}>Student</SelectItem>
                        <SelectItem value={UserRole.GUEST}>Guest</SelectItem>
                    </SelectContent>
                </Select>

                <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as any)}>
                    <SelectTrigger className="w-40">
                        <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Data table */}
            <DataTable
                columns={columns}
                data={usersData?.data || []}
                pageCount={
                    (() => {
                        const total = usersData?.pagination?.total ?? usersData?.data?.length ?? 0;
                        return total > 0 ? Math.ceil(total / pagination.pageSize) : undefined;
                    })()
                }
                pageIndex={pagination.pageIndex}
                pageSize={pagination.pageSize}
                onPageChange={(page) => setPagination(prev => ({ ...prev, pageIndex: page }))}
                onPageSizeChange={(size) => setPagination(prev => ({ ...prev, pageSize: size, pageIndex: 0 }))}
                isLoading={isLoading}
                error={error?.message}
                searchValue={search}
                onSearchChange={setSearch}
                searchPlaceholder="Search users..."
                enableSelection
                selectedRows={selectedUsers}
                onSelectionChange={setSelectedUsers}
                onExport={handleExport}
                addButtonText="Add User"
                onAdd={() => console.log('Add user')}
                bulkActions={
                    <div className="flex items-center space-x-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleBulkAction('activate')}
                        >
                            <UserCheck className="mr-2 h-4 w-4" />
                            Activate
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleBulkAction('deactivate')}
                        >
                            <UserX className="mr-2 h-4 w-4" />
                            Deactivate
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleBulkAction('delete')}
                            className="text-destructive"
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                        </Button>
                    </div>
                }
                toolbar={
                    <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" asChild>
                            <label htmlFor="import-users" className="cursor-pointer">
                                <Upload className="mr-2 h-4 w-4" />
                                Import
                            </label>
                        </Button>
                        <input
                            id="import-users"
                            type="file"
                            accept=".csv"
                            className="hidden"
                            onChange={handleImport}
                        />
                    </div>
                }
            />
        </div>
    );
}
