"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MessageSquare } from "lucide-react"
import { formatDate } from "@/lib/utils"
import { type Issue } from "@/lib/types"
import { type Row } from "@tanstack/react-table"

interface GridViewProps {
  rows: Row<Issue>[]
  onRowClick: (issue: Issue) => void
}

export const GridView = ({ rows, onRowClick }: GridViewProps) => (
  <motion.div
    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.3 }}
  >
    <AnimatePresence>
      {rows.map((row, index) => (
        <motion.div
          key={row.original.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2, delay: index * 0.01 }}
          className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
          onClick={() => onRowClick(row.original)}
        >
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-medium text-gray-900 text-sm line-clamp-2">{row.original.title}</h3>
            <input
              type="checkbox"
              checked={row.getIsSelected()}
              onChange={row.getToggleSelectedHandler()}
              className="rounded border-gray-300 ml-2"
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          <div className="flex items-center gap-2 mb-3">
            <Badge
              className={`${
                row.original.status === "To do"
                  ? "bg-gray-100 text-gray-800"
                  : row.original.status === "In progress"
                    ? "bg-blue-100 text-blue-800"
                    : "bg-green-100 text-green-800"
              } border-0 text-xs`}
            >
              {row.original.status}
            </Badge>
            <div
              className={`w-2 h-2 rounded ${
                row.original.priority === "Low"
                  ? "bg-yellow-400"
                  : row.original.priority === "Medium"
                    ? "bg-orange-400"
                    : "bg-red-400"
              }`}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar className="h-5 w-5">
                <AvatarImage
                  src={row.original.assignee.avatar || "/placeholder.svg"}
                  alt={row.original.assignee.name}
                />
                <AvatarFallback className="text-xs">
                  {row.original.assignee.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <span className="text-xs text-gray-600">{row.original.assignee.name}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <MessageSquare className="h-3 w-3" />
              <span>{row.original.comments}</span>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-gray-100">
            <div className="flex justify-between text-xs text-gray-500">
              Created: {formatDate(row.original.dateCreated)}
              <span>Updated: {row.original.lastUpdated}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </AnimatePresence>
  </motion.div>
)
