"use client"

import { useState, useMemo, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table"
import {
  Search,
  Filter,
  LayoutGrid,
  Settings,
  HelpCircle,
  Upload,
  Bell,
  Share,
  ChevronDown,
  ChevronRight,
  X,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MessageSquare,
  Tag,
  User,
  Edit3,
  Save,
  XCircle,
  Menu,
  Minimize2,
  Grid3X3,
  List,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"

// Mock data with realistic project management tasks
const mockData = [
  {
    id: 1,
    title: "Update password functionality",
    status: "In progress",
    priority: "Medium",
    assignee: {
      name: "Mikun designs",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-02",
    lastUpdated: "2025-08-10",
    description: "Implement secure password update functionality with proper validation and encryption.",
    labels: ["Security", "Backend"],
    comments: 3,
  },
  {
    id: 2,
    title: "Login form validation not working",
    status: "To do",
    priority: "High",
    assignee: {
      name: "Jordan Anderson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-01",
    lastUpdated: "2025-08-05",
    description: "Fix client-side validation issues in the login form. Users can submit empty forms.",
    labels: ["Bug", "Frontend"],
    comments: 5,
  },
  {
    id: 3,
    title: "Implement responsive design",
    status: "To do",
    priority: "Medium",
    assignee: {
      name: "Jordan Anderson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-06",
    lastUpdated: "2025-08-20",
    description: "Make the application fully responsive across all device sizes and screen resolutions.",
    labels: ["Frontend", "Design"],
    comments: 2,
  },
  {
    id: 4,
    title: "Design new user dashboard",
    status: "Completed",
    priority: "Medium",
    assignee: {
      name: "Mikundesigns",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-07-15",
    lastUpdated: "2025-08-01",
    description: "Create a modern, intuitive dashboard interface for end users with key metrics and actions.",
    labels: ["Design", "UI/UX"],
    comments: 8,
  },
  {
    id: 5,
    title: "Fix broken links on site",
    status: "To do",
    priority: "High",
    assignee: {
      name: "Morgan Salem",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-07",
    lastUpdated: "2025-08-12",
    description: "Audit and fix all broken internal and external links throughout the website.",
    labels: ["Bug", "SEO"],
    comments: 1,
  },
  {
    id: 6,
    title: "Revamp landing page",
    status: "In progress",
    priority: "Medium",
    assignee: {
      name: "Mikun designs",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-03",
    lastUpdated: "2025-08-15",
    description: "Redesign the landing page to improve conversion rates and user engagement.",
    labels: ["Design", "Marketing"],
    comments: 12,
  },
  {
    id: 7,
    title: "Create user onboarding guide",
    status: "In progress",
    priority: "Medium",
    assignee: {
      name: "Taylor Rift",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-04",
    lastUpdated: "2025-08-18",
    description: "Develop a comprehensive onboarding flow to help new users get started quickly.",
    labels: ["Documentation", "UX"],
    comments: 4,
  },
  {
    id: 8,
    title: "Conduct user testing for app",
    status: "Completed",
    priority: "Medium",
    assignee: {
      name: "Morgan Salem",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-07-20",
    lastUpdated: "2025-08-05",
    description: "Run usability tests with target users to identify pain points and improvement opportunities.",
    labels: ["Research", "UX"],
    comments: 15,
  },
  {
    id: 9,
    title: "Integrate payment gateway",
    status: "In progress",
    priority: "High",
    assignee: {
      name: "Mikun designs",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-05",
    lastUpdated: "2025-08-30",
    description: "Implement Stripe payment processing for subscription and one-time payments.",
    labels: ["Backend", "Integration"],
    comments: 7,
  },
  {
    id: 10,
    title: "Optimize SEO for blog",
    status: "To do",
    priority: "High",
    assignee: {
      name: "Morgan Salem",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-07",
    lastUpdated: "2025-08-25",
    description: "Improve blog SEO with meta tags, structured data, and content optimization.",
    labels: ["SEO", "Content"],
    comments: 3,
  },
  {
    id: 11,
    title: "Add social media ads books",
    status: "Completed",
    priority: "Medium",
    assignee: {
      name: "Mikun designs",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-07-30",
    lastUpdated: "2025-08-05",
    description: "Create advertising campaigns for Facebook, Instagram, and LinkedIn platforms.",
    labels: ["Marketing", "Social Media"],
    comments: 6,
  },
  {
    id: 12,
    title: "Update product catalog",
    status: "To do",
    priority: "Medium",
    assignee: {
      name: "Morgan Salem",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-08",
    lastUpdated: "2025-09-01",
    description: "Refresh product listings with new images, descriptions, and pricing information.",
    labels: ["Content", "E-commerce"],
    comments: 2,
  },
  {
    id: 13,
    title: "Gather feedback from beta users",
    status: "In progress",
    priority: "Medium",
    assignee: {
      name: "Jordan Anderson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-06",
    lastUpdated: "2025-08-25",
    description: "Collect and analyze feedback from beta testing program participants.",
    labels: ["Research", "Feedback"],
    comments: 9,
  },
  {
    id: 14,
    title: "Migrate to new server",
    status: "To do",
    priority: "Medium",
    assignee: {
      name: "Taylor Rift",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-09",
    lastUpdated: "2025-08-22",
    description: "Move application infrastructure to new cloud provider for better performance.",
    labels: ["Infrastructure", "DevOps"],
    comments: 4,
  },
  {
    id: 15,
    title: "Enhance app security features",
    status: "To do",
    priority: "Medium",
    assignee: {
      name: "Mikun designs",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-10",
    lastUpdated: "2025-09-05",
    description: "Implement additional security measures including 2FA and session management.",
    labels: ["Security", "Backend"],
    comments: 5,
  },
  {
    id: 16,
    title: "Develop new marketing strategy",
    status: "To do",
    priority: "Medium",
    assignee: {
      name: "Taylor Rift",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-11",
    lastUpdated: "2025-09-01",
    description: "Create comprehensive marketing strategy for Q4 product launch and user acquisition.",
    labels: ["Marketing", "Strategy"],
    comments: 11,
  },
  {
    id: 17,
    title: "Create analytics dashboard",
    status: "In progress",
    priority: "Medium",
    assignee: {
      name: "Morgan Salem",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-12",
    lastUpdated: "2025-09-10",
    description: "Build comprehensive analytics dashboard for tracking user behavior and business metrics.",
    labels: ["Analytics", "Dashboard"],
    comments: 8,
  },
  {
    id: 18,
    title: "Implement dark mode feature",
    status: "To do",
    priority: "Medium",
    assignee: {
      name: "Taylor Rift",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-13",
    lastUpdated: "2025-09-15",
    description: "Add dark mode theme option with proper color schemes and user preference storage.",
    labels: ["Frontend", "UI/UX"],
    comments: 6,
  },
  {
    id: 19,
    title: "Revise user privacy policy",
    status: "Completed",
    priority: "Medium",
    assignee: {
      name: "Jordan Anderson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-07-28",
    lastUpdated: "2025-08-01",
    description: "Update privacy policy to comply with latest GDPR and CCPA regulations.",
    labels: ["Legal", "Compliance"],
    comments: 3,
  },
  {
    id: 20,
    title: "Setup automated testing pipeline",
    status: "In progress",
    priority: "High",
    assignee: {
      name: "Taylor Rift",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-14",
    lastUpdated: "2025-09-02",
    description: "Implement CI/CD pipeline with automated testing, code quality checks, and deployment.",
    labels: ["DevOps", "Testing"],
    comments: 12,
  },
  {
    id: 21,
    title: "Optimize database performance",
    status: "To do",
    priority: "High",
    assignee: {
      name: "Morgan Salem",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-15",
    lastUpdated: "2025-09-03",
    description: "Improve database query performance and implement proper indexing strategies.",
    labels: ["Database", "Performance"],
    comments: 4,
  },
  {
    id: 22,
    title: "Create mobile app prototype",
    status: "In progress",
    priority: "Medium",
    assignee: {
      name: "Mikun designs",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-16",
    lastUpdated: "2025-09-05",
    description: "Develop initial mobile app prototype for iOS and Android platforms.",
    labels: ["Mobile", "Prototype"],
    comments: 7,
  },
  {
    id: 23,
    title: "Implement real-time notifications",
    status: "To do",
    priority: "Medium",
    assignee: {
      name: "Jordan Anderson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-17",
    lastUpdated: "2025-09-08",
    description: "Add real-time push notifications for important user events and updates.",
    labels: ["Backend", "Real-time"],
    comments: 5,
  },
  {
    id: 24,
    title: "Design email templates",
    status: "Completed",
    priority: "Low",
    assignee: {
      name: "Mikun designs",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-07-25",
    lastUpdated: "2025-08-10",
    description: "Create responsive email templates for transactional and marketing communications.",
    labels: ["Design", "Email"],
    comments: 8,
  },
  {
    id: 25,
    title: "Add multi-language support",
    status: "To do",
    priority: "Low",
    assignee: {
      name: "Taylor Rift",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-18",
    lastUpdated: "2025-09-12",
    description: "Implement internationalization (i18n) support for multiple languages and locales.",
    labels: ["Frontend", "i18n"],
    comments: 3,
  },
  {
    id: 26,
    title: "Setup monitoring and alerts",
    status: "In progress",
    priority: "High",
    assignee: {
      name: "Morgan Salem",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-19",
    lastUpdated: "2025-09-15",
    description: "Implement comprehensive monitoring, logging, and alerting system for production.",
    labels: ["DevOps", "Monitoring"],
    comments: 6,
  },
  {
    id: 27,
    title: "Create API documentation",
    status: "To do",
    priority: "Medium",
    assignee: {
      name: "Jordan Anderson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-20",
    lastUpdated: "2025-09-18",
    description: "Write comprehensive API documentation with examples and integration guides.",
    labels: ["Documentation", "API"],
    comments: 2,
  },
  {
    id: 28,
    title: "Implement caching strategy",
    status: "To do",
    priority: "Medium",
    assignee: {
      name: "Taylor Rift",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-21",
    lastUpdated: "2025-09-20",
    description: "Design and implement efficient caching strategy to improve application performance.",
    labels: ["Backend", "Performance"],
    comments: 4,
  },
  {
    id: 29,
    title: "Add social login options",
    status: "In progress",
    priority: "Medium",
    assignee: {
      name: "Mikun designs",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-22",
    lastUpdated: "2025-09-22",
    description: "Integrate OAuth login with Google, Facebook, and GitHub for easier user registration.",
    labels: ["Authentication", "Integration"],
    comments: 9,
  },
  {
    id: 30,
    title: "Create backup and recovery plan",
    status: "To do",
    priority: "High",
    assignee: {
      name: "Morgan Salem",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-23",
    lastUpdated: "2025-09-25",
    description: "Develop comprehensive backup strategy and disaster recovery procedures.",
    labels: ["Infrastructure", "Security"],
    comments: 5,
  },
  {
    id: 31,
    title: "Optimize image loading",
    status: "Completed",
    priority: "Medium",
    assignee: {
      name: "Taylor Rift",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-07-20",
    lastUpdated: "2025-08-15",
    description: "Implement lazy loading and image optimization to improve page load times.",
    labels: ["Performance", "Frontend"],
    comments: 7,
  },
  {
    id: 32,
    title: "Add search functionality",
    status: "In progress",
    priority: "Medium",
    assignee: {
      name: "Jordan Anderson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-24",
    lastUpdated: "2025-09-28",
    description: "Implement full-text search with filters and advanced search capabilities.",
    labels: ["Backend", "Search"],
    comments: 11,
  },
  {
    id: 33,
    title: "Create user feedback system",
    status: "To do",
    priority: "Low",
    assignee: {
      name: "Mikun designs",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-25",
    lastUpdated: "2025-09-30",
    description: "Build in-app feedback collection system with rating and comment capabilities.",
    labels: ["Feedback", "UI/UX"],
    comments: 3,
  },
  {
    id: 34,
    title: "Implement rate limiting",
    status: "To do",
    priority: "High",
    assignee: {
      name: "Morgan Salem",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-26",
    lastUpdated: "2025-10-02",
    description: "Add API rate limiting to prevent abuse and ensure fair usage across all users.",
    labels: ["Security", "API"],
    comments: 4,
  },
  {
    id: 35,
    title: "Create admin panel",
    status: "In progress",
    priority: "Medium",
    assignee: {
      name: "Taylor Rift",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-27",
    lastUpdated: "2025-10-05",
    description: "Develop comprehensive admin panel for user management and system configuration.",
    labels: ["Admin", "Dashboard"],
    comments: 13,
  },
  {
    id: 36,
    title: "Add export functionality",
    status: "To do",
    priority: "Low",
    assignee: {
      name: "Jordan Anderson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-28",
    lastUpdated: "2025-10-08",
    description: "Allow users to export their data in various formats (CSV, PDF, JSON).",
    labels: ["Feature", "Export"],
    comments: 2,
  },
  {
    id: 37,
    title: "Implement webhook system",
    status: "To do",
    priority: "Medium",
    assignee: {
      name: "Mikun designs",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-29",
    lastUpdated: "2025-10-10",
    description: "Create webhook system for real-time integrations with third-party services.",
    labels: ["Integration", "API"],
    comments: 6,
  },
  {
    id: 38,
    title: "Add bulk operations",
    status: "In progress",
    priority: "Medium",
    assignee: {
      name: "Morgan Salem",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-30",
    lastUpdated: "2025-10-12",
    description: "Enable bulk operations for editing, deleting, and updating multiple items at once.",
    labels: ["Feature", "Efficiency"],
    comments: 8,
  },
  {
    id: 39,
    title: "Create onboarding tutorial",
    status: "Completed",
    priority: "Medium",
    assignee: {
      name: "Taylor Rift",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-07-15",
    lastUpdated: "2025-08-20",
    description: "Design interactive tutorial to guide new users through key application features.",
    labels: ["UX", "Tutorial"],
    comments: 10,
  },
  {
    id: 40,
    title: "Implement version control",
    status: "To do",
    priority: "Low",
    assignee: {
      name: "Jordan Anderson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-08-31",
    lastUpdated: "2025-10-15",
    description: "Add version control system for tracking changes to user-generated content.",
    labels: ["Feature", "Versioning"],
    comments: 5,
  },
  {
    id: 41,
    title: "Add calendar integration",
    status: "In progress",
    priority: "Medium",
    assignee: {
      name: "Mikun designs",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-09-01",
    lastUpdated: "2025-10-18",
    description: "Integrate with Google Calendar and Outlook for scheduling and event management.",
    labels: ["Integration", "Calendar"],
    comments: 7,
  },
  {
    id: 42,
    title: "Create reporting system",
    status: "To do",
    priority: "Medium",
    assignee: {
      name: "Morgan Salem",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-09-02",
    lastUpdated: "2025-10-20",
    description: "Build comprehensive reporting system with customizable charts and data visualization.",
    labels: ["Analytics", "Reporting"],
    comments: 9,
  },
  {
    id: 43,
    title: "Implement file upload system",
    status: "Completed",
    priority: "Medium",
    assignee: {
      name: "Taylor Rift",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-07-10",
    lastUpdated: "2025-08-25",
    description: "Create secure file upload system with virus scanning and file type validation.",
    labels: ["Backend", "Security"],
    comments: 12,
  },
  {
    id: 44,
    title: "Add team collaboration features",
    status: "In progress",
    priority: "High",
    assignee: {
      name: "Jordan Anderson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-09-03",
    lastUpdated: "2025-10-22",
    description: "Implement real-time collaboration tools including comments, mentions, and shared workspaces.",
    labels: ["Collaboration", "Real-time"],
    comments: 15,
  },
  {
    id: 45,
    title: "Create mobile-responsive design",
    status: "To do",
    priority: "High",
    assignee: {
      name: "Mikun designs",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-09-04",
    lastUpdated: "2025-10-25",
    description: "Ensure all components work seamlessly across mobile devices and tablets.",
    labels: ["Mobile", "Responsive"],
    comments: 6,
  },
  {
    id: 46,
    title: "Implement advanced filtering",
    status: "In progress",
    priority: "Medium",
    assignee: {
      name: "Morgan Salem",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-09-05",
    lastUpdated: "2025-10-28",
    description: "Add advanced filtering options with multiple criteria and saved filter presets.",
    labels: ["Feature", "Filtering"],
    comments: 4,
  },
  {
    id: 47,
    title: "Create data visualization tools",
    status: "To do",
    priority: "Low",
    assignee: {
      name: "Taylor Rift",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-09-06",
    lastUpdated: "2025-10-30",
    description: "Build interactive charts and graphs for better data representation and insights.",
    labels: ["Visualization", "Charts"],
    comments: 8,
  },
  {
    id: 48,
    title: "Add keyboard shortcuts",
    status: "Completed",
    priority: "Low",
    assignee: {
      name: "Jordan Anderson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-07-05",
    lastUpdated: "2025-08-30",
    description: "Implement keyboard shortcuts for power users to navigate and perform actions quickly.",
    labels: ["UX", "Accessibility"],
    comments: 3,
  },
  {
    id: 49,
    title: "Create audit log system",
    status: "In progress",
    priority: "Medium",
    assignee: {
      name: "Mikun designs",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-09-07",
    lastUpdated: "2025-11-02",
    description: "Implement comprehensive audit logging for tracking all user actions and system changes.",
    labels: ["Security", "Logging"],
    comments: 11,
  },
  {
    id: 50,
    title: "Add custom themes support",
    status: "To do",
    priority: "Low",
    assignee: {
      name: "Morgan Salem",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-09-08",
    lastUpdated: "2025-11-05",
    description: "Allow users to create and apply custom color themes and UI customizations.",
    labels: ["Customization", "Themes"],
    comments: 5,
  },
  {
    id: 51,
    title: "Implement progressive web app",
    status: "To do",
    priority: "Medium",
    assignee: {
      name: "Taylor Rift",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-09-09",
    lastUpdated: "2025-11-08",
    description: "Convert application to PWA with offline capabilities and app-like experience.",
    labels: ["PWA", "Mobile"],
    comments: 7,
  },
  {
    id: 52,
    title: "Add integration marketplace",
    status: "In progress",
    priority: "Low",
    assignee: {
      name: "Jordan Anderson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-09-10",
    lastUpdated: "2025-11-10",
    description: "Create marketplace for third-party integrations and plugins to extend functionality.",
    labels: ["Marketplace", "Integrations"],
    comments: 13,
  },
  {
    id: 53,
    title: "Create automated workflows",
    status: "To do",
    priority: "Medium",
    assignee: {
      name: "Mikun designs",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-09-11",
    lastUpdated: "2025-11-12",
    description: "Build workflow automation system with triggers, conditions, and actions.",
    labels: ["Automation", "Workflows"],
    comments: 9,
  },
  {
    id: 54,
    title: "Add voice commands support",
    status: "To do",
    priority: "Low",
    assignee: {
      name: "Morgan Salem",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-09-12",
    lastUpdated: "2025-11-15",
    description: "Implement voice recognition for hands-free navigation and command execution.",
    labels: ["Voice", "Accessibility"],
    comments: 4,
  },
  {
    id: 55,
    title: "Create performance dashboard",
    status: "Completed",
    priority: "Medium",
    assignee: {
      name: "Taylor Rift",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-07-01",
    lastUpdated: "2025-09-01",
    description: "Build dashboard to monitor application performance metrics and system health.",
    labels: ["Performance", "Monitoring"],
    comments: 16,
  },
  {
    id: 56,
    title: "Implement smart notifications",
    status: "In progress",
    priority: "Medium",
    assignee: {
      name: "Jordan Anderson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-09-13",
    lastUpdated: "2025-11-18",
    description: "Create intelligent notification system that learns user preferences and reduces noise.",
    labels: ["AI", "Notifications"],
    comments: 8,
  },
  {
    id: 57,
    title: "Add blockchain integration",
    status: "To do",
    priority: "Low",
    assignee: {
      name: "Mikun designs",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-09-14",
    lastUpdated: "2025-11-20",
    description: "Explore blockchain integration for secure transactions and data verification.",
    labels: ["Blockchain", "Security"],
    comments: 6,
  },
  {
    id: 58,
    title: "Create AI-powered insights",
    status: "To do",
    priority: "High",
    assignee: {
      name: "Morgan Salem",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    dateCreated: "2025-09-15",
    lastUpdated: "2025-11-22",
    description: "Implement AI algorithms to provide intelligent insights and recommendations to users.",
    labels: ["AI", "Analytics"],
    comments: 12,
  },
]

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  const day = date.getDate()
  const month = date.toLocaleString("default", { month: "long" })
  const year = date.getFullYear()

  const getOrdinalSuffix = (day: number) => {
    if (day > 3 && day < 21) return "th"
    switch (day % 10) {
      case 1:
        return "st"
      case 2:
        return "nd"
      case 3:
        return "rd"
      default:
        return "th"
    }
  }

  return `${day}${getOrdinalSuffix(day)} ${month} ${year}`
}

const columnHelper = createColumnHelper()

const Page = () => {
  const [selectedIssue, setSelectedIssue] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editedIssue, setEditedIssue] = useState(null)
  const [searchInput, setSearchInput] = useState("")
  const [globalFilter, setGlobalFilter] = useState("")
  const [sorting, setSorting] = useState([])
  const [columnFilters, setColumnFilters] = useState([])
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [viewMode, setViewMode] = useState("table") // 'table' or 'grid'

  useEffect(() => {
    const timer = setTimeout(() => {
      setGlobalFilter(searchInput)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchInput])

  const columns = useMemo(
    () => [
      columnHelper.display({
        id: "select",
        header: ({ table }) => (
          <input
            type="checkbox"
            checked={table.getIsAllRowsSelected()}
            onChange={table.getToggleAllRowsSelectedHandler()}
            className="rounded border-gray-300"
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
            className="rounded border-gray-300"
          />
        ),
        size: 40,
      }),
      columnHelper.accessor("title", {
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-auto p-0 font-medium text-left justify-start"
          >
            Title
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4" />
            )}
          </Button>
        ),
        cell: ({ row }) => <div className="font-medium text-gray-900">{row.original.title}</div>,
      }),
      columnHelper.accessor("status", {
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-auto p-0 font-medium text-left justify-start"
          >
            Status
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4" />
            )}
          </Button>
        ),
        cell: ({ row }) => {
          const status = row.original.status
          const statusColors = {
            "To do": "bg-gray-100 text-gray-800",
            "In progress": "bg-blue-100 text-blue-800",
            Completed: "bg-green-100 text-green-800",
          }
          return <Badge className={`${statusColors[status]} border-0`}>{status}</Badge>
        },
      }),
      columnHelper.accessor("priority", {
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-auto p-0 font-medium text-left justify-start"
          >
            Priority
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4" />
            )}
          </Button>
        ),
        cell: ({ row }) => {
          const priority = row.original.priority
          const priorityColors = {
            Low: "bg-yellow-400",
            Medium: "bg-orange-400",
            High: "bg-red-400",
          }
          return (
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded ${priorityColors[priority]}`} />
              <span className="text-sm text-gray-600">{priority}</span>
            </div>
          )
        },
      }),
      columnHelper.accessor("assignee", {
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-auto p-0 font-medium text-left justify-start"
          >
            Assignee
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4" />
            )}
          </Button>
        ),
        cell: ({ row }) => {
          const assignee = row.original.assignee
          return (
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src={assignee.avatar || "/placeholder.svg"} alt={assignee.name} />
                <AvatarFallback className="text-xs">
                  {assignee.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm text-gray-700">{assignee.name}</span>
            </div>
          )
        },
        sortingFn: (rowA, rowB) => {
          return rowA.original.assignee.name.localeCompare(rowB.original.assignee.name)
        },
      }),
      columnHelper.accessor("dateCreated", {
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-auto p-0 font-medium text-left justify-start"
          >
            Date created
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4" />
            )}
          </Button>
        ),
        cell: ({ row }) => <span className="text-sm text-gray-600">{formatDate(row.original.dateCreated)}</span>,
      }),
      columnHelper.accessor("lastUpdated", {
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-auto p-0 font-medium text-left justify-start"
          >
            Last updated
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4" />
            )}
          </Button>
        ),
        cell: ({ row }) => <span className="text-sm text-gray-600">{formatDate(row.original.lastUpdated)}</span>,
      }),
    ],
    [],
  )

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
  })

  const handleRowClick = (issue) => {
    setSelectedIssue(issue)
    setEditedIssue({ ...issue })
    setIsEditing(false)
  }

  const handleSaveEdit = () => {
    // In a real app, you would save to backend here
    setSelectedIssue(editedIssue)
    setIsEditing(false)
  }

  const handleCancelEdit = () => {
    setEditedIssue({ ...selectedIssue })
    setIsEditing(false)
  }

  const clearSearch = () => {
    setSearchInput("")
    setGlobalFilter("")
  }

  const GridView = () => (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <AnimatePresence>
        {table.getRowModel().rows.map((row, index) => (
          <motion.div
            key={row.original.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2, delay: index * 0.01 }}
            className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => handleRowClick(row.original)}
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-400 via-blue-500 to-blue-600 relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url('/images/background.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div className="relative z-10 flex h-screen">
        {/* Sidebar */}
        <motion.div
          className="bg-white/95 backdrop-blur-sm border-r border-gray-200 flex flex-col"
          animate={{ width: sidebarCollapsed ? 60 : 280 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          {/* Sidebar Header */}
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            {!sidebarCollapsed && (
              <motion.div
                className="flex items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">R</span>
                </div>
                <span className="font-semibold text-gray-900">Realm</span>
              </motion.div>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-1 h-auto"
            >
              {sidebarCollapsed ? <Menu className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
            </Button>
          </div>

          {/* Navigation */}
          <div className="flex-1 p-4 space-y-1">
            {[
              { icon: Search, label: "AI assistant", active: false },
              { icon: Bell, label: "Inbox", active: false },
              { icon: User, label: "Assigned to me", active: false },
              { icon: XCircle, label: "Unassigned", active: false },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-colors ${
                  item.active ? "bg-gray-100 text-gray-900" : "text-gray-600 hover:bg-gray-50"
                }`}
                whileHover={{ x: 2 }}
                title={sidebarCollapsed ? item.label : undefined}
              >
                <item.icon className="h-4 w-4 flex-shrink-0" />
                {!sidebarCollapsed && (
                  <motion.span
                    className="text-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </motion.div>
            ))}

            {!sidebarCollapsed && (
              <motion.div
                className="pt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Workspaces</div>
                <div className="space-y-1">
                  <div className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-600 hover:bg-gray-50 cursor-pointer">
                    <LayoutGrid className="h-4 w-4" />
                    <span className="text-sm">Projects</span>
                  </div>
                  <div className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-600 hover:bg-gray-50 cursor-pointer">
                    <User className="h-4 w-4" />
                    <span className="text-sm">Teams</span>
                  </div>
                </div>
              </motion.div>
            )}

            {!sidebarCollapsed && (
              <motion.div
                className="pt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Teams</div>
                <div className="space-y-1">
                  <div className="flex items-center gap-3 px-3 py-2 rounded-md bg-gray-100 text-gray-900 cursor-pointer">
                    <div className="w-4 h-4 bg-green-500 rounded flex items-center justify-center">
                      <span className="text-white text-xs">R</span>
                    </div>
                    <span className="text-sm">Realm Dev</span>
                    <ChevronDown className="h-3 w-3 ml-auto" />
                  </div>
                  <div className="ml-7 space-y-1">
                    <div className="flex items-center gap-3 px-3 py-1 rounded-md text-gray-600 hover:bg-gray-50 cursor-pointer">
                      <LayoutGrid className="h-3 w-3" />
                      <span className="text-sm">Projects</span>
                    </div>
                    <div className="flex items-center gap-3 px-3 py-1 rounded-md text-gray-600 hover:bg-gray-50 cursor-pointer">
                      <XCircle className="h-3 w-3" />
                      <span className="text-sm">Issues</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-gray-200 space-y-1">
            {[
              { icon: HelpCircle, label: "Help center" },
              { icon: Upload, label: "Import issues" },
              { icon: Settings, label: "Settings" },
            ].map((item) => (
              <motion.div
                key={item.label}
                className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-600 hover:bg-gray-50 cursor-pointer"
                whileHover={{ x: 2 }}
                title={sidebarCollapsed ? item.label : undefined}
              >
                <item.icon className="h-4 w-4 flex-shrink-0" />
                {!sidebarCollapsed && (
                  <motion.span
                    className="text-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </motion.div>
            ))}

            {!sidebarCollapsed && (
              <motion.div
                className="flex items-center gap-3 px-3 py-2 mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
                    alt="Rohit Gupta"
                  />
                  <AvatarFallback>RG</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">Rohit Gupta</div>
                  <div className="text-xs text-gray-500">Developer</div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col bg-white/95 backdrop-blur-sm">
          {/* Top Navigation */}
          <div className="border-b border-gray-200 bg-white/80 backdrop-blur-sm">
            <div className="flex items-center justify-between px-6 py-3">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-4 h-4 bg-green-500 rounded flex items-center justify-center">
                    <span className="text-white text-xs">R</span>
                  </div>
                  <span>Realm Dev</span>
                  <ChevronRight className="h-3 w-3" />
                  <span className="text-gray-900 font-medium">Projects</span>
                  <ChevronRight className="h-3 w-3" />
                  <span className="text-gray-500">Overview</span>
                  <ChevronRight className="h-3 w-3" />
                  <span className="text-gray-500">Issues</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm">
                  <Share className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button variant="ghost" size="sm">
                  <Bell className="h-4 w-4" />
                </Button>
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
                    alt="Rohit Gupta"
                  />
                  <AvatarFallback>RG</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </div>

          {/* Content Header */}
          <div className="border-b border-gray-200 bg-white/80 backdrop-blur-sm">
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search issues..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="pl-10 pr-10 w-80"
                  />
                  {searchInput && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearSearch}
                      className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  )}
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center border border-gray-200 rounded-md">
                  <Button
                    variant={viewMode === "table" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("table")}
                    className="rounded-r-none"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="rounded-l-none"
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                </div>
                <Button variant="outline" size="sm">
                  <LayoutGrid className="h-4 w-4 mr-2" />
                  Display
                </Button>
              </div>
            </div>
          </div>

          {/* Table Content */}
          <div className="flex-1 overflow-auto">
            {viewMode === "table" ? (
              <motion.div
                className="overflow-x-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <table className="w-full">
                  <thead className="bg-gray-50/80 backdrop-blur-sm sticky top-0">
                    {table.getHeaderGroups().map((headerGroup) => (
                      <tr key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                          <th
                            key={header.id}
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            {header.isPlaceholder
                              ? null
                              : flexRender(header.column.columnDef.header, header.getContext())}
                          </th>
                        ))}
                      </tr>
                    ))}
                  </thead>
                  <tbody className="bg-white/50 backdrop-blur-sm divide-y divide-gray-200">
                    <AnimatePresence>
                      {table.getRowModel().rows.map((row, index) => (
                        <motion.tr
                          key={row.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.2, delay: index * 0.01 }}
                          className="hover:bg-white/80 cursor-pointer transition-colors"
                          onClick={() => handleRowClick(row.original)}
                        >
                          {row.getVisibleCells().map((cell) => (
                            <td key={cell.id} className="px-6 py-4 whitespace-nowrap">
                              {flexRender(cell.column.columnDef.cell, cell.getContext())}
                            </td>
                          ))}
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </motion.div>
            ) : (
              <GridView />
            )}
          </div>
        </div>

        {/* Issue Detail Sheet */}
        <AnimatePresence>
          {selectedIssue && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/20 z-40"
                onClick={() => setSelectedIssue(null)}
              />

              {/* Sheet */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl z-50 flex flex-col"
              >
                {/* Sheet Header */}
                <div className="border-b border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">Issue Details</h2>
                    <div className="flex items-center gap-2">
                      {isEditing ? (
                        <>
                          <Button size="sm" onClick={handleSaveEdit}>
                            <Save className="h-4 w-4 mr-2" />
                            Save
                          </Button>
                          <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                            <XCircle className="h-4 w-4 mr-2" />
                            Cancel
                          </Button>
                        </>
                      ) : (
                        <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
                          <Edit3 className="h-4 w-4 mr-2" />
                          Edit
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" onClick={() => setSelectedIssue(null)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {isEditing ? (
                    <Input
                      value={editedIssue?.title || ""}
                      onChange={(e) => setEditedIssue((prev) => ({ ...prev, title: e.target.value }))}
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
                          onChange={(e) => setEditedIssue((prev) => ({ ...prev, status: e.target.value }))}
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
                          onChange={(e) => setEditedIssue((prev) => ({ ...prev, priority: e.target.value }))}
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
                        onChange={(e) => setEditedIssue((prev) => ({ ...prev, description: e.target.value }))}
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
                          I've started working on this issue. The initial analysis shows we need to update the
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
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default Page
