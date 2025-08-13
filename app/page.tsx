"use client"

import { useState, useEffect } from "react";
import {
	useReactTable,
	getCoreRowModel,
	getFilteredRowModel,
	getSortedRowModel,
} from "@tanstack/react-table";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, LayoutGrid, Table, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { mockData } from "@/lib/data";
import { type Issue, type ViewMode } from "@/lib/types";
import {
	type SortingState,
	type ColumnFiltersState,
} from "@tanstack/react-table";
import { useTableColumns } from "@/components/table-columns";
import { GridView } from "@/components/grid-view";
import { IssueDetailSheet } from "@/components/issue-detail-sheet";
import { ProjectSidebar } from "@/components/sidebar";

export default function ProjectManagement() {
	const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
	const [editedIssue, setEditedIssue] = useState<Issue | null>(null);
	const [isEditing, setIsEditing] = useState(false);
	const [globalFilter, setGlobalFilter] = useState("");
	const [searchInput, setSearchInput] = useState("");
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [viewMode, setViewMode] = useState<ViewMode>("table");

	const columns = useTableColumns();

	useEffect(() => {
		const timer = setTimeout(() => {
			setGlobalFilter(searchInput);
		}, 300);

		return () => clearTimeout(timer);
	}, [searchInput]);

	const table = useReactTable({
		data: mockData,
		columns,
		getCoreRowModel: getCoreRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		getSortedRowModel: getSortedRowModel(),
		state: {
			globalFilter,
			sorting,
			columnFilters,
		},
		onGlobalFilterChange: setGlobalFilter,
		onSortingChange: setSorting,
		onColumnFiltersChange: setColumnFilters,
		globalFilterFn: "includesString",
	});

	const handleRowClick = (issue: Issue) => {
		setSelectedIssue(issue);
		setEditedIssue({ ...issue });
		setIsEditing(false);
	};

	const handleSaveEdit = () => {
		if (editedIssue) {
			setSelectedIssue(editedIssue);
			setIsEditing(false);
		}
	};

	const handleCancelEdit = () => {
		if (selectedIssue) {
			setEditedIssue({ ...selectedIssue });
			setIsEditing(false);
		}
	};

	const handleEditedIssueChange = (issue: Issue) => {
		setEditedIssue(issue);
	};

	const clearSearch = () => {
		setSearchInput("");
		setGlobalFilter("");
	};

	return (
		<SidebarProvider defaultOpen={true}>
			<div className='min-h-screen bg-gradient-to-br from-cyan-400 via-blue-500 to-blue-600 relative overflow-hidden'>
				{/* Background Image */}
				<div
					className='absolute inset-0 opacity-30'
					style={{
						backgroundImage: `url('/images/background.png')`,
						backgroundSize: "cover",
						backgroundPosition: "center",
						backgroundRepeat: "no-repeat",
					}}
				/>

				<div className='relative z-10 flex h-screen'>
					<ProjectSidebar />

					<div className='flex-1 flex flex-col bg-white/90 backdrop-blur-sm overflow-hidden'>
						<div className='border-b border-gray-200 bg-white/50 backdrop-blur-sm'>
							<div className='flex items-center justify-between px-6 py-4'>
								<div className='flex items-center gap-4'>
									<SidebarTrigger className='h-8 w-8 p-1.5 hover:bg-gray-100 rounded-md transition-colors' />
									<div className='flex items-center gap-2 text-sm text-gray-600'>
										<div className='w-4 h-4 bg-green-500 rounded flex items-center justify-center'>
											<span className='text-white text-xs'>R</span>
										</div>
										<span>Realm Dev</span>
										<span>/</span>
										<LayoutGrid className='h-4 w-4' />
										<span>Projects</span>
										<span>/</span>
										<span className='text-gray-400'>Overview</span>
										<span>/</span>
										<X className='h-4 w-4' />
										<span className='text-gray-900 font-medium'>Issues</span>
									</div>
								</div>

								<div className='flex items-center gap-3'>
									<Button variant='ghost' size='sm'>
										<span className='text-sm'>Share</span>
									</Button>
									<Avatar className='h-6 w-6'>
										<AvatarImage
											src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
											alt='User'
										/>
										<AvatarFallback>RG</AvatarFallback>
									</Avatar>
								</div>
							</div>

							{/* Controls */}
							<div className='flex items-center justify-between px-6 py-3 border-t border-gray-100'>
								<div className='flex items-center gap-4'>
									<div className='relative'>
										<Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4' />
										<Input
											placeholder='Search issues...'
											value={searchInput}
											onChange={(e) => setSearchInput(e.target.value)}
											className='pl-10 pr-10 w-80 bg-white/80'
										/>
										{searchInput && (
											<Button
												variant='ghost'
												size='sm'
												onClick={clearSearch}
												className='absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0'
											>
												<X className='h-3 w-3' />
											</Button>
										)}
									</div>
									<Button variant='outline' size='sm'>
										<Filter className='h-4 w-4 mr-2' />
										Filter
									</Button>
								</div>

								<div className='flex items-center gap-2'>
									<div className='flex items-center border border-gray-200 rounded-md bg-white/80'>
										<Button
											variant={viewMode === "table" ? "default" : "ghost"}
											size='sm'
											onClick={() => setViewMode("table")}
											className='rounded-r-none'
										>
											<Table className='h-4 w-4' />
										</Button>
										<Button
											variant={viewMode === "grid" ? "default" : "ghost"}
											size='sm'
											onClick={() => setViewMode("grid")}
											className='rounded-l-none'
										>
											<LayoutGrid className='h-4 w-4' />
										</Button>
									</div>
									<Button variant='outline' size='sm'>
										<LayoutGrid className='h-4 w-4 mr-2' />
										Display
									</Button>
								</div>
							</div>
						</div>

						{/* Content */}
						<div className='flex-1 overflow-auto'>
							{viewMode === "table" ? (
								<motion.div
									className='p-6'
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									transition={{ duration: 0.3 }}
								>
									<div className='bg-white/80 backdrop-blur-sm rounded-lg border border-gray-200 overflow-hidden'>
										<table className='w-full'>
											<thead className='bg-gray-50/80 border-b border-gray-200'>
												<tr>
													{table.getHeaderGroups().map((headerGroup) =>
														headerGroup.headers.map((header) => (
															<th
																key={header.id}
																className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'
															>
																{header.isPlaceholder ? null : (
																	<div>
																		{typeof header.column.columnDef.header ===
																		"function"
																			? header.column.columnDef.header(
																					header.getContext()
																			  )
																			: header.column.columnDef.header}
																	</div>
																)}
															</th>
														))
													)}
												</tr>
											</thead>
											<tbody className='bg-white/60 divide-y divide-gray-200'>
												<AnimatePresence>
													{table.getRowModel().rows.map((row, index) => (
														<motion.tr
															key={row.original.id}
															initial={{ opacity: 0, y: 20 }}
															animate={{ opacity: 1, y: 0 }}
															exit={{ opacity: 0, y: -20 }}
															transition={{
																duration: 0.2,
																delay: index * 0.01,
															}}
															className='hover:bg-gray-50/80 cursor-pointer transition-colors'
															onClick={() => handleRowClick(row.original)}
														>
															{row.getVisibleCells().map((cell) => (
																<td
																	key={cell.id}
																	className='px-6 py-4 whitespace-nowrap'
																>
																	{typeof cell.column.columnDef.cell ===
																	"function"
																		? cell.column.columnDef.cell(
																				cell.getContext()
																		  )
																		: cell.column.columnDef.cell}
																</td>
															))}
														</motion.tr>
													))}
												</AnimatePresence>
											</tbody>
										</table>
									</div>
								</motion.div>
							) : (
								<GridView
									rows={table.getRowModel().rows}
									onRowClick={handleRowClick}
								/>
							)}
						</div>
					</div>
				</div>

				{/* Issue Detail Sheet */}
				<IssueDetailSheet
					selectedIssue={selectedIssue}
					editedIssue={editedIssue}
					isEditing={isEditing}
					onClose={() => setSelectedIssue(null)}
					onEdit={() => setIsEditing(true)}
					onSave={handleSaveEdit}
					onCancel={handleCancelEdit}
					onEditedIssueChange={handleEditedIssueChange}
				/>
			</div>
		</SidebarProvider>
	);
}
