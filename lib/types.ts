import { type SortingState, type ColumnFiltersState } from "@tanstack/react-table"

export interface Assignee {
  name: string
  avatar?: string
}

export interface Issue {
  id: number
  title: string
  status: "To do" | "In progress" | "Completed"
  priority: "Low" | "Medium" | "High"
  assignee: Assignee
  dateCreated: string
  lastUpdated: string
  description: string
  labels?: string[]
  comments: number
}

export type ViewMode = "table" | "grid"

export interface TableState {
  globalFilter: string
  sorting: SortingState
  columnFilters: ColumnFiltersState
}
