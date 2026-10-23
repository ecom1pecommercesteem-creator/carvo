import {
  BarChart3,
  CalendarDays,
  CarFront,
  ClipboardList,
  FingerprintPattern,
  LayoutDashboard,
  Plus,
  Settings,
  Target,
  Users,
} from "lucide-react"

export const navigation = [
  {
    label: "Overview",
    items: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },

  {
    label: "Rentals",
    items: [
      {
        title: "Bookings",
        url: "/bookings",
        icon: ClipboardList,
      },
      {
        title: "Cars",
        url: "/cars",
        icon: CarFront,
      },
    ],
  },

  {
    label: "Analytics",
    items: [
      {
        title: "Reports",
        url: "/reports",
        icon: BarChart3,
      },
    ],
  },

  {
    label: "",
    items: [
      {
        title: "Leads",
        url: "/leads",
        icon: Target,
        items: [
          {
            title: "All Leads",
            url: "/leads",
          },
          {
            title: "Board",
            url: "/leads/pipeline",
          },
          {
            title: "Add Lead",
            url: "/leads/new",
            icon: Plus,
          },
        ],
      },

      {
        title: "Customers",
        url: "/contacts",
        icon: Users,
      },
    ],
  },

  {
    label: "Authentication",
    items: [
      {
        title: "Auth",
        url: "/auth",
        icon: FingerprintPattern,
        items: [
          {
            title: "Login",
            url: "/auth/login",
          },
          {
            title: "Register",
            url: "/auth/register",
          },
          {
            title: "Forgot Password",
            url: "/auth/forgot-password",
            icon: Plus,
          },
          {
            title: "Reset Password",
            url: "/auth/reset-password",
            icon: Plus,
          },
          {
            title: "Verify Email",
            url: "/auth/verify-email",
            icon: Plus,
          },
          {
            title: "Two Factor",
            url: "/auth/two-factor",
            icon: Plus,
          },
          {
            title: "Accept Invite",
            url: "/auth/accept-invite",
            icon: Plus,
          },
          {
            title: "Password Success",
            url: "/auth/password-success",
            icon: Plus,
          },
        ],
      },
    ],
  },

  {
    label: "Schedule",
    items: [
      {
        title: "Calendar",
        url: "/calendar",
        icon: CalendarDays,
      },
    ],
  },

  {
    label: "Workspace",
    items: [
      {
        title: "Team",
        url: "/team",
        icon: Users,
      },
    ],
  },

  {
    label: "Settings",
    items: [
      {
        title: "Settings",
        url: "/settings",
        icon: Settings,
      },
    ],
  },
] as const
