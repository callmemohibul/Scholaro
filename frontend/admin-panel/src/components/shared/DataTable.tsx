import React from 'react';
import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    SortingState,
    ColumnFiltersState,
    VisibilityState,
    RowSelectionState,
    useReactTable,
} from '@tanstack/react-table';
import {
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    Search,
    Filter,
    Download,
    Plus,
} from 'lucide-react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    // Pagination
    pageCount?: number;
    pageIndex?: number;
    pageSize?: number;
    onPageChange?: (page: number) => void;
    onPageSizeChange?: (pageSize: number) => void;
    // Loading and error states
    isLoading?: boolean;
    error?: string | null;
    // Search and filters
    searchValue?: string;
    onSearchChange?: (value: string) => void;
    searchPlaceholder?: string;
    // Actions
    onAdd?: () => void;
    onExport?: () => void;
    addButtonText?: string;
    // Selection
    enableSelection?: boolean;
    selectedRows?: RowSelectionState;
    onSelectionChange?: (selection: RowSelectionState) => void;
    // Bulk actions
    bulkActions?: React.ReactNode;
    // Custom toolbar
    toolbar?: React.ReactNode;
    // Table options
    enableSorting?: boolean;
    enableFiltering?: boolean;
    enableColumnVisibility?: boolean;
    className?: string;
}

