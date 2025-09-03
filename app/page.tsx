"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Bell, Moon, Sun, Sparkles } from "lucide-react"

const teamMembers = [
  {
    id: "1",
    name: "Bimal",
    role: "SEO & Company Oversight",
    avatar: "/professional-man.png",
    status: "active",
    weeklyProgress: 85,
    metrics: { completed: 6, total: 7, onTime: true },
    responsibilities: [
      "Weekly CEO meetings and strategic planning",
      "Team coordination and performance oversight",
      "SEO strategy development and implementation",
      "Website rebuild project leadership",
      "Content strategy and optimization",
      "Performance analytics and reporting",
      "Cross-team collaboration facilitation",
    ],
    weeklyTasks: [
      { id: "t1", task: "Conduct weekly CEO meeting", completed: true, priority: "high", dueDate: "2025-01-15" },
      { id: "t2", task: "Review team performance metrics", completed: true, priority: "high", dueDate: "2025-01-16" },
      { id: "t3", task: "Update SEO strategy document", completed: false, priority: "medium", dueDate: "2025-01-17" },
      { id: "t4", task: "Website rebuild progress review", completed: false, priority: "high", dueDate: "2025-01-18" },
    ],
    notes: "Leading strategic initiatives and maintaining high team coordination standards.",
  },
  {
    id: "2",
    name: "Sagun",
    role: "Video Development & Thumbnails",
    avatar: "/creative-designer.png",
    status: "active",
    weeklyProgress: 75,
    metrics: { completed: 18, total: 20, onTime: true },
    responsibilities: [
      "Conceptualize and create engaging video content",
      "Develop short and long video scripts",
      "Design eye-catching video thumbnails",
      "Collaborate with marketing on video strategy",
      "Ensure brand consistency in video content",
      "Optimize videos for search and engagement",
      "Analyze video performance metrics",
    ],
    weeklyTasks: [
      { id: "t5", task: "Finalize 5 short video scripts", completed: true, priority: "high", dueDate: "2025-01-15" },
      {
        id: "t6",
        task: "Design thumbnails for upcoming videos",
        completed: true,
        priority: "medium",
        dueDate: "2025-01-16",
      },
      { id: "t7", task: "Review and edit long script", completed: false, priority: "medium", dueDate: "2025-01-17" },
      { id: "t8", task: "Brainstorm new video concepts", completed: false, priority: "low", dueDate: "2025-01-18" },
    ],
    notes: "Focusing on enhancing video engagement through creative thumbnails and compelling content.",
  },
  {
    id: "3",
    name: "Roshan",
    role: "Video Scripts & Updates",
    avatar: "/professional-writer.png",
    status: "busy",
    weeklyProgress: 60,
    metrics: { completed: 8, total: 11, onTime: false },
    responsibilities: [
      "Write and update long and short video scripts",
      "Conduct research for video content",
      "Ensure script accuracy and relevance",
      "Collaborate with video production team",
      "Manage script revisions and feedback",
      "Meet deadlines for script submissions",
      "Maintain script database",
    ],
    weeklyTasks: [
      { id: "t9", task: "Complete monthly long script", completed: false, priority: "high", dueDate: "2025-01-17" },
      { id: "t10", task: "Write 3 short scripts", completed: true, priority: "medium", dueDate: "2025-01-15" },
      { id: "t11", task: "Research reference materials", completed: true, priority: "low", dueDate: "2025-01-14" },
      {
        id: "t12",
        task: "Revise script based on feedback",
        completed: false,
        priority: "medium",
        dueDate: "2025-01-16",
      },
    ],
    notes: "Working to catch up on long script deadlines due to extensive research requirements.",
  },
  {
    id: "4",
    name: "Rajiv",
    role: "Social Media & Infographics",
    avatar: "/social-media-manager.png",
    status: "active",
    weeklyProgress: 90,
    metrics: { completed: 19, total: 20, onTime: true },
    responsibilities: [
      "Manage social media posts across platforms",
      "Engage with audience on social media",
      "Create and schedule social media content",
      "Design engaging infographics",
      "Track social media engagement metrics",
      "Monitor social media trends",
      "Collaborate with marketing on campaigns",
    ],
    weeklyTasks: [
      { id: "t13", task: "Schedule 15 social media posts", completed: true, priority: "high", dueDate: "2025-01-14" },
      { id: "t14", task: "Create 5 infographics", completed: true, priority: "high", dueDate: "2025-01-16" },
      { id: "t15", task: "Respond to all comments", completed: true, priority: "medium", dueDate: "2025-01-15" },
      { id: "t16", task: "Manage AJPHI accounts", completed: false, priority: "medium", dueDate: "2025-01-17" },
    ],
    notes: "Achieving high engagement rates on social media, particularly with Instagram stories.",
  },
  {
    id: "5",
    name: "Prasansha Maharjan",
    role: "Marketing & Outreach",
    avatar: "/marketing-professional-woman.png",
    status: "active",
    weeklyProgress: 80,
    metrics: { completed: 5, total: 6, onTime: true },
    responsibilities: [
      "Conduct weekly meetings with key stakeholders",
      "Lead LinkedIn marketing campaigns",
      "Manage email marketing campaigns",
      "Plan and execute school health campaigns",
      "Follow up with industry contacts",
      "Oversee logo rebuild and rebranding",
      "Analyze campaign performance",
    ],
    weeklyTasks: [
      {
        id: "t17",
        task: "Conduct weekly stakeholder meeting",
        completed: true,
        priority: "high",
        dueDate: "2025-01-14",
      },
      {
        id: "t18",
        task: "Analyze LinkedIn campaign performance",
        completed: true,
        priority: "medium",
        dueDate: "2025-01-15",
      },
      { id: "t19", task: "Set up email marketing campaign", completed: false, priority: "high", dueDate: "2025-01-17" },
      { id: "t20", task: "Plan school health campaign", completed: true, priority: "medium", dueDate: "2025-01-16" },
    ],
    notes: "Progressing with logo rebranding project, awaiting final design approvals.",
  },
  {
    id: "6",
    name: "Nimesh Laveju",
    role: "Script Production & CEO Coordination",
    avatar: "/content-writer.png",
    status: "away",
    weeklyProgress: 70,
    metrics: { completed: 32, total: 36, onTime: true },
    responsibilities: [
      "Produce short and long video scripts",
      "Coordinate with CEO on script requirements",
      "Ensure timely script finalization",
      "Support campaigns with script availability",
      "Manage script production schedule",
      "Incorporate feedback into scripts",
      "Maintain script quality standards",
    ],
    weeklyTasks: [
      { id: "t21", task: "Write 5 short scripts", completed: true, priority: "high", dueDate: "2025-01-15" },
      { id: "t22", task: "Complete 3 long scripts", completed: true, priority: "high", dueDate: "2025-01-17" },
      { id: "t23", task: "Coordinate CEO meeting", completed: false, priority: "high", dueDate: "2025-01-17" },
      { id: "t24", task: "Outline super-long script", completed: true, priority: "medium", dueDate: "2025-01-16" },
    ],
    notes: "On track with monthly script targets, CEO coordination meeting scheduled.",
  },
  {
    id: "7",
    name: "Naveen Gautam",
    role: "Webinar Leadership & Campaign Management",
    avatar: "/webinar-host-professional.png",
    status: "active",
    weeklyProgress: 95,
    metrics: { completed: 11, total: 12, onTime: true },
    responsibilities: [
      "Organize and oversee monthly webinars",
      "Coordinate webinar materials and speakers",
      "Ensure post-webinar follow-up",
      "Lead email marketing for webinars",
      "Convert webinars to podcast format",
      "Lead campaign execution",
      "Monitor campaign results",
    ],
    weeklyTasks: [
      { id: "t25", task: "Plan webinar session", completed: true, priority: "high", dueDate: "2025-01-14" },
      { id: "t26", task: "Convert podcast workflow", completed: true, priority: "medium", dueDate: "2025-01-15" },
      { id: "t27", task: "Review campaign performance", completed: true, priority: "medium", dueDate: "2025-01-16" },
      { id: "t28", task: "Review book chapter", completed: false, priority: "low", dueDate: "2025-01-17" },
    ],
    notes: "Webinar attendance up, book project ahead of schedule.",
  },
]

