"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Save, XCircle, Edit3, X, Tag, MessageSquare } from "lucide-react"
import { formatDate } from "@/lib/utils"
import { type Issue } from "@/lib/types"

interface IssueDetailSheetProps {
  selectedIssue: Issue | null
  editedIssue: Issue | null
  isEditing: boolean
  onClose: () => void
  onEdit: () => void
  onSave: () => void
  onCancel: () => void
  onEditedIssueChange: (issue: Issue) => void
}

export const IssueDetailSheet = ({
  selectedIssue,
  editedIssue,
  isEditing,
  onClose,
  onEdit,
  onSave,
  onCancel,
  onEditedIssueChange,
}: IssueDetailSheetProps) => {
  if (!selectedIssue) return null

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl z-50 overflow-y-auto"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
      >
        {/* Sheet Header */}
        <div className="border-b border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Issue Details</h2>
            <div className="flex items-center gap-2">
              {isEditing ? (
                <>
                  <Button size="sm" onClick={onSave}>
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                  <Button size="sm" variant="outline" onClick={onCancel}>
                    <XCircle className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                </>
              ) : (
                <Button size="sm" variant="outline" onClick={onEdit}>
                  <Edit3 className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              )}
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {isEditing ? (
            <Input
              value={editedIssue?.title || ""}
              onChange={(e) => onEditedIssueChange({ ...editedIssue!, title: e.target.value })}
              className="text-lg font-medium"
            />
          ) : (
            <h3 className="text-lg font-medium text-gray-900">{selectedIssue.title}</h3>
          )}
        </div>

        {/* Sheet Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Status and Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              {isEditing ? (
                <select
                  value={editedIssue?.status || ""}
                  onChange={(e) => onEditedIssueChange({ ...editedIssue!, status: e.target.value as Issue["status"] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="To do">To do</option>
                  <option value="In progress">In progress</option>
                  <option value="Completed">Completed</option>
                </select>
              ) : (
                <Badge
                  className={`${
                    selectedIssue.status === "To do"
                      ? "bg-gray-100 text-gray-800"
                      : selectedIssue.status === "In progress"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-green-100 text-green-800"
                  } border-0`}
                >
                  {selectedIssue.status}
                </Badge>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
              {isEditing ? (
                <select
                  value={editedIssue?.priority || ""}
                  onChange={(e) => onEditedIssueChange({ ...editedIssue!, priority: e.target.value as Issue["priority"] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              ) : (
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded ${
                      selectedIssue.priority === "Low"
                        ? "bg-yellow-400"
                        : selectedIssue.priority === "Medium"
                          ? "bg-orange-400"
                          : "bg-red-400"
                    }`}
                  />
                  <span className="text-sm text-gray-600">{selectedIssue.priority}</span>
                </div>
              )}
            </div>
          </div>

          {/* Assignee */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Assignee</label>
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src={selectedIssue.assignee.avatar || "/placeholder.svg"}
                  alt={selectedIssue.assignee.name}
                />
                <AvatarFallback>
                  {selectedIssue.assignee.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm text-gray-700">{selectedIssue.assignee.name}</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            {isEditing ? (
              <Textarea
                value={editedIssue?.description || ""}
                onChange={(e) => onEditedIssueChange({ ...editedIssue!, description: e.target.value })}
                rows={4}
                className="w-full"
              />
            ) : (
              <p className="text-sm text-gray-600 leading-relaxed">{selectedIssue.description}</p>
            )}
          </div>

          {/* Labels */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Labels</label>
            <div className="flex flex-wrap gap-2">
              {selectedIssue.labels?.map((label, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  <Tag className="h-3 w-3 mr-1" />
                  {label}
                </Badge>
              ))}
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Created</label>
              <p className="text-sm text-gray-600">{formatDate(selectedIssue.dateCreated)}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Updated</label>
              <p className="text-sm text-gray-600">{formatDate(selectedIssue.lastUpdated)}</p>
            </div>
          </div>

          {/* Comments */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Comments ({selectedIssue.comments})
            </label>
            <div className="space-y-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage
                      src={selectedIssue.assignee.avatar || "/placeholder.svg"}
                      alt={selectedIssue.assignee.name}
                    />
                    <AvatarFallback className="text-xs">
                      {selectedIssue.assignee.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium">{selectedIssue.assignee.name}</span>
                  <span className="text-xs text-gray-500">2 hours ago</span>
                </div>
                                        <p className="text-sm text-gray-600">
                          I&apos;ve started working on this issue. The initial analysis shows we need to update the
                          validation logic.
                        </p>
              </div>

              <Textarea placeholder="Add a comment..." rows={3} className="w-full" />
              <Button size="sm" className="w-full">
                <MessageSquare className="h-4 w-4 mr-2" />
                Add Comment
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