export function DataTable<TData, TValue>({
    columns,
    data,
    pageCount,
    pageIndex = 0,
    pageSize = 10,
    onPageChange,
    onPageSizeChange,
    isLoading = false,
    error,
    searchValue = '',
    onSearchChange,
    searchPlaceholder = 'Search...',
    onAdd,
    onExport,
    addButtonText = 'Add New',
    enableSelection = false,
    selectedRows = {},
    onSelectionChange,
    bulkActions,
    toolbar,
    enableSorting = true,
    enableFiltering = true,
    enableColumnVisibility = true,
    className,
}: DataTableProps<TData, TValue>) {
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
    const [globalFilter, setGlobalFilter] = React.useState(searchValue);

    // Update global filter when searchValue prop changes
    React.useEffect(() => {
        setGlobalFilter(searchValue);
    }, [searchValue]);

    const table = useReactTable({
        data,
        columns,
        pageCount,
        state: {
            sorting: enableSorting ? sorting : [],
            columnFilters: enableFiltering ? columnFilters : [],
            columnVisibility,
            rowSelection: selectedRows,
            globalFilter,
            pagination: {
                pageIndex,
                pageSize,
            },
        },
        enableRowSelection: enableSelection,
        onRowSelectionChange: onSelectionChange ? (updater) => {
            if (typeof updater === 'function') {
                onSelectionChange(updater(selectedRows));
            } else {
                onSelectionChange(updater);
            }
        } : undefined,
        onSortingChange: enableSorting ? setSorting : undefined,
        onColumnFiltersChange: enableFiltering ? setColumnFilters : undefined,
        onColumnVisibilityChange: setColumnVisibility,
        onGlobalFilterChange: (value) => {
            setGlobalFilter(value);
            onSearchChange?.(value);
        },
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: enableFiltering ? getFilteredRowModel() : undefined,
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: enableSorting ? getSortedRowModel() : undefined,
        manualPagination: !!onPageChange,
    });

    const selectedRowCount = Object.keys(selectedRows).length;

    return (
        <div className={cn('space-y-4', className)}>
            {/* Toolbar */}
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder={searchPlaceholder}
                            value={globalFilter}
                            onChange={(e) => table.setGlobalFilter(e.target.value)}
                            className="pl-8 w-64"
                        />
                    </div>

                    {/* Column visibility */}
                    {enableColumnVisibility && (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm">
                                    <Filter className="mr-2 h-4 w-4" />
                                    Columns
                                    <ChevronDown className="ml-2 h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                                {table
                                    .getAllColumns()
                                    .filter((column) => column.getCanHide())
                                    .map((column) => {
                                        return (
                                            <DropdownMenuCheckboxItem
                                                key={column.id}
                                                className="capitalize"
                                                checked={column.getIsVisible()}
                                                onCheckedChange={(value) => column.toggleVisibility(!!value)}
                                            >
                                                {column.id}
                                            </DropdownMenuCheckboxItem>
                                        );
                                    })}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    )}

                    {/* Selected count */}
                    {enableSelection && selectedRowCount > 0 && (
                        <Badge variant="secondary">
                            {selectedRowCount} selected
                        </Badge>
                    )}

                    {/* Bulk actions */}
                    {bulkActions && selectedRowCount > 0 && bulkActions}
                </div>

                <div className="flex items-center space-x-2">
                    {/* Custom toolbar */}
                    {toolbar}

                    {/* Export button */}
                    {onExport && (
                        <Button variant="outline" size="sm" onClick={onExport}>
                            <Download className="mr-2 h-4 w-4" />
                            Export
                        </Button>
                    )}

                    {/* Add button */}
                    {onAdd && (
                        <Button size="sm" onClick={onAdd}>
                            <Plus className="mr-2 h-4 w-4" />
                            {addButtonText}
                        </Button>
                    )}
                </div>
            </div>

            {/* Error state */}
            {error && (
                <div className="rounded-md bg-destructive/15 p-4">
                    <div className="text-sm text-destructive">{error}</div>
                </div>
            )}

            {/* Table */}
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(header.column.columnDef.header, header.getContext())}
                                        </TableHead>
                                    );
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            Array.from({ length: pageSize }).map((_, index) => (
                                <TableRow key={index}>
                                    {columns.map((_, colIndex) => (
                                        <TableCell key={colIndex}>
                                            <div className="h-4 bg-muted animate-pulse rounded" />
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && 'selected'}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="h-24 text-center">
                                    No results found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between px-2">
                <div className="flex-1 text-sm text-muted-foreground">
                    {enableSelection && (
                        <span>
                            {selectedRowCount} of {table.getFilteredRowModel().rows.length} row(s) selected.
                        </span>
                    )}
                </div>
                <div className="flex items-center space-x-6 lg:space-x-8">
                    <div className="flex items-center space-x-2">
                        <p className="text-sm font-medium">Rows per page</p>
                        <select
                            value={pageSize}
                            onChange={(e) => {
                                const newPageSize = Number(e.target.value);
                                onPageSizeChange?.(newPageSize);
                                table.setPageSize(newPageSize);
                            }}
                            className="h-8 w-[70px] rounded border border-input bg-background px-2 text-sm"
                        >
                            {[10, 20, 30, 40, 50].map((pageSize) => (
                                <option key={pageSize} value={pageSize}>
                                    {pageSize}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="flex w-[100px] items-center justify-center text-sm font-medium">
                        Page {pageIndex + 1} of {pageCount || table.getPageCount()}
                    </div>
                    <div className="flex items-center space-x-2">
                        <Button
                            variant="outline"
                            className="hidden h-8 w-8 p-0 lg:flex"
                            onClick={() => onPageChange?.(0)}
                            disabled={pageIndex === 0}
                        >
                            <span className="sr-only">Go to first page</span>
                            <ChevronsLeft className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="outline"
                            className="h-8 w-8 p-0"
                            onClick={() => onPageChange?.(pageIndex - 1)}
                            disabled={pageIndex === 0}
                        >
                            <span className="sr-only">Go to previous page</span>
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="outline"
                            className="h-8 w-8 p-0"
                            onClick={() => onPageChange?.(pageIndex + 1)}
                            disabled={pageIndex >= (pageCount || table.getPageCount()) - 1}
                        >
                            <span className="sr-only">Go to next page</span>
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="outline"
                            className="hidden h-8 w-8 p-0 lg:flex"
                            onClick={() => onPageChange?.((pageCount || table.getPageCount()) - 1)}
                            disabled={pageIndex >= (pageCount || table.getPageCount()) - 1}
                        >
                            <span className="sr-only">Go to last page</span>
                            <ChevronsRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