export default function TeamTracker() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("overview")
  const [editingMember, setEditingMember] = useState<string | null>(null)
  const [teamData, setTeamData] = useState(teamMembers)
  const [darkMode, setDarkMode] = useState(false)

  const [meetingTitle, setMeetingTitle] = useState("")
  const [meetingDate, setMeetingDate] = useState("")
  const [meetingTime, setMeetingTime] = useState("")
  const [selectedTimezone, setSelectedTimezone] = useState("nepal")
  const [agendaItems, setAgendaItems] = useState<string[]>([])
  const [newAgendaItem, setNewAgendaItem] = useState("")

  const [editableOverview, setEditableOverview] = useState<{ [key: string]: string }>({})
  const [editableMetrics, setEditableMetrics] = useState<{ [key: string]: string }>({})
  const [editableResponsibilities, setEditableResponsibilities] = useState<{ [key: string]: string }>({})
  const [editingResponsibility, setEditingResponsibility] = useState<{ [key: string]: number | null }>({})

  const [editingTask, setEditingTask] = useState<string | null>(null)
  const [taskEditText, setTaskEditText] = useState<string>("")
  const [newTaskText, setNewTaskText] = useState<{ [key: string]: string }>({})

  const [backgroundGradient, setBackgroundGradient] = useState("")

  const [savedMeetings, setSavedMeetings] = useState([])
  const [notifications, setNotifications] = useState([])
  const [showNotifications, setShowNotifications] = useState(false)
  const [meetingNotes, setMeetingNotes] = useState("")

  const [reportPeriod, setReportPeriod] = useState(() => {
    const now = new Date()
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 14)
    return {
      start: start.toISOString().split("T")[0],
      end: now.toISOString().split("T")[0],
    }
  })
  const [reportNotes, setReportNotes] = useState("")

  const [newTaskInputs, setNewTaskInputs] = useState<{ [key: string]: string }>({})
  const [newResponsibilityInputs, setNewResponsibilityInputs] = useState<{ [key: string]: string }>({})

  const [weeklyUpdates, setWeeklyUpdates] = useState<{ [key: string]: string }>({})

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour >= 6 && hour < 12) {
      setBackgroundGradient("from-amber-50 via-orange-50 to-yellow-50")
    } else if (hour >= 12 && hour < 18) {
      setBackgroundGradient("from-blue-50 via-cyan-50 to-teal-50")
    } else if (hour >= 18 && hour < 22) {
      setBackgroundGradient("from-purple-50 via-pink-50 to-rose-50")
    } else {
      setBackgroundGradient("from-slate-50 via-gray-50 to-zinc-50")
    }
  }, [])

  const timezones = [
    { value: "nepal", label: "Nepal (NPT)", offset: 5.75 },
    { value: "eastern", label: "US Eastern (EST/EDT)", offset: -5 },
    { value: "japan", label: "Japan (JST)", offset: 9 },
    { value: "australia", label: "Australia (AEST/AEDT)", offset: 10 },
    { value: "canada", label: "Canada (EST/EDT)", offset: -5 },
  ]

  const convertTime = (time: string, fromTimezone: string) => {
    if (!time || !meetingDate) return {}

    const convertedTimes: { [key: string]: string } = {}
    const inputDateTime = new Date(`${meetingDate}T${time}:00`)

    const formatDateTime = (date: Date, timezoneValue: string) => {
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

      let timeZoneId = ""
      let tzAbbr = ""

      switch (timezoneValue) {
        case "nepal":
          timeZoneId = "Asia/Kathmandu"
          tzAbbr = "NPT"
          break
        case "eastern":
          timeZoneId = "America/New_York"
          tzAbbr = "EST/EDT"
          break
        case "canada":
          timeZoneId = "America/Toronto"
          tzAbbr = "EST/EDT"
          break
        case "japan":
          timeZoneId = "Asia/Tokyo"
          tzAbbr = "JST"
          break
        case "australia":
          timeZoneId = "Australia/Sydney"
          tzAbbr = "AEST/AEDT"
          break
        default:
          return "Invalid timezone"
      }

      try {
        const convertedDate = new Date(inputDateTime.toLocaleString("en-US", { timeZone: timeZoneId }))
        const day = convertedDate.getDate().toString().padStart(2, "0")
        const month = months[convertedDate.getMonth()]
        const year = convertedDate.getFullYear()
        const hours = convertedDate.getHours()
        const minutes = convertedDate.getMinutes().toString().padStart(2, "0")
        const ampm = hours >= 12 ? "PM" : "AM"
        const displayHours = hours % 12 || 12

        return `${day} ${month} ${year}, ${displayHours}:${minutes} ${ampm} ${tzAbbr}`
      } catch (error) {
        return "Invalid time"
      }
    }

    timezones.forEach((tz) => {
      if (tz.value !== fromTimezone) {
        convertedTimes[tz.value] = formatDateTime(inputDateTime, tz.value)
      }
    })

    return convertedTimes
  }

  const convertedTimes = convertTime(meetingTime, selectedTimezone)

  const addAgendaItem = () => {
    if (newAgendaItem.trim()) {
      setAgendaItems([...agendaItems, newAgendaItem.trim()])
      setNewAgendaItem("")
    }
  }

  const removeAgendaItem = (index: number) => {
    setAgendaItems(agendaItems.filter((_, i) => i !== index))
  }

  const filteredMembers = teamData.filter(
    (member) =>
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.role.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const overallProgress = Math.round(
    teamMembers.reduce((sum, member) => sum + member.weeklyProgress, 0) / teamMembers.length,
  )

  const totalTasks = teamMembers.reduce((sum, member) => sum + member.metrics.total, 0)
  const completedTasks = teamMembers.reduce((sum, member) => sum + member.metrics.completed, 0)
  const onTimeMembers = teamMembers.filter((member) => member.metrics.onTime).length

  const toggleTask = (memberId: string, taskId: string) => {
    setTeamData((prev) =>
      prev.map((member) => {
        if (member.id === memberId) {
          const updatedTasks = member.weeklyTasks.map((task) =>
            task.id === taskId ? { ...task, completed: !task.completed } : task,
          )
          const completedCount = updatedTasks.filter((task) => task.completed).length
          const newProgress = Math.round((completedCount / updatedTasks.length) * 100)

          return {
            ...member,
            weeklyTasks: updatedTasks,
            weeklyProgress: newProgress,
            metrics: {
              ...member.metrics,
              completed: completedCount,
              total: updatedTasks.length,
            },
          }
        }
        return member
      }),
    )
  }

  const updateNotes = (memberId: string, notes: string) => {
    setTeamData((prev) => prev.map((member) => (member.id === memberId ? { ...member, notes } : member)))
  }

  const addTask = (memberId: string) => {
    const taskText = newTaskInputs[memberId]
    if (!taskText || !taskText.trim()) return

    console.log("[v0] Adding task:", taskText, "for member:", memberId)

    const newTask = {
      id: `${memberId}_${Date.now()}`,
      task: taskText,
      completed: false,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      priority: "medium",
    }

    setTeamData((prev) =>
      prev.map((member) =>
        member.id === memberId
          ? {
              ...member,
              weeklyTasks: [...member.weeklyTasks, newTask],
              metrics: { ...member.metrics, total: member.metrics.total + 1 },
            }
          : member,
      ),
    )

    setNewTaskInputs((prev) => ({ ...prev, [memberId]: "" }))
  }

  const updateWeeklyReport = (memberId: string, report: string) => {
    setWeeklyUpdates((prev) => ({ ...prev, [memberId]: report }))
  }

  const updateOverviewContent = (memberId: string, content: string) => {
    setEditableOverview((prev) => ({ ...prev, [memberId]: content }))
  }

  const startEditingResponsibility = (memberId: string, index: number) => {
    setEditingResponsibility((prev) => ({ ...prev, [memberId]: index }))
    const currentText = teamMembers.find((m) => m.id === memberId)?.responsibilities[index] || ""
    setEditableResponsibilities((prev) => ({ ...prev, [`${memberId}-${index}`]: currentText }))
  }

  const saveResponsibility = (memberId: string, index: number) => {
    const newText = editableResponsibilities[`${memberId}-${index}`]
    if (newText) {
      // Update the team member's responsibility
      const updatedMembers = teamMembers.map((member) => {
        if (member.id === memberId) {
          const updatedResponsibilities = [...member.responsibilities]
          updatedResponsibilities[index] = newText
          return { ...member, responsibilities: updatedResponsibilities }
        }
        return member
      })
      // In a real app, you would save this to a database
      console.log("[v0] Saved responsibility:", newText)
    }
    setEditingResponsibility((prev) => ({ ...prev, [memberId]: null }))
  }

  const updateMetricsContent = (memberId: string, content: string) => {
    setEditableMetrics((prev) => ({ ...prev, [memberId]: content }))
  }

  const updateResponsibilitiesContent = (memberId: string, content: string) => {
    setEditableResponsibilities((prev) => ({ ...prev, [memberId]: content }))
  }

  const updateTaskText = (memberId: string, taskId: string, newText: string) => {
    if (!newText.trim()) return

    setTeamData((prev) =>
      prev.map((member) => {
        if (member.id === memberId) {
          const updatedTasks = member.weeklyTasks.map((task) =>
            task.id === taskId ? { ...task, task: newText } : task,
          )
          return {
            ...member,
            weeklyTasks: updatedTasks,
          }
        }
        return member
      }),
    )
  }

  const deleteTask = (memberId: string, taskId: string) => {
    setTeamData((prev) =>
      prev.map((member) => {
        if (member.id === memberId) {
          const updatedTasks = member.weeklyTasks.filter((task) => task.id !== taskId)
          const completedCount = updatedTasks.filter((task) => task.completed).length
          const newProgress = updatedTasks.length > 0 ? Math.round((completedCount / updatedTasks.length) * 100) : 0

          return {
            ...member,
            weeklyTasks: updatedTasks,
            weeklyProgress: newProgress,
            metrics: {
              ...member.metrics,
              completed: completedCount,
              total: updatedTasks.length,
            },
          }
        }
        return member
      }),
    )
  }

  const saveMeeting = () => {
    if (!meetingTitle || !meetingDate || !meetingTime) {
      alert("Please fill in all meeting details")
      return
    }

    const newMeeting = {
      id: Date.now(),
      title: meetingTitle,
      date: meetingDate,
      time: meetingTime,
      timezone: selectedTimezone,
      agenda: agendaItems,
      notes: meetingNotes,
      convertedTimes: convertedTimes,
      createdAt: new Date().toISOString(),
    }

    setSavedMeetings((prev) => [...prev, newMeeting])

    // Create notification
    const notification = {
      id: Date.now(),
      type: "meeting",
      title: "Meeting Scheduled",
      message: `${meetingTitle} scheduled for ${meetingDate} at ${meetingTime}`,
      timestamp: new Date().toISOString(),
      read: false,
    }

    setNotifications((prev) => [notification, ...prev])

    // Clear form
    setMeetingTitle("")
    setMeetingDate("")
    setMeetingTime("")
    setAgendaItems([])
    setMeetingNotes("")
    setSelectedTimezone("")

    alert("Meeting saved successfully!")
  }

  const addNote = (meetingId, note) => {
    if (!note.trim()) return

    setSavedMeetings((prev) =>
      prev.map((meeting) =>
        meeting.id === meetingId ? { ...meeting, notes: meeting.notes + (meeting.notes ? "\n" : "") + note } : meeting,
      ),
    )

    // Create notification for note
    const notification = {
      id: Date.now(),
      type: "note",
      title: "Note Added",
      message: `Note added to meeting: ${savedMeetings.find((m) => m.id === meetingId)?.title}`,
      timestamp: new Date().toISOString(),
      read: false,
    }

    setNotifications((prev) => [notification, ...prev])
  }

  const deleteMeeting = (meetingId) => {
    setSavedMeetings((prev) => prev.filter((meeting) => meeting.id !== meetingId))

    const notification = {
      id: Date.now(),
      type: "delete",
      title: "Meeting Deleted",
      message: "A meeting has been removed from your schedule",
      timestamp: new Date().toISOString(),
      read: false,
    }

    setNotifications((prev) => [notification, ...prev])
  }

  const markNotificationAsRead = (notificationId) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === notificationId ? { ...notif, read: true } : notif)))
  }

  const getUpcomingMeeting = () => {
    if (savedMeetings.length === 0) return null

    const now = new Date()
    const upcomingMeetings = savedMeetings
      .filter((meeting) => {
        const meetingDateTime = new Date(`${meeting.date}T${meeting.time}:00`)
        return meetingDateTime > now
      })
      .sort((a, b) => {
        const dateA = new Date(`${a.date}T${a.time}:00`)
        const dateB = new Date(`${b.date}T${b.time}:00`)
        return dateA.getTime() - dateB.getTime()
      })

    return upcomingMeetings.length > 0 ? upcomingMeetings[0] : null
  }

  const upcomingMeeting = getUpcomingMeeting()

  const updateTask = (memberId: string, taskId: string, newText: string) => {
    setTeamData((prev) =>
      prev.map((member) => {
        if (member.id === memberId) {
          const updatedTasks = member.weeklyTasks.map((task) =>
            task.id === taskId ? { ...task, task: newText } : task,
          )
          return { ...member, weeklyTasks: updatedTasks }
        }
        return member
      }),
    )
  }

  const addResponsibility = (memberId: string) => {
    const responsibilityText = newResponsibilityInputs[memberId]
    if (!responsibilityText || !responsibilityText.trim()) return

    // Update the team member's responsibilities
    const updatedMembers = teamMembers.map((member) => {
      if (member.id === memberId) {
        return { ...member, responsibilities: [...member.responsibilities, responsibilityText] }
      }
      return member
    })

    // In a real app, you would save this to a database
    console.log("[v0] Added new responsibility:", responsibilityText)

    setNewResponsibilityInputs((prev) => ({ ...prev, [memberId]: "" }))
  }

  const saveOverviewNotes = (memberId: string) => {
    const content = editableOverview[memberId]
    if (content) {
      console.log("[v0] Saved overview notes for", memberId, ":", content)
      // Add notification
      const notification = {
        id: Date.now(),
        type: "save",
        title: "Notes Saved",
        message: `Overview notes saved for ${teamMembers.find((m) => m.id === memberId)?.name}`,
        timestamp: new Date().toISOString(),
        read: false,
      }
      setNotifications((prev) => [notification, ...prev])
      alert("Notes saved successfully!")
    }
  }

  const saveMetricsAnalysis = (memberId: string) => {
    const content = editableMetrics[memberId]
    if (content) {
      console.log("[v0] Saved metrics analysis for", memberId, ":", content)
      // Add notification
      const notification = {
        id: Date.now(),
        type: "save",
        title: "Analysis Saved",
        message: `Metrics analysis saved for ${teamMembers.find((m) => m.id === memberId)?.name}`,
        timestamp: new Date().toISOString(),
        read: false,
      }
      setNotifications((prev) => [notification, ...prev])
      alert("Analysis saved successfully!")
    }
  }

  const saveWeeklyReport = (memberId: string) => {
    const report = weeklyUpdates[memberId]
    if (report) {
      console.log("[v0] Weekly report submitted by", memberId, ":", report)
      // Add notification
      const notification = {
        id: Date.now(),
        type: "report",
        title: "Weekly Report Submitted",
        message: `${teamMembers.find((m) => m.id === memberId)?.name} submitted weekly report`,
        timestamp: new Date().toISOString(),
        read: false,
      }
      setNotifications((prev) => [notification, ...prev])
      alert("Weekly report submitted successfully!")
    }
  }

  const saveCMOReport = () => {
    console.log("[v0] CMO Report saved")
    const notification = {
      id: Date.now(),
      type: "save",
      title: "CMO Report Saved",
      message: "Bi-weekly CMO report has been saved",
      timestamp: new Date().toISOString(),
      read: false,
    }
    setNotifications((prev) => [notification, ...prev])
    alert("CMO Report saved successfully!")
  }

  const exportPDFReport = () => {
    console.log("[v0] Exporting CMO Report as PDF")
    // In a real app, this would generate and download a PDF
    const notification = {
      id: Date.now(),
      type: "export",
      title: "PDF Exported",
      message: "CMO report has been exported as PDF",
      timestamp: new Date().toISOString(),
      read: false,
    }
    setNotifications((prev) => [notification, ...prev])
    alert("PDF export initiated! Check your downloads folder.")
  }

  return (
    <div
      className={`min-h-screen transition-all duration-700 ${darkMode ? "dark bg-gray-900" : `bg-gradient-to-br ${backgroundGradient}`}`}
    >
      {upcomingMeeting && (
        <div className="sticky top-0 z-50 bg-gradient-to-r from-emerald-500/90 to-teal-500/90 backdrop-blur-xl border-b border-white/20 shadow-lg">
          <div className="container mx-auto px-4 py-3">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                <div>
                  <h3 className="text-white font-semibold text-sm lg:text-base">Upcoming: {upcomingMeeting.title}</h3>
                  <p className="text-emerald-100 text-xs">
                    {upcomingMeeting.date} at {upcomingMeeting.time} (
                    {timezones.find((tz) => tz.value === upcomingMeeting.timezone)?.label})
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-4 text-xs">
                {/* Show current timezone */}
                <div className="bg-white/20 rounded-lg px-3 py-2 text-center">
                  <div className="text-emerald-100 font-medium">
                    {timezones.find((tz) => tz.value === upcomingMeeting.timezone)?.label.split(" ")[0]}
                  </div>
                  <div className="text-white font-semibold">{upcomingMeeting.time}</div>
                </div>

                {/* Show converted times for other timezones */}
                {Object.entries(upcomingMeeting.convertedTimes || {})
                  .slice(0, 3)
                  .map(([timezone, time]) => (
                    <div key={timezone} className="bg-white/20 rounded-lg px-3 py-2 text-center">
                      <div className="text-emerald-100 font-medium">
                        {timezones.find((tz) => tz.value === timezone)?.label.split(" ")[0]}
                      </div>
                      <div className="text-white font-semibold text-xs">
                        {typeof time === "string" ? time.split(",")[1]?.trim() || time : time}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-b border-white/20 shadow-lg shadow-black/5">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 sm:space-x-6">
              <div className="flex items-center space-x-2 sm:space-x-3 group">
                <div className="relative">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/25 group-hover:shadow-emerald-500/40 transition-all duration-300 group-hover:scale-105">
                    <Sparkles className="text-white w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    eHealthyInfo
                  </h1>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">Team Work Tracker</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="relative group hidden sm:block">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 group-hover:text-emerald-500 transition-colors" />
                <Input
                  placeholder="Search team members..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 w-60 lg:w-80 h-10 sm:h-12 rounded-2xl border-0 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm shadow-lg shadow-black/5 focus:shadow-emerald-500/20 focus:bg-white/80 transition-all duration-300"
                />
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setDarkMode(!darkMode)}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl hover:bg-white/60 dark:hover:bg-gray-800/60 backdrop-blur-sm transition-all duration-300 hover:scale-105"
              >
                {darkMode ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
              </Button>

              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl hover:bg-white/60 dark:hover:bg-gray-800/60 backdrop-blur-sm transition-all duration-300 hover:scale-105 relative"
                >
                  <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
                  {notifications.filter((n) => !n.read).length > 0 && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs text-white font-bold animate-pulse">
                      {notifications.filter((n) => !n.read).length}
                    </div>
                  )}
                </Button>

                {showNotifications && (
                  <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 z-50 max-h-96 overflow-y-auto">
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                      <h3 className="font-semibold text-gray-800 dark:text-white">Notifications</h3>
                    </div>
                    <div className="p-2">
                      {notifications.length === 0 ? (
                        <p className="text-center text-gray-500 dark:text-gray-400 py-8">No notifications</p>
                      ) : (
                        notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`p-3 rounded-xl mb-2 cursor-pointer transition-all duration-300 ${
                              notification.read
                                ? "bg-gray-50 dark:bg-gray-700/50"
                                : "bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-700"
                            }`}
                            onClick={() => markNotificationAsRead(notification.id)}
                          >
                            <div className="flex items-start space-x-3">
                              <div
                                className={`w-2 h-2 rounded-full mt-2 ${notification.read ? "bg-gray-400" : "bg-emerald-500"}`}
                              />
                              <div className="flex-1">
                                <h4 className="font-medium text-sm text-gray-800 dark:text-white">
                                  {notification.title}
                                </h4>
                                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{notification.message}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                                  {new Date(notification.timestamp).toLocaleString()}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Meeting Scheduler Section */}
      <main className="container mx-auto px-4 sm:px-6 py-8">
        <div className="space-y-8">
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl shadow-xl rounded-3xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Schedule Meeting</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <Input
                  placeholder="Meeting Title"
                  value={meetingTitle}
                  onChange={(e) => setMeetingTitle(e.target.value)}
                  className="rounded-xl"
                />
                <Input
                  type="date"
                  value={meetingDate}
                  onChange={(e) => setMeetingDate(e.target.value)}
                  className="rounded-xl"
                />
                <Input
                  type="time"
                  value={meetingTime}
                  onChange={(e) => setMeetingTime(e.target.value)}
                  className="rounded-xl"
                />
                <select
                  value={selectedTimezone}
                  onChange={(e) => setSelectedTimezone(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                >
                  <option value="">Select Timezone</option>
                  {timezones.map((tz) => (
                    <option key={tz.value} value={tz.value}>
                      {tz.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Agenda Items</h3>
                  <div className="flex gap-2 mb-2">
                    <Input
                      placeholder="Add agenda item"
                      value={newAgendaItem}
                      onChange={(e) => setNewAgendaItem(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && addAgendaItem()}
                      className="rounded-xl"
                    />
                    <Button onClick={addAgendaItem} className="rounded-xl">
                      Add
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {agendaItems.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 p-2 rounded-lg"
                      >
                        <span className="text-sm">{item}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeAgendaItem(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          ×
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                <textarea
                  placeholder="Meeting Notes"
                  value={meetingNotes}
                  onChange={(e) => setMeetingNotes(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 min-h-[100px]"
                />

                <Button onClick={saveMeeting} className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-600">
                  Save Meeting
                </Button>
              </div>
            </div>

            {/* Timezone Converter */}
            {meetingTime && meetingDate && selectedTimezone && (
              <div className="mt-6 p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                <h3 className="font-semibold mb-3">Meeting Times Across Timezones</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {Object.entries(convertedTimes).map(([timezone, time]) => (
                    <div key={timezone} className="bg-white dark:bg-gray-800 p-3 rounded-lg text-center">
                      <div className="font-medium text-sm text-gray-600 dark:text-gray-400">
                        {timezones.find((tz) => tz.value === timezone)?.label.split(" ")[0]}
                      </div>
                      <div className="font-semibold text-sm">{time}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Dashboard Tabs */}
          <div className="flex flex-wrap justify-center space-x-1 mb-8 bg-white/30 dark:bg-gray-800/30 backdrop-blur-xl rounded-2xl p-2">
            {[
              { id: "overview", label: "Team Overview", icon: "👥" },
              { id: "metrics", label: "Weekly Metrics", icon: "📊" },
              { id: "responsibilities", label: "Responsibilities", icon: "📋" },
              { id: "updates", label: "Weekly Updates", icon: "📝" },
              { id: "cmo-report", label: "CMO Report", icon: "📈" }, // Fixed tab id to match conditional rendering
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 text-sm ${
                  activeTab === tab.id
                    ? "bg-emerald-500 text-white shadow-lg transform scale-105"
                    : "text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-700/50"
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Team Overview Tab */}
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMembers.map((member) => (
                <div
                  key={member.id}
                  className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl shadow-xl rounded-3xl p-6 hover:shadow-2xl hover:scale-105 transition-all duration-500 transform hover:-translate-y-2 animate-in slide-in-from-bottom-4 fade-in-0"
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={member.avatar || "/placeholder.svg"}
                      alt={member.name}
                      className="w-12 h-12 rounded-2xl object-cover hover:scale-110 transition-transform duration-300"
                    />
                    <div>
                      <h3 className="font-bold text-lg text-gray-800 dark:text-white">{member.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{member.role}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-3">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Progress</span>
                        <span className="text-sm font-bold text-gray-800 dark:text-white">
                          {member.weeklyProgress}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-2 rounded-full transition-all duration-700 ease-out"
                          style={{ width: `${member.weeklyProgress}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm text-gray-800 dark:text-white">Weekly Tasks</h4>
                      {member.weeklyTasks.map((task, index) => (
                        <div
                          key={task.id}
                          className="flex items-center space-x-2 group animate-in slide-in-from-left-2 fade-in-0"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => toggleTask(member.id, task.id)}
                            className="rounded transition-all duration-200 hover:scale-110"
                          />
                          {editingTask === `${member.id}-${task.id}` ? (
                            <input
                              type="text"
                              value={taskEditText}
                              onChange={(e) => setTaskEditText(e.target.value)}
                              onBlur={() => {
                                updateTaskText(member.id, task.id, taskEditText)
                                setEditingTask(null)
                              }}
                              onKeyPress={(e) => {
                                if (e.key === "Enter") {
                                  updateTaskText(member.id, task.id, taskEditText)
                                  setEditingTask(null)
                                }
                              }}
                              className="flex-1 text-sm bg-transparent border-b border-emerald-500 focus:outline-none focus:border-emerald-600 transition-colors duration-200"
                              autoFocus
                            />
                          ) : (
                            <span
                              className={`text-sm cursor-pointer flex-1 hover:text-emerald-600 transition-colors duration-200 ${
                                task.completed
                                  ? "line-through text-gray-500 dark:text-gray-400"
                                  : "text-gray-700 dark:text-gray-300"
                              }`}
                              onClick={() => {
                                setEditingTask(`${member.id}-${task.id}`)
                                setTaskEditText(task.task)
                              }}
                            >
                              {task.task}
                            </span>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => deleteTask(member.id, task.id)}
                            className="opacity-0 group-hover:opacity-100 transition-all duration-300 h-6 w-6 p-0 text-red-500 hover:text-red-700 hover:scale-110 hover:rotate-90"
                          >
                            ×
                          </Button>
                        </div>
                      ))}

                      <div className="flex space-x-2 mt-3">
                        <input
                          type="text"
                          placeholder="Add new task..."
                          value={newTaskInputs[member.id] || ""}
                          onChange={(e) => {
                            console.log("[v0] Input change:", e.target.value)
                            setNewTaskInputs((prev) => ({ ...prev, [member.id]: e.target.value }))
                          }}
                          onKeyPress={(e) => {
                            if (e.key === "Enter") {
                              console.log("[v0] Enter pressed, adding task")
                              addTask(member.id)
                            }
                          }}
                          className="flex-1 text-sm p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-800/50 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all duration-200"
                        />
                        <Button
                          size="sm"
                          onClick={() => {
                            console.log("[v0] Add button clicked")
                            addTask(member.id)
                          }}
                          className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95"
                        >
                          +
                        </Button>
                      </div>
                    </div>

                    <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl border-2 border-dashed border-blue-300 dark:border-blue-600 hover:border-blue-400 transition-colors duration-300">
                      <h4 className="font-semibold text-sm mb-2 text-blue-800 dark:text-blue-300">
                        Team Overview Notes
                      </h4>
                      <textarea
                        placeholder="Add overview notes..."
                        value={editableOverview[member.id] || ""}
                        onChange={(e) => setEditableOverview((prev) => ({ ...prev, [member.id]: e.target.value }))}
                        className="w-full p-2 text-sm bg-white/70 dark:bg-gray-800/70 border border-blue-300 dark:border-blue-600 rounded-lg resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                        rows={3}
                      />
                      <Button
                        size="sm"
                        className="mt-2 bg-blue-500 hover:bg-blue-600 text-white hover:scale-105 active:scale-95 transition-all duration-200"
                        onClick={() => saveOverviewNotes(member.id)}
                      >
                        Save Notes
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Weekly Metrics Tab */}
          {activeTab === "metrics" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMembers.map((member) => (
                <div
                  key={member.id}
                  className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl shadow-xl rounded-3xl p-6 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={member.avatar || "/placeholder.svg"}
                      alt={member.name}
                      className="w-12 h-12 rounded-2xl object-cover"
                    />
                    <div>
                      <h3 className="font-bold text-lg text-gray-800 dark:text-white">{member.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{member.role}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="bg-emerald-50 dark:bg-emerald-900/20 p-2 rounded-lg transition-all duration-200 hover:scale-105">
                        <div className="text-lg font-bold text-emerald-600">{member.metrics.completed}</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Completed</div>
                      </div>
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded-lg transition-all duration-200 hover:scale-105">
                        <div className="text-lg font-bold text-blue-600">{member.metrics.total}</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Total</div>
                      </div>
                      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-2 rounded-lg transition-all duration-200 hover:scale-105">
                        <div className="text-lg font-bold text-yellow-600">{member.weeklyProgress}%</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Progress</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-sm mb-2">Performance Analysis</h4>
                      <textarea
                        placeholder="Add performance metrics, analysis, and improvement tracking..."
                        value={editableMetrics[member.id] || ""}
                        onChange={(e) => updateMetricsContent(member.id, e.target.value)}
                        className="w-full p-3 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 bg-white/30 dark:bg-gray-800/30 backdrop-blur-sm min-h-[100px] text-sm transition-all duration-200 focus:border-emerald-500 focus:bg-white/50 dark:focus:bg-gray-800/50"
                      />
                      <Button
                        size="sm"
                        onClick={() => saveMetricsAnalysis(member.id)}
                        className="mt-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-1 rounded-lg transition-all duration-200"
                      >
                        Save Analysis
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Responsibilities Tab */}
          {activeTab === "responsibilities" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredMembers.map((member) => (
                <div
                  key={member.id}
                  className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl shadow-xl rounded-3xl p-6 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={member.avatar || "/placeholder.svg"}
                      alt={member.name}
                      className="w-12 h-12 rounded-2xl object-cover"
                    />
                    <div>
                      <h3 className="font-bold text-lg text-gray-800 dark:text-white">{member.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{member.role}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-800 dark:text-white mb-3">Core Responsibilities</h4>
                      <ul className="space-y-2">
                        {member.responsibilities.map((responsibility, index) => (
                          <li
                            key={index}
                            className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 group"
                          >
                            <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                            {editingResponsibility[member.id] === index ? (
                              <div className="flex-1 space-y-2">
                                <textarea
                                  value={editableResponsibilities[`${member.id}-${index}`] || ""}
                                  onChange={(e) =>
                                    setEditableResponsibilities((prev) => ({
                                      ...prev,
                                      [`${member.id}-${index}`]: e.target.value,
                                    }))
                                  }
                                  className="w-full p-2 rounded-lg border-2 border-emerald-500 bg-white dark:bg-gray-800 text-sm min-h-[60px] focus:outline-none"
                                  autoFocus
                                />
                                <div className="flex space-x-2">
                                  <Button
                                    size="sm"
                                    onClick={() => saveResponsibility(member.id, index)}
                                    className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1 text-xs"
                                  >
                                    Save
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => setEditingResponsibility((prev) => ({ ...prev, [member.id]: null }))}
                                    className="px-3 py-1 text-xs"
                                  >
                                    Cancel
                                  </Button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex-1 flex items-start justify-between">
                                <span className="text-sm text-gray-700 dark:text-gray-300">{responsibility}</span>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => startEditingResponsibility(member.id, index)}
                                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1 h-auto text-xs"
                                >
                                  Edit
                                </Button>
                              </div>
                            )}
                          </li>
                        ))}

                        <div className="flex space-x-2 mt-3">
                          <input
                            type="text"
                            placeholder="Add new core responsibility..."
                            value={newResponsibilityInputs[member.id] || ""}
                            onChange={(e) =>
                              setNewResponsibilityInputs((prev) => ({ ...prev, [member.id]: e.target.value }))
                            }
                            onKeyPress={(e) => e.key === "Enter" && addResponsibility(member.id)}
                            className="flex-1 text-sm p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-800/50"
                          />
                          <Button
                            size="sm"
                            onClick={() => addResponsibility(member.id)}
                            className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1 rounded-lg transition-all duration-200"
                          >
                            +
                          </Button>
                        </div>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-800 dark:text-white mb-3">Weekly Metrics</h4>
                      <div className="grid grid-cols-3 gap-2 text-center mb-4">
                        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-xl transition-all duration-200 hover:scale-105">
                          <input
                            type="number"
                            value={teamMembers.find((m) => m.id === member.id)?.metrics.completed}
                            onChange={(e) => {
                              // Update completed metrics
                              console.log("[v0] Updated completed metrics:", e.target.value)
                            }}
                            className="w-full text-lg font-bold text-emerald-600 bg-transparent text-center border-none focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded"
                          />
                          <div className="text-xs text-gray-600 dark:text-gray-400">Completed</div>
                        </div>
                        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-xl transition-all duration-200 hover:scale-105">
                          <input
                            type="number"
                            value={teamMembers.find((m) => m.id === member.id)?.metrics.total}
                            onChange={(e) => {
                              // Update total metrics
                              console.log("[v0] Updated total metrics:", e.target.value)
                            }}
                            className="w-full text-lg font-bold text-blue-600 bg-transparent text-center border-none focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                          />
                          <div className="text-xs text-gray-600 dark:text-gray-400">Total</div>
                        </div>
                        <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-xl transition-all duration-200 hover:scale-105">
                          <input
                            type="number"
                            value={teamMembers.find((m) => m.id === member.id)?.weeklyProgress}
                            onChange={(e) => {
                              // Update progress percentage
                              console.log("[v0] Updated progress:", e.target.value)
                            }}
                            className="w-full text-lg font-bold text-yellow-600 bg-transparent text-center border-none focus:outline-none focus:ring-2 focus:ring-yellow-500 rounded"
                          />
                          <div className="text-xs text-gray-600 dark:text-gray-400">Progress %</div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-sm mb-2 text-gray-800 dark:text-white">
                        Additional Notes & Updates
                      </h4>
                      <textarea
                        placeholder="Add responsibility updates, changes, or additional notes..."
                        value={editableResponsibilities[member.id] || ""}
                        onChange={(e) => updateResponsibilitiesContent(member.id, e.target.value)}
                        className="w-full p-3 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 bg-white/30 dark:bg-gray-800/30 backdrop-blur-sm min-h-[100px] text-sm text-gray-700 dark:text-gray-300 transition-all duration-200 focus:border-emerald-500 focus:bg-white/50 dark:focus:bg-gray-800/50"
                      />
                      <Button
                        size="sm"
                        onClick={() => {
                          console.log("[v0] Saved additional notes:", editableResponsibilities[member.id])
                        }}
                        className="mt-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-1 rounded-lg transition-all duration-200"
                      >
                        Save Updates
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Weekly Updates Tab */}
          {activeTab === "updates" && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Weekly Team Reports</h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Team members submit their weekly progress reports here
                </p>
              </div>

              {teamMembers
                .filter((member) => member.name !== "Bimal") // Exclude Bimal from weekly reports
                .map((member) => (
                  <div
                    key={member.id}
                    className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl shadow-xl rounded-3xl p-6 hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <img
                        src={member.avatar || "/placeholder.svg"}
                        alt={member.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-bold text-lg text-gray-800 dark:text-white">{member.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{member.role}</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl border-2 border-dashed border-purple-300 dark:border-purple-600">
                        <h4 className="font-semibold text-sm mb-3 text-purple-800 dark:text-purple-300">
                          Weekly Report to Bimal
                        </h4>
                        <textarea
                          placeholder={`${member.name}, submit your weekly report here...`}
                          value={weeklyUpdates[member.id] || ""}
                          onChange={(e) => updateWeeklyReport(member.id, e.target.value)}
                          className="w-full p-3 text-sm bg-white/70 dark:bg-gray-800/70 border border-purple-300 dark:border-purple-600 rounded-lg resize-none focus:ring-2 focus:ring-purple-500"
                          rows={6}
                        />
                        <div className="flex justify-between items-center mt-3">
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            Last updated: {new Date().toLocaleDateString()}
                          </span>
                          <Button
                            size="sm"
                            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                            onClick={() => saveWeeklyReport(member.id)}
                          >
                            Submit Report
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* CMO Report Tab */}
          {activeTab === "cmo-report" && (
            <div className="space-y-6">
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl shadow-xl rounded-3xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">CMO Bi-Weekly Report</h2>
                  <div className="flex gap-2">
                    <Button variant="outline" className="rounded-xl bg-transparent" onClick={exportPDFReport}>
                      <span>Export PDF</span>
                    </Button>
                    <Button className="rounded-xl bg-emerald-500 hover:bg-emerald-600" onClick={saveCMOReport}>
                      <span>Save Report</span>
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-xl text-center">
                    <div className="text-2xl font-bold text-emerald-600">{overallProgress}%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Overall Progress</div>
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {completedTasks}/{totalTasks}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Tasks Completed</div>
                  </div>
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-xl text-center">
                    <div className="text-2xl font-bold text-yellow-600">
                      {onTimeMembers}/{teamMembers.length}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">On-Time Members</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Report Period</label>
                    <div className="flex gap-4">
                      <Input
                        type="date"
                        value={reportPeriod.start}
                        onChange={(e) => setReportPeriod((prev) => ({ ...prev, start: e.target.value }))}
                        className="rounded-xl"
                      />
                      <Input
                        type="date"
                        value={reportPeriod.end}
                        onChange={(e) => setReportPeriod((prev) => ({ ...prev, end: e.target.value }))}
                        className="rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Executive Summary & Recommendations</label>
                    <textarea
                      placeholder="Add executive summary, key achievements, challenges, and recommendations for the CMO..."
                      value={reportNotes}
                      onChange={(e) => setReportNotes(e.target.value)}
                      className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 min-h-[200px]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
