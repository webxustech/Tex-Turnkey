import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Header } from "@/components/landing/Header";
import { Button } from "@/components/ui/button";
import {
  Lock,
  User,
  Shield,
  Layers,
  Sparkles,
  Inbox,
  Settings as SettingsIcon,
  Plus,
  Edit2,
  Trash2,
  Send,
  Upload,
  Eye,
  EyeOff,
  LogOut,
  Mail,
  Phone,
  MapPin,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  RefreshCw,
  Search,
  FileText,
  Clock,
  Compass,
  Cpu,
  ArrowUpRight,
  MessageSquare,
  Server,
  Globe,
  Loader2,
  Bell,
  ChevronDown,
  SlidersHorizontal,
  Home,
  Check,
  X,
  Building,
  Building2,
  Info,
  MoreVertical,
  BedDouble,
  Bath,
  Maximize,
  Filter,
  ShoppingBag,
  ShoppingCart,
  TrendingUp,
  Activity,
  Users,
  Briefcase,
  Save
} from "lucide-react";
import { toast, Toaster } from "sonner";
import modernVilla from "@/assets/modern_villa.png";
import transparentVilla from "@/assets/transparent-villa.png";
import logo from "@/assets/logo.png";

export const Route = createFileRoute("/admin")({
  component: AdminPanelPage,
  head: () => ({
    meta: [
      { title: "Tex and Turnkey Admin Control" },
      { name: "description", content: "Management console for Tex and Turnkey dynamic interior design systems." }
    ]
  })
});

// Primary navigation tabs
type TabType = "dashboard" | "projects" | "messages" | "technology" | "settings" | "audit" | "careers";

interface UserType {
  id: number;
  email: string;
  full_name: string;
  role: "super_admin" | "content_editor" | "viewer";
  force_change: boolean;
}

function AdminPanelPage() {
  // Profile Dropdown & Modal State
  const [isAdminDropdownOpen, setIsAdminDropdownOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileTab, setProfileTab] = useState<"info" | "security">("info");
  const [profileFormData, setProfileFormData] = useState({
    full_name: "",
    email: "",
  });
  const [passwordFormData, setPasswordFormData] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth/profile.php", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken },
        body: JSON.stringify({ action: "update_profile", ...profileFormData })
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.user);
        toast.success(data.message || "Profile updated successfully.");
      } else {
        toast.error(data.error || "Failed to update profile.");
      }
    } catch (e) {
      toast.error("Network error while updating profile.");
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordFormData.new_password !== passwordFormData.confirm_password) {
      toast.error("New passwords do not match.");
      return;
    }
    try {
      const res = await fetch("/api/auth/profile.php", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken },
        body: JSON.stringify({ action: "change_password", ...passwordFormData })
      });
      const data = await res.json();
      if (data.success) {
        toast.success(data.message || "Password changed successfully.");
        setPasswordFormData({ current_password: "", new_password: "", confirm_password: "" });
        setIsProfileModalOpen(false);
      } else {
        toast.error(data.error || "Failed to change password.");
      }
    } catch (e) {
      toast.error("Network error while changing password.");
    }
  };

  // Auth Handlers
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [user, setUser] = useState<UserType | null>(null);
  const [csrfToken, setCsrfToken] = useState<string>("");
  
  // Ensure profile form data updates if user object changes
  useEffect(() => {
    if (user) {
      setProfileFormData({
        full_name: user.full_name || "",
        email: user.email || "",
      });
    }
  }, [user]);

  // Login Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Forgot Password states
  const [forgotPasswordState, setForgotPasswordState] = useState<"idle" | "requesting" | "token_sent">("idle");
  const [resetToken, setResetToken] = useState("");
  const [newResetPassword, setNewResetPassword] = useState("");
  const [isProcessingReset, setIsProcessingReset] = useState(false);

  const handleForgotPasswordRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email first.");
      return;
    }
    setIsProcessingReset(true);
    try {
      const res = await fetch("/api/auth/reset-password.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "request", email })
      });
      const data = await res.json();
      if (data.success) {
        toast.success(data.message);
        if (data.reset_token) {
          setResetToken(data.reset_token);
        }
        setForgotPasswordState("token_sent");
      } else {
        toast.error(data.error || "Failed to request reset.");
      }
    } catch (e) {
      toast.error("Network error.");
    } finally {
      setIsProcessingReset(false);
    }
  };

  const handleForgotPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetToken || !newResetPassword) return;
    setIsProcessingReset(true);
    try {
      const res = await fetch("/api/auth/reset-password.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset", token: resetToken, new_password: newResetPassword })
      });
      const data = await res.json();
      if (data.success) {
        toast.success(data.message);
        setForgotPasswordState("idle");
        setPassword("");
        setResetToken("");
        setNewResetPassword("");
      } else {
        toast.error(data.error || "Failed to reset password.");
      }
    } catch (e) {
      toast.error("Network error.");
    } finally {
      setIsProcessingReset(false);
    }
  };

  // Force password change states
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isChangingPass, setIsChangingPass] = useState(false);

  // UI state
  const [activeTab, setActiveTab] = useState<TabType>(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      const savedTab = localStorage.getItem("adminActiveTab") as TabType;
      return savedTab || "dashboard";
    }
    return "dashboard";
  });

  useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      localStorage.setItem("adminActiveTab", activeTab);
    }
  }, [activeTab]);

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMessageDropdownOpen, setIsMessageDropdownOpen] = useState(false);

  // CRUD Data States
  const [projects, setProjects] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [technology, setTechnology] = useState<any[]>([]);

  // Careers Data States
  const [careers, setCareers] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [careersTab, setCareersTab] = useState<"positions" | "applications">("positions");
  const [careerModalOpen, setCareerModalOpen] = useState(false);
  const [careerImageFile, setCareerImageFile] = useState<File | null>(null);
  const [editingCareer, setEditingCareer] = useState<any | null>(null);
  const [applicationDetailOpen, setApplicationDetailOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState<any | null>(null);
  const [tempApplicationStatus, setTempApplicationStatus] = useState<string>('pending');

  const [settings, setSettings] = useState<any[]>([]);
  const [settingsTab, setSettingsTab] = useState<"website" | "smtp" | "security">("website");
  const [auditLogs, setAuditLogs] = useState<any[]>([]);

  // Statistics counters
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalMessages: 0,
    totalTech: 0,
    unreadMessages: 0,
    lockoutAttempts: 0
  });

  // Modal / Edit States
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({ isOpen: false, title: "", message: "", onConfirm: () => {} });
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [featuredImage, setFeaturedImage] = useState<string>("");

  const [editingProject, setEditingProject] = useState<any | null>(null);
  const [selectedProjects, setSelectedProjects] = useState<number[]>([]);

  useEffect(() => {
    if (editingProject) {
      setFeaturedImage(editingProject.featured_image || "");
      try {
        const parsed = typeof editingProject.gallery_images === 'string' 
          ? JSON.parse(editingProject.gallery_images) 
          : editingProject.gallery_images;
        setGalleryImages(Array.isArray(parsed) ? parsed : []);
      } catch (e) {
        setGalleryImages([]);
      }
    } else {
      setFeaturedImage("");
      setGalleryImages([]);
    }
  }, [editingProject]);

  const [techModalOpen, setTechModalOpen] = useState(false);
  const [editingTech, setEditingTech] = useState<any | null>(null);
  const [messageDetailOpen, setMessageDetailOpen] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<any | null>(null);
  const [replyMessageOpen, setReplyMessageOpen] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [replyingMessage, setReplyingMessage] = useState<any | null>(null);
  const [messageFilter, setMessageFilter] = useState<"all" | "unread">("all");
  const [selectedMessageIds, setSelectedMessageIds] = useState<number[]>([]);

  // File Upload Helper state
  const [isUploading, setIsUploading] = useState(false);

  // Verify session on mount
  useEffect(() => {
    checkSession();
  }, []);

  // Fetch dashboard data if authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchDashboardData();
    }
  }, [isAuthenticated, activeTab]);

  const checkSession = async () => {
    try {
      const res = await fetch("/api/auth/session.php");
      const data = await res.json();
      if (data.success && data.authenticated) {
        setUser(data.user);
        setCsrfToken(data.csrf_token);
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
    } catch (e) {
      setIsAuthenticated(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setIsLoggingIn(true);
    try {
      const res = await fetch("/api/auth/login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (data.success) {
        setUser(data.user);
        setCsrfToken(data.csrf_token);
        setIsAuthenticated(true);
        toast.success(`Welcome back, ${data.user.full_name}!`);
      } else {
        toast.error(data.error || "Authentication failed.");
      }
    } catch (err) {
      toast.error("Network error while connecting.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleForcePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) return;
    
    setIsChangingPass(true);
    try {
      const res = await fetch("/api/auth/reset-password.php", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken
        },
        body: JSON.stringify({
          action: "change",
          current_password: currentPassword,
          new_password: newPassword,
          csrf_token: csrfToken // Double-safe fallback
        })
      });
      const data = await res.json();
      
      if (data.success) {
        toast.success("Password changed successfully!");
        if (user) {
          setUser({ ...user, force_change: false });
        }
      } else {
        toast.error(data.error || "Failed to update password.");
      }
    } catch (err) {
      toast.error("Network error while updating password.");
    } finally {
      setIsChangingPass(false);
    }
  };

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/auth/logout.php", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken
        },
        body: JSON.stringify({ csrf_token: csrfToken }) // Double-safe fallback
      });
      const data = await res.json();
      if (data.success) {
        setIsAuthenticated(false);
        setUser(null);
        setCsrfToken("");
        toast.info("Logged out successfully.");
      }
    } catch (e) {
      toast.error("Network error during logout.");
    }
  };

  const fetchDashboardData = async () => {
    setIsRefreshing(true);
    try {
      // 1. Projects
      if (activeTab === "dashboard" || activeTab === "projects") {
        const res = await fetch("/api/projects.php");
        const data = await res.json();
        if (data.success) setProjects(data.projects || []);
      }
      
      // Removed Services
      if (activeTab === "dashboard" || activeTab === "technology") {
        const res = await fetch("/api/technology.php");
        const data = await res.json();
        if (data.success) setTechnology(data.features || []);
      }

      // 4. Contact Inquiries
      if (activeTab === "dashboard" || activeTab === "messages") {
        const res = await fetch("/api/contact.php");
        const data = await res.json();
        if (data.success) setMessages(data.messages || []);
      }

      // 5. Settings & Audit Logs
      if (activeTab === "settings") {
        const res = await fetch("/api/settings.php");
        const data = await res.json();
        if (data.success) {
          setSettings(data.settings || []);
          if (data.audit_logs) {
            setAuditLogs(data.audit_logs);
          }
        }
      }

      // Careers and Applications
      if (activeTab === "dashboard" || activeTab === "careers") {
        const resCareers = await fetch("/api/careers.php");
        const dataCareers = await resCareers.json();
        if (dataCareers.success) setCareers(dataCareers.careers || []);

        const resApps = await fetch("/api/applications.php");
        const dataApps = await resApps.json();
        if (dataApps.success) setApplications(dataApps.applications || []);
      }

      // 6. Audit Logs removed, now fetched with Settings


    } catch (e) {
      toast.error("Failed to load admin data.");
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    setStats({
      totalProjects: projects.length,
      totalMessages: messages.length,
      totalTech: technology.length,
      unreadMessages: messages.filter(m => !m.is_read).length,
      lockoutAttempts: auditLogs.filter(log => !log.success).length
    });
  }, [projects, technology, messages, auditLogs]);

  // File Upload Helper
  const triggerImageUpload = async (file: File): Promise<string> => {
    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("csrf_token", csrfToken); // Double-safe fallback for multi-part

    try {
      const res = await fetch("/api/upload.php", {
        method: "POST",
        headers: {
          "X-CSRF-Token": csrfToken
        },
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Image uploaded successfully!");
        return data.url;
      } else {
        toast.error(data.error || "File upload rejected.");
        throw new Error(data.error);
      }
    } catch (e) {
      toast.error("File upload network error.");
      throw e;
    } finally {
      setIsUploading(false);
    }
  };

  // CRUD Mutations
  // --- CAREER HANDLERS ---
  const handleSaveCareer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCareer) return;
    try {
      let finalImageUrl = editingCareer.image_url;

      if (careerImageFile) {
        const formData = new FormData();
        formData.append("file", careerImageFile);
        
        const uploadRes = await fetch("/api/upload.php", {
          method: "POST",
          headers: { "X-CSRF-Token": csrfToken },
          body: formData
        });
        const uploadData = await uploadRes.json();
        
        if (uploadData.success) {
          finalImageUrl = uploadData.url;
        } else {
          toast.error(uploadData.error || "Failed to upload image.");
          return;
        }
      }

      const url = "/api/careers.php";
      const method = editingCareer.id ? "PUT" : "POST";
      const payload = { ...editingCareer, image_url: finalImageUrl };
      
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        toast.success(data.message);
        setCareerModalOpen(false);
        setCareerImageFile(null);
        fetchDashboardData();
      } else {
        toast.error(data.error || "Failed to save position.");
      }
    } catch (e) {
      toast.error("Network error.");
    }
  };

  const handleDeleteCareer = async (id: number) => {
    setConfirmDialog({
      isOpen: true,
      title: "Delete Position",
      message: "Are you sure you want to permanently delete this open position?",
      onConfirm: async () => {
        try {
          const res = await fetch(`/api/careers.php?id=${id}`, {
            method: "DELETE",
            headers: { "X-CSRF-Token": csrfToken }
          });
          const data = await res.json();
          if (data.success) {
            toast.success(data.message);
            fetchDashboardData();
          } else {
            toast.error(data.error || "Delete failed.");
          }
        } catch (e) {
          toast.error("Network error.");
        } finally {
          setConfirmDialog(prev => ({ ...prev, isOpen: false }));
        }
      }
    });
  };

  const handleUpdateApplicationStatus = async (id: number, status: string) => {
    try {
      const res = await fetch("/api/applications.php", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken },
        body: JSON.stringify({ id, status })
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Application status updated.");
        fetchDashboardData();
        setApplicationDetailOpen(false);
      } else {
        toast.error(data.error || "Failed to update status.");
      }
    } catch (e) {
      toast.error("Network error.");
    }
  };

  const handleDeleteApplication = async (id: number) => {
    setConfirmDialog({
      isOpen: true,
      title: "Delete Application",
      message: "Are you sure you want to delete this application and all associated data?",
      onConfirm: async () => {
        try {
          const res = await fetch(`/api/applications.php?id=${id}`, {
            method: "DELETE",
            headers: { "X-CSRF-Token": csrfToken }
          });
          const data = await res.json();
          if (data.success) {
            toast.success("Application deleted.");
            fetchDashboardData();
            if (selectedApplication?.id === id) setApplicationDetailOpen(false);
          } else {
            toast.error(data.error || "Delete failed.");
          }
        } catch (e) {
          toast.error("Network error.");
        } finally {
          setConfirmDialog(prev => ({ ...prev, isOpen: false }));
        }
      }
    });
  };
  // -------------------------

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (user?.role === "viewer") {
      toast.error("Forbidden: Viewer account is read-only.");
      return;
    }

    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);
    
    const projectData = {
      id: editingProject?.id,
      title: formData.get("title"),
      description: formData.get("description"),
      category: formData.get("category"),
      featured_image: featuredImage || formData.get("featured_image"),
      location: formData.get("location"),
      status: formData.get("status"),
      display_order: Number(formData.get("display_order")),
      gallery_images: galleryImages,
      csrf_token: csrfToken // Double-safe body fallback
    };

    try {
      const isEdit = !!editingProject?.id;
      const url = "/api/projects.php";
      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken
        },
        body: JSON.stringify(projectData)
      });
      const data = await res.json();

      if (data.success) {
        toast.success(isEdit ? "Project edited successfully!" : "New project added!");
        setProjectModalOpen(false);
        setEditingProject(null);
        fetchDashboardData();
      } else {
        toast.error(data.error || "Failed to save project changes.");
      }
    } catch (err) {
      toast.error("Network error while saving project.");
    }
  };

  const handleBulkDeleteProjects = () => {
    if (user?.role === "viewer") {
      toast.error("Forbidden: Viewer account is read-only.");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Bulk Delete Projects",
      message: `Are you sure you want to permanently delete ${selectedProjects.length} selected projects? This action cannot be undone.`,
      onConfirm: async () => {
        setConfirmDialog(prev => ({ ...prev, isOpen: false }));
        let successCount = 0;
        let failCount = 0;
        
        for (const id of selectedProjects) {
          try {
            const res = await fetch(`/api/projects.php?id=${id}`, {
              method: "DELETE",
              headers: { "X-CSRF-Token": csrfToken }
            });
            const data = await res.json();
            if (data.success) {
              successCount++;
            } else {
              failCount++;
            }
          } catch (err) {
            failCount++;
          }
        }
        
        if (successCount > 0) {
          toast.success(`Successfully deleted ${successCount} projects.`);
          setSelectedProjects([]);
          fetchDashboardData();
        }
        if (failCount > 0) {
          toast.error(`Failed to delete ${failCount} projects.`);
        }
      }
    });
  };

  const handleDeleteProject = async (id: number) => {
    if (user?.role === "viewer") {
      toast.error("Forbidden: Viewer account is read-only.");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Delete Project",
      message: "Are you sure you want to delete this project permanently?",
      onConfirm: async () => {
        try {
          const res = await fetch(`/api/projects.php?id=${id}`, {
            method: "DELETE",
            headers: { 
              "Content-Type": "application/json",
              "X-CSRF-Token": csrfToken 
            },
            body: JSON.stringify({ csrf_token: csrfToken }) // Double-safe body fallback
          });
          const data = await res.json();
          if (data.success) {
            toast.success("Project deleted successfully.");
            fetchDashboardData();
          } else {
            toast.error(data.error || "Failed to delete project.");
          }
        } catch (e) {
          toast.error("Network error during deletion.");
        }
        setConfirmDialog(prev => ({ ...prev, isOpen: false }));
      }
    });
  };



  // Technology CRUD
  const handleSaveTech = async (e: React.FormEvent) => {
    e.preventDefault();
    if (user?.role === "viewer") {
      toast.error("Forbidden: Viewer account is read-only.");
      return;
    }

    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);
    
    const techData = {
      id: editingTech?.id,
      title: formData.get("title"),
      description: formData.get("description"),
      icon_svg: formData.get("icon_svg"),
      display_order: Number(formData.get("display_order")),
      is_active: formData.get("is_active") === "true",
      csrf_token: csrfToken // Double-safe body fallback
    };

    try {
      const isEdit = !!editingTech?.id;
      const res = await fetch("/api/technology.php", {
        method: isEdit ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken
        },
        body: JSON.stringify(techData)
      });
      const data = await res.json();

      if (data.success) {
        toast.success(isEdit ? "Feature updated!" : "New technology feature added!");
        setTechModalOpen(false);
        setEditingTech(null);
        fetchDashboardData();
      } else {
        toast.error(data.error);
      }
    } catch (err) {
      toast.error("Network error while saving feature.");
    }
  };

  const handleDeleteTech = async (id: number) => {
    if (user?.role === "viewer") {
      toast.error("Viewer role is read-only.");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Remove Technology",
      message: "Remove this technology feature permanently?",
      onConfirm: async () => {
        try {
          const res = await fetch(`/api/technology.php?id=${id}`, {
            method: "DELETE",
            headers: { 
              "Content-Type": "application/json",
              "X-CSRF-Token": csrfToken 
            },
            body: JSON.stringify({ csrf_token: csrfToken }) // Double-safe body fallback
          });
          const data = await res.json();
          if (data.success) {
            toast.success("Technology feature removed.");
            fetchDashboardData();
          }
        } catch (e) {
          toast.error("Network deletion error.");
        }
        setConfirmDialog(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  // Inbox message operations
  const handleOpenMessage = async (msg: any) => {
    setSelectedMessage(msg);
    setMessageDetailOpen(true);
    
    // Automatically mark as read if not read
    if (!msg.is_read) {
      try {
        const res = await fetch("/api/contact.php", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "X-CSRF-Token": csrfToken
          },
          body: JSON.stringify({ id: msg.id, is_read: true, csrf_token: csrfToken }) // Double-safe body fallback
        });
        const data = await res.json();
        if (data.success) {
          // Update client list state
          setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, is_read: 1 } : m));
        }
      } catch (e) {}
    }
  };

  const handleDeleteMessage = async (id: number) => {
    if (user?.role !== "super_admin") {
      toast.error("Forbidden: Only Super Admins can delete logs.");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Delete Inquiry",
      message: "Delete this inquiry from database records permanently?",
      onConfirm: async () => {
        try {
          const res = await fetch(`/api/contact.php?id=${id}`, {
            method: "DELETE",
            headers: { 
              "Content-Type": "application/json",
              "X-CSRF-Token": csrfToken 
            },
            body: JSON.stringify({ csrf_token: csrfToken }) // Double-safe body fallback
          });
          const data = await res.json();
          if (data.success) {
            toast.success("Inquiry log deleted.");
            setMessageDetailOpen(false);
            setSelectedMessage(null);
            fetchDashboardData();
          }
        } catch (e) {
          toast.error("Network error deleting inquiry log.");
        }
        setConfirmDialog(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyingMessage || !replyText.trim()) return;

    try {
      const res = await fetch("/api/contact.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken,
        },
        body: JSON.stringify({
          action: "reply",
          id: replyingMessage.id,
          reply_message: replyText,
          csrf_token: csrfToken
        }),
      });

      const data = await res.json();
      if (data.success) {
        toast.success(`Reply dispatched to ${replyingMessage.email} successfully`);
        setReplyMessageOpen(false);
        setReplyingMessage(null);
        setReplyText("");
        fetchDashboardData();
      } else {
        toast.error(data.message || "Dispatch failed");
      }
    } catch (e) {
      console.error(e);
      toast.error("Network synchronization failed");
    }
  };

  // Settings Save
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (user?.role !== "super_admin") {
      toast.error("Forbidden: Only Super Admins can modify global settings.");
      return;
    }

    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);
    
    const allKeys = new Set<string>(settings.map(s => s.setting_key));
    // Also include any keys currently present in the DOM form
    for (const [key] of formData.entries()) {
      allKeys.add(key);
    }

    const settingsList = Array.from(allKeys).map(key => {
      const existingSetting = settings.find(s => s.setting_key === key);
      const submittedValue = formData.get(key);
      return {
        key,
        value: submittedValue !== null ? submittedValue : (existingSetting ? existingSetting.setting_value : "")
      };
    });

    try {
      const res = await fetch("/api/settings.php", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken
        },
        body: JSON.stringify({ settings: settingsList, csrf_token: csrfToken }) // Double-safe body fallback
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Global settings saved successfully!");
        fetchDashboardData();
      } else {
        toast.error(data.error);
      }
    } catch (err) {
      toast.error("Network error while saving global settings.");
    }
  };

  // Filter listings based on dynamic query
  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );



  const filteredTech = technology.filter(t => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredMessages = messages.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.message.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (messageFilter === "unread") {
      return matchesSearch && !m.is_read;
    }
    return matchesSearch;
  });

  // If session is checking
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#f4f6f8] flex items-center justify-center font-sans">
        <div className="text-center space-y-4">
          <RefreshCw className="w-8 h-8 text-rose-500 animate-spin mx-auto" />
          <p className="text-slate-400 text-xs font-mono uppercase tracking-widest">Connecting...</p>
        </div>
      </div>
    );
  }

  // REDESIGNED ADVANCED LOGIN SCREEN (SPLIT LAYOUT)
  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-[#0a1118] text-white flex flex-col md:flex-row overflow-hidden font-sans">
        <Toaster theme="dark" position="top-right" richColors />
        
        {/* Left Side: Architectural Image (Hidden on small screens) */}
        <div className="hidden md:flex md:w-1/2 relative bg-[#111b21] items-center justify-center overflow-hidden">
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#135A42]/20 via-[#0a1118]/60 to-[#0a1118] z-10" />
          <img 
            src="/assets/projects_joinery_excellence.png" 
            alt="Architecture" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105" 
          />
          <div className="relative z-20 text-center flex flex-col items-center">
            {/* Logo or Brand mark */}
            <div className="w-24 h-24 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-xl flex items-center justify-center shadow-2xl mb-8">
              <img src={logo} alt="Tex & Turnkey Interiors Logo" className="w-16 h-16 object-contain brightness-0 invert opacity-90" />
            </div>
            <h2 className="font-display font-bold text-4xl text-white tracking-tight drop-shadow-lg mb-4">
              Tex & Turnkey Interiors
            </h2>
            <p className="text-[#C8A97E] text-sm uppercase tracking-[0.3em] font-mono drop-shadow-md">
              Secure Control Layer
            </p>
          </div>
        </div>

        {/* Right Side: Login Panel */}
        <div className="w-full md:w-1/2 flex items-center justify-center px-6 py-24 relative bg-[#0a1118]">
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#135A42]/15 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#C8A97E]/10 rounded-full blur-[150px] pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-sm relative z-10"
          >
            <div className="mb-10">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#135A42]/30 to-transparent border border-[#C8A97E]/20 flex items-center justify-center mb-6 text-[#C8A97E] shadow-[0_0_30px_rgba(200,169,126,0.15)]">
                <Lock className="w-5 h-5" />
              </div>
              <h1 className="font-display font-bold text-3xl text-white mb-2 tracking-tight">Admin Gateway</h1>
              <p className="text-slate-400 text-sm font-sans">
                Enter your credentials to access the telemetry and project console.
              </p>
            </div>

            {forgotPasswordState === "idle" ? (
              <form onSubmit={handleLogin} className="space-y-6">
                <div className="flex flex-col space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#C8A97E] font-bold font-mono">Email Address</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-[#C8A97E] transition-colors" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@texandturnkey.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-sm text-white focus:outline-none focus:border-[#C8A97E]/50 focus:bg-white/10 transition-all font-sans placeholder-slate-600 shadow-inner"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-[#C8A97E] font-bold font-mono">Password</label>
                    <button type="button" onClick={() => setForgotPasswordState("requesting")} className="text-[10px] text-slate-400 hover:text-[#C8A97E] transition-colors">Forgot Password?</button>
                  </div>
                  <div className="relative group">
                    <Shield className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-[#C8A97E] transition-colors" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-12 py-4 text-sm text-white focus:outline-none focus:border-[#C8A97E]/50 focus:bg-white/10 transition-all font-sans placeholder-slate-600 shadow-inner"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#C8A97E] transition-colors focus:outline-none"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoggingIn}
                  className="relative w-full py-4 mt-4 rounded-xl bg-gradient-to-r from-[#135A42] via-[#0b4833] to-[#111b21] border border-[#C8A97E]/30 text-white font-bold text-[11px] uppercase tracking-[0.25em] shadow-[0_8px_30px_rgba(19,90,66,0.5)] hover:shadow-[0_12px_40px_rgba(200,169,126,0.3)] transition-all disabled:opacity-50 overflow-hidden group flex items-center justify-center gap-3"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                  
                  {isLoggingIn ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-[#C8A97E] relative z-10" />
                      <span className="relative z-10 drop-shadow-md">Authenticating</span>
                    </>
                  ) : (
                    <>
                      <span className="relative z-10 drop-shadow-md">Authorize Session</span>
                      <ChevronRight className="w-4 h-4 text-[#C8A97E] group-hover:translate-x-1 transition-transform relative z-10" />
                    </>
                  )}
                </motion.button>
              </form>
            ) : forgotPasswordState === "requesting" ? (
              <form onSubmit={handleForgotPasswordRequest} className="space-y-6">
                <div className="flex flex-col space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#C8A97E] font-bold font-mono">Reset Email</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-[#C8A97E] transition-colors" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@texandturnkey.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-sm text-white focus:outline-none focus:border-[#C8A97E]/50 focus:bg-white/10 transition-all font-sans placeholder-slate-600 shadow-inner"
                    />
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isProcessingReset}
                  className="relative w-full py-4 mt-4 rounded-xl bg-gradient-to-r from-[#135A42] via-[#0b4833] to-[#111b21] border border-[#C8A97E]/30 text-white font-bold text-[11px] uppercase tracking-[0.25em] shadow-[0_8px_30px_rgba(19,90,66,0.5)] hover:shadow-[0_12px_40px_rgba(200,169,126,0.3)] transition-all disabled:opacity-50 overflow-hidden group flex items-center justify-center gap-3"
                >
                  {isProcessingReset ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-[#C8A97E] relative z-10" />
                      <span className="relative z-10 drop-shadow-md">Processing</span>
                    </>
                  ) : (
                    <>
                      <span className="relative z-10 drop-shadow-md">Send Reset Link</span>
                      <ChevronRight className="w-4 h-4 text-[#C8A97E] group-hover:translate-x-1 transition-transform relative z-10" />
                    </>
                  )}
                </motion.button>
                <div className="text-center mt-4">
                  <button type="button" onClick={() => setForgotPasswordState("idle")} className="text-[10px] text-slate-400 hover:text-white transition-colors">Back to Login</button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleForgotPasswordReset} className="space-y-6">
                <div className="flex flex-col space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#C8A97E] font-bold font-mono">Reset Token</label>
                  <div className="relative group">
                    <Shield className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-[#C8A97E] transition-colors" />
                    <input
                      type="text"
                      required
                      value={resetToken}
                      onChange={(e) => setResetToken(e.target.value)}
                      placeholder="Paste your reset token"
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-sm text-white focus:outline-none focus:border-[#C8A97E]/50 focus:bg-white/10 transition-all font-sans placeholder-slate-600 shadow-inner"
                    />
                  </div>
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#C8A97E] font-bold font-mono">New Password</label>
                  <div className="relative group">
                    <Shield className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-[#C8A97E] transition-colors" />
                    <input
                      type="password"
                      required
                      value={newResetPassword}
                      onChange={(e) => setNewResetPassword(e.target.value)}
                      placeholder="New password"
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-sm text-white focus:outline-none focus:border-[#C8A97E]/50 focus:bg-white/10 transition-all font-sans placeholder-slate-600 shadow-inner"
                    />
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isProcessingReset}
                  className="relative w-full py-4 mt-4 rounded-xl bg-gradient-to-r from-[#135A42] via-[#0b4833] to-[#111b21] border border-[#C8A97E]/30 text-white font-bold text-[11px] uppercase tracking-[0.25em] shadow-[0_8px_30px_rgba(19,90,66,0.5)] hover:shadow-[0_12px_40px_rgba(200,169,126,0.3)] transition-all disabled:opacity-50 overflow-hidden group flex items-center justify-center gap-3"
                >
                  {isProcessingReset ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-[#C8A97E] relative z-10" />
                      <span className="relative z-10 drop-shadow-md">Processing</span>
                    </>
                  ) : (
                    <>
                      <span className="relative z-10 drop-shadow-md">Reset Password</span>
                      <ChevronRight className="w-4 h-4 text-[#C8A97E] group-hover:translate-x-1 transition-transform relative z-10" />
                    </>
                  )}
                </motion.button>
                <div className="text-center mt-4">
                  <button type="button" onClick={() => setForgotPasswordState("idle")} className="text-[10px] text-slate-400 hover:text-white transition-colors">Cancel</button>
                </div>
              </form>
            )}

            <div className="mt-12 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5">
                <div className="w-2 h-2 rounded-full bg-[#135A42] animate-pulse" />
                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                  End-to-End Encrypted Node
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    );
  }

  // REDESIGNED FIRST-TIME PASSWORD RESET CARD (OFF-WHITE VERVE THEME)
  if (user?.force_change) {
    return (
      <main className="min-h-screen bg-[#f4f6f8] text-slate-800 pt-0 relative flex flex-col justify-between overflow-hidden font-sans">
        <Toaster theme="light" position="top-right" richColors />
        
        <div className="flex-grow flex items-center justify-center px-6 py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-white border border-slate-100 p-8 rounded-[28px] shadow-[0_20px_50px_rgba(0,0,0,0.03)] relative"
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-rose-500 to-amber-500" />
            
            <div className="text-center space-y-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-100 text-amber-500 flex items-center justify-center mx-auto shadow-sm">
                <AlertTriangle className="w-5 h-5 animate-pulse" />
              </div>
              <h2 className="font-display font-bold text-xl text-slate-800">Set Your Password</h2>
              <p className="text-slate-400 text-xs leading-relaxed max-w-sm mx-auto font-sans">
                You are currently using a temporary password. For security reasons, please set a new password.
              </p>
            </div>

            <form onSubmit={handleForcePasswordChange} className="space-y-4 font-sans text-xs">
              <div className="flex flex-col space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest text-rose-600 font-bold font-mono">Temporary Password</label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="ChangeMe123!"
                  className="w-full bg-slate-50 border border-slate-200/60 rounded-xl px-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-200 transition-all placeholder-slate-400"
                />
              </div>

              <div className="flex flex-col space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest text-rose-600 font-bold font-mono">New Password</label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min 12 chars, upper, lower, number, symbol"
                  className="w-full bg-slate-50 border border-slate-200/60 rounded-xl px-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-200 transition-all placeholder-slate-400"
                />
              </div>

              {/* Strength matrix checklist */}
              <div className="p-4 bg-slate-50 rounded-xl space-y-2 text-[10px] font-mono text-slate-500 border border-slate-100">
                <div className="font-bold text-slate-700">PASSPHRASE MATRIX REQUIREMENT:</div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${newPassword.length >= 12 ? 'bg-emerald-500' : 'bg-red-500'}`} />
                  <span>At least 12 Characters (Current: {newPassword.length})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${/[A-Z]/.test(newPassword) && /[a-z]/.test(newPassword) ? 'bg-emerald-500' : 'bg-red-500'}`} />
                  <span>Mixed Case (Upper & Lower)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${/[0-9]/.test(newPassword) && /[^A-Za-z0-9]/.test(newPassword) ? 'bg-emerald-500' : 'bg-red-500'}`} />
                  <span>Contains Numeric & Special Symbol</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isChangingPass || newPassword.length < 12}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 text-white font-semibold text-xs uppercase tracking-widest hover:shadow-[0_4px_20px_rgba(244,63,94,0.2)] transition-all disabled:opacity-40"
              >
                {isChangingPass ? "Hashing Credentials..." : "Launch Custom Passphrase"}
              </button>
            </form>
          </motion.div>
        </div>
      </main>
    );
  }

  // MAIN VERVE PREMIUM DASHBOARD RENDER LAYOUT
  // MAIN VERVE PREMIUM DASHBOARD RENDER LAYOUT
  return (
    <main className="min-h-screen bg-[#f8f9fb] text-slate-800 relative flex flex-col font-sans overflow-x-hidden pb-28 md:pb-0">
      <Toaster theme="light" position="top-right" richColors />
      
      {/* VERVE PREMIUM HEADER */}
      <header className="w-full bg-[#f8f9fb] py-4 px-8 sticky top-0 z-40 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab("dashboard")}>
          <img
            src={logo}
            alt="Tex & Turnkey Interiors"
            className="h-7 w-auto object-contain"
            draggable={false}
          />
          <span className="font-display font-bold text-xl tracking-tight text-slate-900">
            Tex<span className="text-gold">&</span>Turnkey
          </span>
        </div>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`px-5 py-2 rounded-full flex items-center gap-2 transition-all group ${activeTab === "dashboard" ? "bg-gradient-to-r from-[#135A42] to-[#0b4833] text-white shadow-md shadow-[#135A42]/20" : "hover:bg-[#135A42]/5"}`}
          >
            <Home className={`w-4 h-4 ${activeTab === "dashboard" ? "text-white" : "text-[#135A42]"}`} />
            <span className={`text-sm font-bold ${activeTab === "dashboard" ? "text-white" : "text-transparent bg-clip-text bg-gradient-to-r from-[#135A42] via-[#0b4833] to-[#111b21]"}`}>Dashboard</span>
          </button>
          
          <button
            onClick={() => setActiveTab("projects")}
            className={`px-5 py-2 rounded-full flex items-center gap-2 transition-all group ${activeTab === "projects" ? "bg-gradient-to-r from-[#135A42] to-[#0b4833] text-white shadow-md shadow-[#135A42]/20" : "hover:bg-[#135A42]/5"}`}
          >
            <Building2 className={`w-4 h-4 ${activeTab === "projects" ? "text-white" : "text-[#135A42]"}`} />
            <span className={`text-sm font-bold ${activeTab === "projects" ? "text-white" : "text-transparent bg-clip-text bg-gradient-to-r from-[#135A42] via-[#0b4833] to-[#111b21]"}`}>Projects</span>
          </button>
          
          <button
            onClick={() => setActiveTab("messages")}
            className={`px-5 py-2 rounded-full flex items-center gap-2 transition-all group ${activeTab === "messages" ? "bg-gradient-to-r from-[#135A42] to-[#0b4833] text-white shadow-md shadow-[#135A42]/20" : "hover:bg-[#135A42]/5"}`}
          >
            <MessageSquare className={`w-4 h-4 ${activeTab === "messages" ? "text-white" : "text-[#135A42]"}`} />
            <span className={`text-sm font-bold ${activeTab === "messages" ? "text-white" : "text-transparent bg-clip-text bg-gradient-to-r from-[#135A42] via-[#0b4833] to-[#111b21]"}`}>Messages</span>
          </button>

          <button
            onClick={() => setActiveTab("careers")}
            className={`px-5 py-2 rounded-full flex items-center gap-2 transition-all group ${activeTab === "careers" ? "bg-gradient-to-r from-[#135A42] to-[#0b4833] text-white shadow-md shadow-[#135A42]/20" : "hover:bg-[#135A42]/5"}`}
          >
            <Briefcase className={`w-4 h-4 ${activeTab === "careers" ? "text-white" : "text-[#135A42]"}`} />
            <span className={`text-sm font-bold ${activeTab === "careers" ? "text-white" : "text-transparent bg-clip-text bg-gradient-to-r from-[#135A42] via-[#0b4833] to-[#111b21]"}`}>Careers</span>
          </button>

          {user?.role === "super_admin" && (
            <button
              onClick={() => setActiveTab("settings")}
              className={`px-5 py-2 rounded-full flex items-center gap-2 transition-all group ${activeTab === "settings" ? "bg-gradient-to-r from-[#135A42] to-[#0b4833] text-white shadow-md shadow-[#135A42]/20" : "hover:bg-[#135A42]/5"}`}
            >
              <SettingsIcon className={`w-4 h-4 ${activeTab === "settings" ? "text-white" : "text-[#135A42]"}`} />
              <span className={`text-sm font-bold ${activeTab === "settings" ? "text-white" : "text-transparent bg-clip-text bg-gradient-to-r from-[#135A42] via-[#0b4833] to-[#111b21]"}`}>Settings</span>
            </button>
          )}
        </div>

        {/* Right Header: Profile & Actions */}
        <div className="flex items-center gap-5">
          <div className="relative">
            <button 
              onClick={() => setIsMessageDropdownOpen(!isMessageDropdownOpen)}
              onBlur={() => setTimeout(() => setIsMessageDropdownOpen(false), 200)}
              className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-all relative"
            >
              <MessageSquare className="w-4 h-4" />
              {stats.unreadMessages > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500" />
              )}
            </button>
            <AnimatePresence>
              {isMessageDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-80 bg-white border border-[#135A42]/10 rounded-2xl shadow-xl shadow-[#135A42]/10 z-50 overflow-hidden"
                >
                  <div className="p-4 flex justify-between items-center bg-gradient-to-r from-[#135A42] to-[#0b4833]">
                    <h4 className="font-bold text-white">Notifications</h4>
                    {stats.unreadMessages > 0 && (
                      <span className="text-[10px] font-bold bg-[#C8A97E] text-white px-2 py-0.5 rounded-full shadow-sm">{stats.unreadMessages} New</span>
                    )}
                  </div>
                  <div className="max-h-[300px] overflow-y-auto">
                    {messages.length === 0 ? (
                      <div className="p-6 text-center text-sm text-slate-500">No new messages</div>
                    ) : (
                      messages.slice(0, 4).map((msg, idx) => (
                        <div 
                          key={msg.id || idx} 
                          className={`p-4 border-b border-slate-100 hover:bg-[#135A42]/5 cursor-pointer transition-all ${!msg.is_read ? 'bg-gradient-to-r from-[#135A42]/5 to-[#C8A97E]/5 border-l-4 border-l-[#C8A97E]' : 'border-l-4 border-l-transparent'}`}
                          onMouseDown={() => {
                            setActiveTab("messages");
                            handleOpenMessage(msg);
                            setIsMessageDropdownOpen(false);
                          }}
                        >
                          <div className="flex justify-between items-start mb-1">
                            <span className={`text-[13px] font-bold truncate pr-2 ${!msg.is_read ? 'text-[#135A42]' : 'text-slate-800'}`}>{msg.name}</span>
                            <span className="text-[10px] font-medium text-slate-400 whitespace-nowrap mt-0.5">{new Date(msg.created_at).toLocaleDateString()}</span>
                          </div>
                          <p className="text-xs font-semibold text-slate-700 truncate">{msg.service_interest || 'General Inquiry'}</p>
                          <p className="text-[11px] text-slate-500 truncate mt-0.5">{msg.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                  <div 
                    className="p-3 text-center text-xs font-bold text-[#135A42] hover:text-[#0b4833] bg-slate-50 hover:bg-slate-100 cursor-pointer transition-all border-t border-[#135A42]/10"
                    onMouseDown={() => {
                      setActiveTab("messages");
                      setIsMessageDropdownOpen(false);
                    }}
                  >
                    View All Messages
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="relative z-50">
            <button 
              onClick={() => setIsAdminDropdownOpen(!isAdminDropdownOpen)}
              onBlur={() => setTimeout(() => setIsAdminDropdownOpen(false), 200)}
              className="flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-[1.25rem] transition-all bg-gradient-to-br from-[#135A42] via-[#0b4833] to-[#111b21] shadow-md border border-gold/20 hover:shadow-gold/10 hover:border-gold/40 group overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-gold/10 rounded-full blur-xl -mr-5 -mt-5 pointer-events-none" />
              <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-200 shadow-sm border border-white/10 flex items-center justify-center relative z-10">
                 <img src={`https://ui-avatars.com/api/?name=${user?.full_name || 'Admin'}&background=c8a97e&color=fff`} alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <div className="hidden lg:flex flex-col text-left mr-2 relative z-10">
                <span className="text-sm font-bold text-white leading-none">{user?.full_name || 'System Admin'}</span>
                <span className="text-[10px] text-white/60 mt-1 leading-none">{user?.email || 'admin@texandturnkey.com'}</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-white/50 group-hover:text-gold transition-transform relative z-10 ${isAdminDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {isAdminDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-3 w-64 bg-gradient-to-br from-[#135A42] via-[#0b4833] to-[#111b21] rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.4)] border border-gold/20 overflow-hidden z-50 origin-top-right"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
                  <div className="p-4 border-b border-white/10 bg-white/5 relative z-10">
                    <p className="text-sm font-bold text-white truncate">{user?.full_name}</p>
                    <p className="text-xs text-white/60 truncate mt-0.5">{user?.email}</p>
                  </div>
                  <div className="p-2 relative z-10">
                    <button 
                      onMouseDown={(e) => { e.preventDefault(); setIsAdminDropdownOpen(false); setProfileTab("info"); setIsProfileModalOpen(true); }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-white/80 hover:text-gold hover:bg-gold/10 rounded-xl transition-all"
                    >
                      <User className="w-4 h-4" />
                      Edit Profile
                    </button>
                    <button 
                      onMouseDown={(e) => { e.preventDefault(); setIsAdminDropdownOpen(false); setProfileTab("security"); setIsProfileModalOpen(true); }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-white/80 hover:text-gold hover:bg-gold/10 rounded-xl transition-all"
                    >
                      <Shield className="w-4 h-4" />
                      Security & Password
                    </button>
                  </div>
                  <div className="p-2 border-t border-white/10 relative z-10">
                    <button 
                      onMouseDown={(e) => { e.preventDefault(); handleLogout(); }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-400/10 rounded-xl transition-all"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* DASHBOARD CONTENT */}
      <div className="max-w-[1500px] mx-auto w-full px-8 pb-10 flex-grow">
        
        {activeTab === "dashboard" ? (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            
            {/* LEFT COLUMN (Top Bar + Main Visuals + Bottom Cards) */}
            <div className="xl:col-span-8 flex flex-col gap-6">
              
              {/* Top Bar inside left column */}
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <span className="text-sm font-medium text-slate-500 whitespace-nowrap">
                    {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                  <div className="h-4 w-px bg-slate-300 hidden md:block" />
                  
                  {/* Search Input matching reference */}
                  <div className="relative w-full md:w-64 flex items-center bg-white rounded-full shadow-sm border border-slate-100 px-1 py-1">
                    <button className="p-2 text-slate-400 hover:text-slate-600">
                      <Filter className="w-4 h-4" />
                    </button>
                    <div className="h-4 w-px bg-slate-200 mx-1" />
                    <Search className="w-4 h-4 text-slate-400 ml-2" />
                    <input
                      type="text"
                      placeholder="New York, NY"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-transparent border-none text-sm text-slate-900 focus:outline-none focus:ring-0 px-2 placeholder-slate-400"
                    />
                  </div>
                </div>

                {/* Buy / Sell buttons mapping to Add actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full md:w-auto mt-2 md:mt-0">
                  <button
                    onClick={() => { setEditingProject(null); setFeaturedImage(""); setGalleryImages([]); setProjectModalOpen(true); }}
                    className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-br from-[#135A42] via-[#0b4833] to-[#111b21] text-white font-semibold text-sm transition-all shadow-lg border border-gold/30 hover:shadow-gold/20 hover:border-gold/50 group relative overflow-hidden w-full sm:w-auto"
                  >
                    <div className="absolute top-0 right-0 w-12 h-12 bg-gold/20 rounded-full blur-xl -mr-4 -mt-4 pointer-events-none" />
                    <ShoppingBag className="w-4 h-4 relative z-10 group-hover:text-gold transition-colors" />
                    <span className="relative z-10">Add Project</span>
                  </button>
                  
                </div>
              </div>

              {/* Middle Row: Stats + Image */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 h-auto xl:h-[340px]">
                
                {/* Stats Left Side */}
                <div className="flex flex-col justify-between h-full space-y-4">
                  {/* Top Stats */}
                  <div className="flex justify-between items-start pt-2">
                    <div>
                      <p className="text-sm font-medium text-slate-500 mb-1">Total Projects</p>
                      <h2 className="text-4xl font-display font-semibold text-slate-900">{stats.totalProjects}</h2>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-500 mb-1">Messages</p>
                      <h2 className="text-4xl font-display font-semibold text-slate-900">{stats.totalMessages}</h2>
                    </div>
                  </div>

                  {/* Colored Cards */}
                  <div className="grid grid-cols-2 gap-4 flex-grow items-end pb-0 xl:pb-32 mt-6 xl:mt-0">
                    {/* Green Card */}
                    <div className="bg-gradient-to-br from-[var(--electric)]/20 to-[var(--electric)]/5 border border-[var(--electric)]/50 rounded-3xl p-5 flex flex-col justify-between h-36">
                      <div className="flex items-center gap-2 text-[var(--electric)] font-semibold text-sm">
                        <Layers className="w-4 h-4" />
                        <span>Active Technologies</span>
                      </div>
                      <div>
                        <div className="flex justify-between items-end mb-2">
                          <span className="text-2xl font-semibold text-slate-900">{stats.totalTech}</span>
                          <span className="text-xs font-semibold text-[var(--electric)]">78%</span>
                        </div>
                        <div className="w-full bg-[var(--electric)]/20 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-[var(--electric)] h-full w-[78%] rounded-full" />
                        </div>
                      </div>
                    </div>

                    {/* Gold Card */}
                    <div className="bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/50 rounded-3xl p-5 flex flex-col justify-between h-36">
                      <div className="flex items-center gap-2 text-[#8c7048] font-semibold text-sm">
                        <MessageSquare className="w-4 h-4" />
                        <span>Inquiries</span>
                      </div>
                      <div>
                        <div className="flex justify-between items-end mb-2">
                          <span className="text-2xl font-semibold text-slate-900">{messages.length}</span>
                          <span className="text-xs font-semibold text-[#8c7048]">34%</span>
                        </div>
                        <div className="w-full bg-gold/20 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-[#8c7048] h-full w-[34%] rounded-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Big Image Right Side (Blended) */}
                <div className="h-full relative hidden xl:flex items-center justify-center -mr-8">
                  <img src={transparentVilla} alt="Featured Architecture" className="w-[150%] h-auto max-h-[150%] object-contain drop-shadow-2xl opacity-90 mix-blend-multiply -mt-20" />
                </div>
              </div>

              {/* Bottom Row: 3 Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto xl:h-[260px] xl:-mt-12 relative z-10">
                
                {/* Card 1: Inquiries Bar Chart */}
                <div className="bg-gradient-to-br from-white via-gold/5 to-electric/5 rounded-[2rem] p-6 shadow-xl border border-slate-200 border-b-[6px] border-b-[var(--electric)] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-6">
                      <div className="flex flex-col -space-y-0.5 text-[#135A42]">
                        <MessageSquare className="w-4 h-4" />
                      </div>
                      <span className="font-display font-bold text-sm tracking-tight text-slate-900">Inquiries System Statics</span>
                    </div>
                    {/* Simulated Bar Chart */}
                    <div className="flex items-end justify-between h-24 mb-6 relative">
                      <div className="absolute right-[20%] -top-4 bg-white shadow-md border border-slate-200 text-slate-900 text-xs font-bold px-2 py-1 rounded-md z-10">{messages.length} Total</div>
                      <div className="w-8 bg-slate-200 rounded-sm h-[30%]" />
                      <div className="w-8 bg-slate-200 rounded-sm h-[40%]" />
                      <div className="w-8 bg-slate-200 rounded-sm h-[50%]" />
                      <div className="w-8 bg-slate-200 rounded-sm h-[60%]" />
                      <div className="w-8 bg-[#135A42] opacity-80 rounded-sm h-[90%]" />
                      <div className="w-8 bg-slate-200 rounded-sm h-[70%]" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 leading-tight mb-1">{messages.filter(m => !m.is_read).length} Unread Messages</h3>
                    <p className="text-[10px] text-slate-500 leading-tight">Overview of recent customer inquiries and system communications.</p>
                  </div>
                </div>

                {/* Card 2: Line Chart */}
                <div className="bg-gradient-to-br from-white via-gold/5 to-electric/5 rounded-[2rem] p-6 shadow-xl border border-slate-200 border-b-[6px] border-b-[var(--electric)] flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold text-slate-900">Total Activities Status</h3>
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center"><Activity className="w-4 h-4 text-[#ea580c]" /></div>
                  </div>
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <p className="text-[10px] text-slate-500 font-medium">Platform Entries</p>
                      <h4 className="text-xl font-bold text-slate-900">{projects.length + technology.length + messages.length}</h4>
                    </div>
                    <div className="bg-[var(--electric)]/20 border border-[var(--electric)]/30 px-3 py-1.5 rounded-xl flex items-center gap-2">
                      <span className="text-[10px] font-semibold text-slate-600">Active</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-[10px] text-slate-500 font-medium mb-2">Activity Overview</p>
                    <div className="h-16 w-full relative">
                      <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
                        <polyline fill="none" stroke="#ea580c" strokeWidth="1.5" points="0,30 20,25 40,35 60,15 80,5 100,20" />
                        <circle cx="60" cy="15" r="2" fill="#ea580c" />
                        <circle cx="80" cy="5" r="2" fill="#ea580c" />
                      </svg>
                      <div className="flex justify-between text-[8px] text-slate-500 mt-1">
                        <span>Projects</span><span>Inquiries</span><span>Technology</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 3: Messages */}
                <div className="bg-gradient-to-br from-white via-gold/5 to-electric/5 rounded-[2rem] p-6 shadow-xl border border-slate-200 border-b-[6px] border-b-[var(--electric)] flex flex-col relative">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-semibold text-slate-900">Messages</h3>
                    <button onClick={() => setActiveTab("messages")} className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200">
                      <MoreVertical className="w-4 h-4 text-slate-500" />
                    </button>
                  </div>
                  
                  <div className="flex flex-col gap-4 overflow-y-auto">
                    {messages.length === 0 ? (
                      <div className="text-center py-8 text-slate-500 text-sm">No new messages</div>
                    ) : (
                      messages.slice(0, 3).map((m: any, i: number) => (
                        <div key={m.id} className="flex items-center justify-between cursor-pointer group" onClick={() => handleOpenMessage(m)}>
                          <div className="flex items-center gap-3">
                            <img src={`https://ui-avatars.com/api/?name=${m.name}&background=random`} alt={m.name} className="w-10 h-10 rounded-full" />
                            <div className="text-left">
                              <h4 className="text-sm font-semibold text-slate-900 group-hover:text-rose-500 transition-colors">{m.name}</h4>
                              <p className="text-[11px] text-slate-500 line-clamp-1 max-w-[140px]">{m.message}</p>
                            </div>
                          </div>
                          {!m.is_read && (
                            <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-[10px] font-bold border border-emerald-100">
                              {i + 1}
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT COLUMN (Listing Board) */}
            <div className="xl:col-span-4 bg-gradient-to-br from-white via-gold/5 to-electric/5 rounded-[2rem] pt-6 px-6 pb-1.5 shadow-xl border border-slate-200 border-b-[6px] border-b-[var(--electric)] xl:h-full xl:min-h-0 min-h-[500px] flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-semibold text-lg text-slate-900">Recent Projects</h3>
                <div className="relative flex items-center">
                  <select className="appearance-none bg-slate-100 border border-slate-200 rounded-full pl-3 pr-8 py-1.5 text-xs text-slate-500 font-medium cursor-pointer outline-none focus:ring-2 focus:ring-teal-500/20">
                    <option value="">Categories</option>
                    {Array.from(new Set(projects.map((p: any) => p.category))).filter(Boolean).map(cat => (
                      <option key={cat as string} value={cat as string}>{cat as string}</option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-3 pointer-events-none" />
                </div>
              </div>

              <div className="flex flex-col gap-6 overflow-y-auto pr-2">
                {projects.length === 0 ? (
                  <div className="text-center py-12 text-slate-500">No projects listed.</div>
                ) : (
                  projects.slice(0, 2).map((p: any) => (
                    <div key={p.id} className="group cursor-pointer">
                      <div className="w-full h-48 rounded-[1.5rem] overflow-hidden mb-4 border border-slate-200">
                        <img src={p.featured_image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-baseline gap-1">
                          <span className="text-teal-600 font-bold text-lg">#{p.display_order}</span>
                          <span className="text-slate-500 text-xs">/ {p.category}</span>
                        </div>
                        <button onClick={() => { setEditingProject(p); setProjectModalOpen(true); }} className="text-slate-500 hover:text-slate-900 transition-colors">
                          <MoreVertical className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="mb-4">
                        <h4 className="font-bold text-slate-900 text-[15px]">{p.title}</h4>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        ) : (
          /* DETAILED TABS CONTENT VIEWS (PROJECTS, SERVICES, TECH, INBOX, SETTINGS, AUDITS) */
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 text-left"
          >
            
            {/* CAREERS TAB VIEW */}
            {activeTab === "careers" && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#135A42] via-[#0b4833] to-[#111b21] p-5 rounded-3xl border border-[#135A42]/30 shadow-lg shadow-[#135A42]/10">
                  <div className="flex gap-2 p-1 bg-black/20 rounded-2xl overflow-x-auto w-full sm:w-auto">
                    <button
                      onClick={() => setCareersTab("positions")}
                      className={`px-6 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${careersTab === "positions" ? "bg-white text-[#135A42] shadow-sm" : "text-white/60 hover:text-white"}`}
                    >
                      Open Positions
                    </button>
                    <button
                      onClick={() => setCareersTab("applications")}
                      className={`px-6 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-all flex items-center gap-2 ${careersTab === "applications" ? "bg-white text-[#135A42] shadow-sm" : "text-white/60 hover:text-white"}`}
                    >
                      Applications
                      {applications.filter(a => a.status === 'pending').length > 0 && (
                        <span className="bg-rose-500 text-white text-[10px] px-1.5 py-0.5 rounded-md font-bold">
                          {applications.filter(a => a.status === 'pending').length}
                        </span>
                      )}
                    </button>
                  </div>
                  
                  {careersTab === "positions" && (
                    <button
                      onClick={() => {
                        setEditingCareer({
                          title: "", department: "", location: "", type: "Full-Time",
                          description: "", requirements: [], image_url: "", is_active: true, display_order: 0
                        });
                        setCareerImageFile(null);
                        setCareerModalOpen(true);
                      }}
                      className="px-5 py-2.5 bg-white text-[#135A42] rounded-xl text-sm font-bold shadow-md hover:bg-slate-50 hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
                    >
                      <Plus className="w-4 h-4" />
                      Create Position
                    </button>
                  )}
                </div>

                {careersTab === "positions" && (
                  <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                    {careers.length === 0 ? (
                      <div className="text-center py-12 text-slate-400">No careers positions found.</div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {careers.map((career) => (
                          <div key={career.id} className="group bg-slate-50 border border-slate-100 rounded-2xl p-5 hover:border-[#135A42]/30 hover:shadow-xl hover:shadow-[#135A42]/5 transition-all relative">
                            <div className="absolute top-4 right-4 flex items-center gap-2">
                              <div className={`px-2 py-1 rounded-md text-[10px] font-bold ${career.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>
                                {career.is_active ? 'Active' : 'Hidden'}
                              </div>
                            </div>
                            <div className="w-12 h-12 rounded-xl overflow-hidden mb-4 bg-slate-200">
                              {career.image_url ? (
                                <img src={career.image_url} alt="" className="w-full h-full object-cover" />
                              ) : (
                                <Briefcase className="w-6 h-6 m-3 text-slate-400" />
                              )}
                            </div>
                            <h4 className="font-bold text-slate-800 text-lg mb-1">{career.title}</h4>
                            <div className="flex flex-wrap gap-2 mb-4">
                              <span className="text-xs text-slate-500 bg-white px-2 py-1 rounded-md border border-slate-200">{career.department}</span>
                              <span className="text-xs text-slate-500 bg-white px-2 py-1 rounded-md border border-slate-200">{career.location}</span>
                            </div>
                            <div className="flex gap-2 pt-4 border-t border-slate-200">
                              <button
                                onClick={() => { setEditingCareer(career); setCareerImageFile(null); setCareerModalOpen(true); }}
                                className="flex-1 bg-white border border-slate-200 text-slate-700 py-2 rounded-xl text-xs font-bold hover:bg-[#135A42] hover:text-white hover:border-[#135A42] transition-colors"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteCareer(career.id)}
                                className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 text-rose-500 rounded-xl hover:bg-rose-50 hover:border-rose-200 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {careersTab === "applications" && (
                  <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 overflow-x-auto">
                    {applications.length === 0 ? (
                      <div className="text-center py-12 text-slate-400">No applications received yet.</div>
                    ) : (
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 text-xs text-slate-400 font-bold uppercase tracking-wider">
                            <th className="p-4 pl-0">Applicant</th>
                            <th className="p-4">Position</th>
                            <th className="p-4">Date</th>
                            <th className="p-4">Status</th>
                            <th className="p-4 pr-0 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {applications.map((app) => (
                            <tr key={app.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                              <td className="p-4 pl-0">
                                <div className="font-bold text-slate-800 text-sm">{app.full_name}</div>
                                <div className="text-xs text-slate-500">{app.email}</div>
                              </td>
                              <td className="p-4 text-sm font-medium text-slate-700">{app.role_title || `Role #${app.career_id}`}</td>
                              <td className="p-4 text-sm text-slate-500">{new Date(app.created_at).toLocaleDateString()}</td>
                              <td className="p-4">
                                <span className={`inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                                  app.status === 'reviewed' ? 'bg-blue-100 text-blue-700' :
                                  app.status === 'shortlisted' ? 'bg-purple-100 text-purple-700' :
                                  app.status === 'rejected' ? 'bg-rose-100 text-rose-700' :
                                  app.status === 'hired' ? 'bg-emerald-100 text-emerald-700' :
                                  'bg-amber-100 text-amber-700'
                                }`}>
                                  {app.status}
                                </span>
                              </td>
                              <td className="p-4 pr-0 text-right">
                                <button
                                  onClick={() => { setSelectedApplication(app); setTempApplicationStatus(app.status || 'pending'); setApplicationDetailOpen(true); }}
                                  className="p-2 text-[#135A42] bg-[#135A42]/5 rounded-lg hover:bg-[#135A42]/10 transition-colors inline-flex"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                )}
              </div>
            )}
            
            {/* 1. PORTFOLIO PROJECTS TAB VIEW */}
            {activeTab === "projects" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center bg-gradient-to-br from-[#135A42] via-[#0b4833] to-[#111b21] border border-white/10 shadow-lg p-5 rounded-3xl relative overflow-hidden">
                  {/* Optional glass/glow effect for deep gradient */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
                  
                  <div className="text-left space-y-0.5 relative z-10">
                    <h3 className="font-display font-extrabold text-lg text-white drop-shadow-sm">Dynamic Portfolio Rows</h3>
                    {selectedProjects.length > 0 ? (
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-rose-400">{selectedProjects.length} selected</span>
                        <button onClick={handleBulkDeleteProjects} className="text-xs text-red-400 hover:text-red-300 underline font-bold transition-colors">Delete Selected</button>
                        <button onClick={() => setSelectedProjects([])} className="text-xs text-white/60 hover:text-white underline transition-colors">Clear</button>
                      </div>
                    ) : (
                      <p className="text-xs text-white/60">{filteredProjects.length} projects catalogued in database records.</p>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3 relative z-10">
                    <label className="hidden sm:flex items-center gap-2 text-xs font-bold text-white/70 cursor-pointer hover:text-white transition-colors">
                      <input 
                        type="checkbox" 
                        checked={filteredProjects.length > 0 && selectedProjects.length === filteredProjects.length}
                        onChange={(e) => {
                          if (e.target.checked) setSelectedProjects(filteredProjects.map((p: any) => p.id));
                          else setSelectedProjects([]);
                        }}
                        className="rounded border-white/20 bg-white/10 text-rose-500 focus:ring-rose-500 cursor-pointer" 
                      />
                      Select All
                    </label>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => { setEditingProject(null); setFeaturedImage(""); setGalleryImages([]); setProjectModalOpen(true); }}
                      className="relative px-6 py-3 rounded-full bg-gradient-to-r from-[#135A42] via-[#0b4833] to-[#111b21] border border-[#C8A97E]/30 text-white text-xs font-bold uppercase tracking-[0.2em] shadow-[0_8px_25px_rgba(19,90,66,0.5)] hover:shadow-[0_12px_35px_rgba(200,169,126,0.4)] transition-shadow flex items-center gap-2 overflow-hidden group"
                    >
                      {/* Premium Shimmer effect on hover */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                      
                      <Plus className="w-4 h-4 text-[#C8A97E] group-hover:rotate-90 transition-transform duration-300 relative z-10" />
                      <span className="relative z-10 text-white drop-shadow-md">Upload Project</span>
                    </motion.button>
                  </div>
                </div>

                {/* GRID CARD LAYOUT */}
                {filteredProjects.length === 0 ? (
                  <div className="bg-gradient-to-br from-white via-[#C8A97E]/[0.03] to-[#135A42]/[0.03] border border-slate-200 rounded-3xl p-8 text-center text-slate-500 text-xs shadow-sm">
                    No project entries found.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProjects.map((p) => (
                      <div key={p.id} className="bg-gradient-to-br from-white via-[#C8A97E]/[0.03] to-[#135A42]/[0.03] border border-slate-200 rounded-[18px] overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:border-slate-200 transition-all relative">
                        
                        {/* Top Image Section */}
                        <div className="relative h-[180px] bg-white/10/5">
                          <img 
                            src={p.featured_image} 
                            alt={p.title} 
                            className="w-full h-full object-cover" 
                          />
                          
                          {/* Top-Left Checkbox */}
                          <div className="absolute top-3 left-3 z-10">
                            <input 
                              type="checkbox" 
                              checked={selectedProjects.includes(p.id)}
                              onChange={(e) => {
                                if (e.target.checked) setSelectedProjects(prev => [...prev, p.id]);
                                else setSelectedProjects(prev => prev.filter(id => id !== p.id));
                              }}
                              className="w-4 h-4 rounded border-slate-300 text-rose-500 focus:ring-rose-500 bg-white/10/90 backdrop-blur-sm cursor-pointer shadow-sm"
                            />
                          </div>

                          {/* Top-Right Badge */}
                          <div className="absolute top-3 right-3">
                            <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-slate-900 shadow-sm capitalize">
                              {p.category}
                            </span>
                          </div>
                        </div>

                        {/* Bottom Content Section */}
                        <div className="p-5 flex flex-col h-[150px] justify-between">
                          <div>
                            <div className="flex justify-between items-start mb-1">
                              <h4 className="font-bold text-slate-900 text-[15px] leading-tight line-clamp-1">{p.title}</h4>
                              <span className="text-orange-500 font-extrabold text-[13px] shrink-0 ml-2 uppercase tracking-wide">
                                {p.status === 'published' ? 'Active' : 'Draft'}
                              </span>
                            </div>
                            <p className="text-slate-900/60 text-[13px] line-clamp-2 leading-relaxed mt-1.5">
                              {p.location || 'Location not specified'}
                            </p>
                          </div>

                          {/* Footer Area */}
                          <div className="flex justify-between items-end mt-4 pt-4 border-t border-slate-200">
                            <div className="text-slate-900/40 text-xs font-medium">
                              ID: {p.id}
                            </div>
                            
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => { setEditingProject(p); setProjectModalOpen(true); }}
                                className="p-1 text-slate-900/50 hover:text-slate-700 transition-colors"
                                title="Edit Project"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteProject(p.id)}
                                className="p-1 text-slate-900/50 hover:text-red-500 transition-colors ml-1"
                                title="Delete Project"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 3. TECHNOLOGY FEATURES TAB VIEW */}
            {activeTab === "technology" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center bg-white/10 border border-slate-100 p-5 rounded-3xl shadow-[0_10px_35px_rgba(0,0,0,0.01)]">
                  <div className="text-left space-y-0.5">
                    <h3 className="font-display font-extrabold text-lg text-white">Dynamic Technology Modules</h3>
                    <p className="text-xs text-white/50">{filteredTech.length} smart ELV features catalogued.</p>
                  </div>
                  
                  <button
                    onClick={() => { setEditingTech(null); setTechModalOpen(true); }}
                    className="px-5 py-2.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold uppercase tracking-widest hover:shadow-[0_4px_15px_rgba(244,63,94,0.15)] transition-all flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4 text-white" />
                    <span>Register Module</span>
                  </button>
                </div>

                <div className="bg-white/10 border border-slate-100 rounded-3xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.015)]">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse font-sans text-left text-xs">
                      <thead>
                        <tr className="bg-white/10/5 border-b border-slate-100 text-white/50 uppercase tracking-widest text-[9px] font-mono">
                          <th className="p-4 pl-6">SVG Icon Path</th>
                          <th className="p-4">Feature Name</th>
                          <th className="p-4">Telemetry Description</th>
                          <th className="p-4">Status</th>
                          <th className="p-4">Order</th>
                          <th className="p-4 pr-6 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredTech.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="p-8 text-center text-white/50 text-xs">No technology assets registered.</td>
                          </tr>
                        ) : (
                          filteredTech.map((t) => (
                            <tr key={t.id} className="hover:bg-white/10/5/50 transition-colors">
                              <td className="p-4 pl-6">
                                <div className="w-8 h-8 rounded bg-white/10/5 border border-slate-100 text-white/50 flex items-center justify-center font-mono text-[9px] overflow-hidden">
                                  SVG
                                </div>
                              </td>
                              <td className="p-4 font-bold text-white text-sm">{t.title}</td>
                              <td className="p-4 text-white/50 max-w-sm truncate">{t.description}</td>
                              <td className="p-4">
                                <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider font-mono border ${
                                  t.is_active 
                                    ? 'bg-emerald-50 border-emerald-100 text-emerald-600' 
                                    : 'bg-white/10/5 border-slate-100 text-white/60'
                                }`}>
                                  {t.is_active ? 'Active' : 'Draft'}
                                </span>
                              </td>
                              <td className="p-4 font-mono font-bold text-white/80">{t.display_order}</td>
                              <td className="p-4 pr-6 text-right">
                                <div className="inline-flex items-center gap-2">
                                  <button
                                    onClick={() => { setEditingTech(t); setTechModalOpen(true); }}
                                    className="p-2 rounded-lg bg-white/10/5 hover:bg-rose-50 text-white/50 hover:text-rose-600 border border-slate-100 transition-all"
                                    title="Edit Row"
                                  >
                                    <Edit2 className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteTech(t.id)}
                                    className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 hover:text-red-700 border border-red-100/50 transition-all"
                                    title="Delete Row"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* 4. MESSAGES TAB VIEW */}
            {activeTab === "messages" && (
              <>
                {/* --- DESKTOP VIEW --- */}
                <div className="hidden md:flex h-[calc(100vh-140px)] min-h-[600px] bg-gradient-to-br from-white via-gold/5 to-electric/5 border border-slate-200 rounded-2xl overflow-hidden shadow-xl">
                  
                  {/* Left Sidebar - Message List */}
                  <div className="w-[35%] min-w-[320px] max-w-[420px] border-r border-slate-200 flex flex-col bg-white/40 backdrop-blur-md z-10">
                    {/* Header & Search */}
                    <div className="p-6 border-b border-slate-100 space-y-5 shrink-0">
                      <h3 className="font-display font-extrabold text-[22px] text-slate-900 tracking-tight">Messages</h3>
                      <div className="relative">
                         <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                         <input 
                           type="text" 
                           placeholder="Search emails..." 
                           value={searchQuery}
                           onChange={e => setSearchQuery(e.target.value)}
                           className="w-full bg-white border border-slate-200 shadow-sm rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-[#135A42]/20 text-slate-700 placeholder-slate-400 font-medium" 
                         />
                      </div>
                      <div className="flex gap-1.5">
                         <button 
                           onClick={() => setMessageFilter("all")}
                           className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${messageFilter === 'all' ? 'bg-slate-900 shadow-sm text-white' : 'text-slate-500 hover:bg-slate-100'}`}
                         >
                           All
                         </button>
                         <button 
                           onClick={() => setMessageFilter("unread")}
                           className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${messageFilter === 'unread' ? 'bg-slate-900 shadow-sm text-white' : 'text-slate-500 hover:bg-slate-100'}`}
                         >
                           Unread
                         </button>
                      </div>
                    </div>
                    
                    {/* List */}
                    <div className="flex-1 overflow-y-auto bg-transparent custom-scrollbar">
                      {filteredMessages.length === 0 ? (
                        <div className="p-8 text-center text-slate-500 text-sm font-medium">No messages found.</div>
                      ) : (
                        filteredMessages.map((m) => {
                          const isActive = selectedMessage?.id === m.id;
                          const isUnread = !m.is_read;
                          const isSelected = selectedMessageIds.includes(m.id);
                          
                          return (
                            <div 
                              key={m.id} 
                              onClick={() => handleOpenMessage(m)}
                              className={`p-5 border-b border-slate-100/80 cursor-pointer relative flex items-start gap-3.5 transition-all ${isActive ? 'bg-gradient-to-r from-[#135A42]/10 to-[#C8A97E]/10 shadow-inner' : isUnread ? 'bg-gradient-to-r from-[#C8A97E]/5 to-transparent hover:bg-white/40' : 'hover:bg-white/40'}`}
                            >
                              {/* Unread border indicator */}
                              <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#135A42] to-[#C8A97E] transition-opacity ${isUnread || isActive ? 'opacity-100' : 'opacity-0'}`} />
                              
                              <input 
                                type="checkbox" 
                                checked={isSelected}
                                onChange={(e) => {
                                  e.stopPropagation();
                                  if (e.target.checked) setSelectedMessageIds(prev => [...prev, m.id]);
                                  else setSelectedMessageIds(prev => prev.filter(id => id !== m.id));
                                }}
                                className="mt-1 w-[15px] h-[15px] rounded border-slate-300 text-slate-500 focus:ring-slate-500 shrink-0 cursor-pointer bg-white shadow-sm" 
                              />
                              
                              <div className="flex-1 min-w-0">
                                 <div className="flex justify-between items-center mb-1.5">
                                   <div className="flex items-center gap-2">
                                      {isUnread && <div className="w-2 h-2 rounded-full bg-[#135A42] shrink-0 shadow-sm" />}
                                      <span className={`font-bold text-[14px] truncate ${isUnread ? 'text-[#135A42]' : 'text-slate-700'}`}>
                                        {m.name}
                                      </span>
                                   </div>
                                   <span className="text-[11px] text-slate-400 shrink-0 ml-2">
                                     {new Date(String(m.created_at || "").replace(' ', 'T')).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                   </span>
                                 </div>
                                 <div className="text-[13px] font-bold text-slate-800 mb-1">
                                   {m.service_interest || 'General Inquiry'}
                                 </div>
                                 <p className="text-[12px] text-slate-500 line-clamp-2 leading-relaxed">
                                   {m.message}
                                 </p>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* Right Pane - Message Content (WhatsApp Style) */}
                  <div className="flex-1 flex flex-col bg-transparent relative min-w-0">
                    {selectedMessage ? (
                       <div className="flex flex-col h-full">
                         {/* Top Chat Header */}
                         <div className="px-6 py-3 flex justify-between items-center bg-white/40 backdrop-blur-md border-b border-slate-200 shrink-0 shadow-sm z-10">
                           <div className="flex items-center gap-3">
                             <div className="w-10 h-10 rounded-full bg-[#ffedd5] text-[#ea580c] flex items-center justify-center font-bold text-lg shrink-0">
                               {String(selectedMessage.name || "?").charAt(0).toUpperCase()}
                             </div>
                             <div className="flex flex-col">
                               <span className="font-bold text-slate-900 text-[15px] leading-tight">{selectedMessage.name || "Unknown Sender"}</span>
                               <span className="text-[12px] text-slate-500">{selectedMessage.email || "No email"}</span>
                             </div>
                           </div>
                           <div className="flex items-center gap-2">
                             <button 
                               onClick={async () => {
                                 const res = await fetch("/api/contact.php", {
                                   method: "PUT",
                                   headers: { "Content-Type": "application/json" },
                                   body: JSON.stringify({ id: selectedMessage.id, is_read: false })
                                 });
                                 if (res.ok) {
                                   setMessages(prev => prev.map(m => m.id === selectedMessage.id ? { ...m, is_read: 0 } : m));
                                   setSelectedMessage(null);
                                 }
                               }}
                               className="w-10 h-10 rounded-full hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
                               title="Mark as unread"
                             >
                               <Mail className="w-5 h-5" />
                             </button>
                             <button 
                               onClick={() => {
                                 handleDeleteMessage(selectedMessage.id);
                                 setSelectedMessage(null);
                               }}
                               disabled={user?.role !== "super_admin"}
                               className="w-10 h-10 rounded-full hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors disabled:opacity-30"
                               title="Delete Message"
                             >
                               <Trash2 className="w-5 h-5" />
                             </button>
                           </div>
                         </div>
                         
                         {/* Chat Body */}
                         <div className="flex-1 overflow-y-auto p-6 custom-scrollbar flex flex-col gap-4">
                           {/* Date Bubble */}
                           <div className="flex justify-center mb-2">
                             <div className="bg-white/80 backdrop-blur-sm border border-slate-100 px-3 py-1 rounded-lg text-[11px] font-bold text-slate-500 shadow-[0_1px_2px_rgba(0,0,0,0.05)] uppercase tracking-wider">
                               {new Date(String(selectedMessage.created_at || "").replace(' ', 'T')).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                             </div>
                           </div>
                           
                           {/* Message Bubble (Received) */}
                           <div className="flex flex-col items-start self-start max-w-[85%]">
                             <div className="bg-gradient-to-br from-white to-[#C8A97E]/10 border border-[#135A42]/10 rounded-2xl rounded-tl-none p-5 shadow-lg shadow-[#135A42]/5 relative group">
                               <h3 className="font-bold text-slate-900 text-[15px] mb-2">{selectedMessage.service_interest || 'General Inquiry'}</h3>
                               <div className="prose prose-sm max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap text-[14px]">
                                 {selectedMessage.message}
                                 {selectedMessage.phone && (
                                   <div className="mt-4 pt-3 border-t border-slate-100 text-slate-500 text-xs">
                                     <strong>Phone:</strong> {selectedMessage.phone}
                                   </div>
                                 )}
                               </div>
                               <div className="text-[10px] text-slate-400 text-right mt-3 font-medium flex justify-end">
                                 {new Date(String(selectedMessage.created_at || "").replace(' ', 'T')).toLocaleTimeString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true })}
                               </div>
                             </div>
                           </div>
                         </div>

                         {/* Chat Input Footer */}
                         <form 
                           className="bg-white/40 backdrop-blur-md border-t border-slate-200 px-4 py-3 flex items-end gap-3 shrink-0"
                           onSubmit={async (e) => {
                             e.preventDefault();
                           if (!replyText.trim() || !selectedMessage) return;
                           const loadingToast = toast.loading("Sending reply via email...");
                           try {
                             const res = await fetch("/api/contact.php", {
                               method: "POST",
                               headers: {
                                 "Content-Type": "application/json",
                                 "X-CSRF-Token": csrfToken,
                               },
                               body: JSON.stringify({
                                 action: "reply",
                                 id: selectedMessage.id,
                                 reply_message: replyText,
                                 csrf_token: csrfToken
                               }),
                             });
                             const data = await res.json();
                             if (data.success) {
                               toast.success(`Reply sent to ${selectedMessage.name}`, { id: loadingToast });
                               setReplyText("");
                             } else {
                               toast.error(data.message || "Failed to send reply", { id: loadingToast });
                             }
                           } catch (err) {
                             toast.error("Network error", { id: loadingToast });
                           }
                         }}
                       >
                         <textarea
                           value={replyText}
                           onChange={(e) => setReplyText(e.target.value)}
                           placeholder="Type a reply..."
                           className="flex-1 bg-white border border-slate-200 shadow-sm rounded-2xl px-4 py-3 text-[14px] text-slate-700 focus:ring-0 focus:outline-none resize-none custom-scrollbar min-h-[44px] max-h-[120px]"
                           rows={1}
                           onKeyDown={(e) => {
                             if (e.key === 'Enter' && !e.shiftKey) {
                               e.preventDefault();
                               if(replyText.trim()) e.currentTarget.form?.requestSubmit();
                             }
                           }}
                         />
                         <button 
                           type="submit"
                           disabled={!replyText.trim()}
                           className="w-11 h-11 rounded-full bg-[#00a884] hover:bg-[#008f6f] text-white flex items-center justify-center shrink-0 transition-colors disabled:opacity-50 disabled:hover:bg-[#00a884] shadow-sm mb-0.5"
                           title="Send Reply"
                         >
                           <Send className="w-[18px] h-[18px] ml-0.5" />
                         </button>
                       </form>
                     </div>
                  ) : (
                     <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                       <div className="w-20 h-20 bg-white shadow-sm rounded-full flex items-center justify-center mb-4">
                         <Mail className="w-8 h-8 text-slate-300" />
                       </div>
                       <p className="text-[15px] font-medium text-white/60">Select a message to read</p>
                     </div>
                  )}
                </div>
              </div>

              {/* --- MOBILE VIEW (Advanced Aesthetic) --- */}
              <div className="md:hidden flex flex-col h-[calc(100vh-140px)] w-full">
                {!selectedMessage ? (
                  // MOBILE MESSAGE LIST
                  <div className="flex-1 flex flex-col w-full h-full pb-10">
                    {/* Premium Header */}
                    <div className="px-5 pt-4 pb-3 bg-white/80 backdrop-blur-xl border-b border-slate-100/50 sticky top-0 z-20 shadow-sm">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-display font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#135A42] to-[#C8A97E]">Messages</h3>
                        <span className="bg-[#135A42]/10 text-[#135A42] text-xs font-bold px-3 py-1 rounded-full">
                          {filteredMessages.length} total
                        </span>
                      </div>
                      
                      {/* Search & Filters */}
                      <div className="flex flex-col gap-3">
                        <div className="relative">
                          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input 
                            type="text" 
                            placeholder="Search..." 
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="w-full bg-slate-50 border-none shadow-inner rounded-2xl pl-11 pr-4 py-3 text-[14px] focus:ring-2 focus:ring-[#135A42]/20 text-slate-700 placeholder-slate-400 font-medium" 
                          />
                        </div>
                        
                        <div className="flex gap-2">
                           <button 
                             onClick={() => setMessageFilter("all")}
                             className={`flex-1 py-2 rounded-xl text-[13px] font-bold transition-all duration-300 ${messageFilter === 'all' ? 'bg-gradient-to-r from-[#135A42] to-[#0b4833] shadow-md shadow-[#135A42]/20 text-white' : 'bg-white border border-slate-200 text-slate-500 shadow-sm'}`}
                           >
                             All
                           </button>
                           <button 
                             onClick={() => setMessageFilter("unread")}
                             className={`flex-1 py-2 rounded-xl text-[13px] font-bold transition-all duration-300 ${messageFilter === 'unread' ? 'bg-gradient-to-r from-[#135A42] to-[#0b4833] shadow-md shadow-[#135A42]/20 text-white' : 'bg-white border border-slate-200 text-slate-500 shadow-sm'}`}
                           >
                             Unread
                           </button>
                        </div>
                      </div>
                    </div>
                    
                    {/* Messages Feed */}
                    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 custom-scrollbar">
                      {filteredMessages.length === 0 ? (
                        <div className="flex flex-col items-center justify-center pt-10 opacity-60">
                          <MessageSquare className="w-12 h-12 text-slate-300 mb-3" />
                          <p className="text-slate-500 font-medium text-sm">No messages found</p>
                        </div>
                      ) : (
                        filteredMessages.map((m) => {
                          const isUnread = !m.is_read;
                          const isSelected = selectedMessageIds.includes(m.id);
                          
                          return (
                            <motion.div 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              key={m.id} 
                              onClick={() => handleOpenMessage(m)}
                              className={`p-4 rounded-2xl cursor-pointer relative flex flex-col gap-2 transition-all active:scale-[0.98] ${isUnread ? 'bg-white shadow-[0_4px_20px_rgba(200,169,126,0.15)] border border-[#C8A97E]/30' : 'bg-white shadow-sm border border-slate-100'}`}
                            >
                              {/* Header: Avatar, Name, Date */}
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600 flex items-center justify-center font-bold text-sm shrink-0 border border-white shadow-inner">
                                  {String(m.name || "?").charAt(0).toUpperCase()}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between">
                                    <span className={`font-bold text-[15px] truncate ${isUnread ? 'text-[#135A42]' : 'text-slate-800'}`}>
                                      {m.name}
                                    </span>
                                    <span className="text-[11px] text-slate-400 font-medium whitespace-nowrap ml-2">
                                      {new Date(String(m.created_at || "").replace(' ', 'T')).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </span>
                                  </div>
                                  <div className={`text-[12px] truncate ${isUnread ? 'font-bold text-[#C8A97E]' : 'text-slate-500'}`}>
                                    {m.service_interest || 'General Inquiry'}
                                  </div>
                                </div>
                              </div>
                              
                              {/* Body: Message snippet & Checkbox */}
                              <div className="flex items-start justify-between gap-3 pl-[52px]">
                                <p className={`text-[13px] line-clamp-2 leading-relaxed ${isUnread ? 'text-slate-700 font-medium' : 'text-slate-500'}`}>
                                  {m.message}
                                </p>
                                
                                {/* Custom Mobile Checkbox */}
                                <div 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (!isSelected) setSelectedMessageIds(prev => [...prev, m.id]);
                                    else setSelectedMessageIds(prev => prev.filter(id => id !== m.id));
                                  }}
                                  className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center border transition-all ${isSelected ? 'bg-[#135A42] border-[#135A42] text-white shadow-md' : 'bg-slate-50 border-slate-200'}`}
                                >
                                  {isSelected && <Check className="w-3.5 h-3.5" />}
                                </div>
                              </div>
                            </motion.div>
                          );
                        })
                      )}
                    </div>
                  </div>
                ) : (
                  // MOBILE MESSAGE DETAIL
                  <motion.div 
                    initial={{ x: 20, opacity: 0 }} 
                    animate={{ x: 0, opacity: 1 }} 
                    className="flex flex-col h-full bg-[#f8f9fb] w-full"
                  >
                    {/* Detail Header */}
                    <div className="px-4 py-3 bg-white/90 backdrop-blur-xl border-b border-slate-200 flex items-center justify-between sticky top-0 z-20 shadow-sm">
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => setSelectedMessage(null)}
                          className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center active:bg-slate-200 transition-colors"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#135A42] to-[#0b4833] text-white flex items-center justify-center font-bold text-sm shadow-md">
                            {String(selectedMessage.name || "?").charAt(0).toUpperCase()}
                          </div>
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900 text-[14px] leading-tight truncate max-w-[140px]">{selectedMessage.name}</span>
                            <span className="text-[11px] text-slate-500 truncate max-w-[140px]">{selectedMessage.email}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <button 
                          onClick={async () => {
                            const res = await fetch("/api/contact.php", {
                              method: "PUT",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ id: selectedMessage.id, is_read: false })
                            });
                            if (res.ok) {
                              setMessages(prev => prev.map(m => m.id === selectedMessage.id ? { ...m, is_read: 0 } : m));
                              setSelectedMessage(null);
                              toast.success("Marked as unread");
                            }
                          }}
                          className="w-10 h-10 rounded-full text-slate-400 active:bg-slate-100 flex items-center justify-center transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => {
                            handleDeleteMessage(selectedMessage.id);
                            setSelectedMessage(null);
                          }}
                          disabled={user?.role !== "super_admin"}
                          className="w-10 h-10 rounded-full text-red-400 active:bg-red-50 flex items-center justify-center transition-colors disabled:opacity-30"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    {/* Detail Body */}
                    <div className="flex-1 overflow-y-auto p-4 custom-scrollbar flex flex-col gap-5 pb-32">
                      <div className="flex justify-center mt-2">
                        <div className="bg-slate-200/50 px-3 py-1 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                          {new Date(String(selectedMessage.created_at || "").replace(' ', 'T')).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </div>
                      </div>
                      
                      <div className="bg-white rounded-3xl rounded-tl-sm p-5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 relative">
                        <h3 className="font-display font-bold text-slate-900 text-[16px] mb-3 leading-tight">{selectedMessage.service_interest || 'General Inquiry'}</h3>
                        <div className="prose prose-sm max-w-none text-slate-700 leading-relaxed text-[14px]">
                          {selectedMessage.message}
                        </div>
                        
                        {selectedMessage.phone && (
                          <div className="mt-5 pt-4 border-t border-slate-100/80 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#135A42]/10 flex items-center justify-center text-[#135A42]">
                              <Phone className="w-3.5 h-3.5" />
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone Number</span>
                              <span className="text-[13px] font-bold text-slate-800">{selectedMessage.phone}</span>
                            </div>
                            <a href={`tel:${selectedMessage.phone}`} className="ml-auto bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-[11px] font-bold active:bg-slate-200">Call</a>
                          </div>
                        )}
                        
                        <div className="text-[10px] text-slate-400 text-right mt-4 font-medium">
                          {new Date(String(selectedMessage.created_at || "").replace(' ', 'T')).toLocaleTimeString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true })}
                        </div>
                      </div>
                      
                      {/* Quick Reply Button */}
                      <a 
                        href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.service_interest || 'Inquiry'}`}
                        className="w-full py-4 bg-gradient-to-r from-[#135A42] to-[#0b4833] text-white rounded-2xl font-bold text-[14px] flex items-center justify-center gap-2 shadow-lg shadow-[#135A42]/20 active:scale-[0.98] transition-transform"
                      >
                        <Send className="w-4 h-4" />
                        Reply via Email
                      </a>
                    </div>
                  </motion.div>
                )}
              </div>
              </>
            )}

{/* 5. SITE SETTINGS CONFIG TAB VIEW */}
            {activeTab === "settings" && user?.role === "super_admin" && (
              <div className="space-y-8 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Advanced Header & Navigation */}
                <div className="bg-gradient-to-br from-[#135A42] via-[#0b4833] to-[#111b21] border border-white/10 p-5 md:p-8 rounded-[2rem] shadow-2xl shadow-black/20 text-left flex flex-col lg:flex-row lg:justify-between lg:items-center gap-5 lg:gap-8 relative overflow-hidden group">
                  {/* Background Effects */}
                  <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3 group-hover:bg-gold/20 transition-colors duration-700"></div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#135A42]/30 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/3"></div>
                  
                  <div className="flex items-center gap-3 md:gap-5 relative z-10">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white/10/10 backdrop-blur-md border border-white/10 text-white flex items-center justify-center shadow-inner shrink-0">
                      <SettingsIcon className="w-6 h-6 md:w-7 md:h-7" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl md:text-2xl text-white tracking-tight drop-shadow-sm">System Configuration</h3>
                      <p className="text-xs md:text-sm text-white/50 mt-1 max-w-md leading-relaxed">Manage dynamic site header details, email infrastructure, and security thresholds.</p>
                    </div>
                  </div>
                  
                  {/* Modern Segmented Control */}
                  <div className="flex bg-black/20 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl border border-white/5 w-full lg:w-auto relative z-10 overflow-x-auto hide-scrollbar">
                    <button
                      onClick={() => setSettingsTab("website")}
                      className={`relative flex-1 lg:flex-none flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-6 py-2 sm:py-3 text-[11px] sm:text-sm font-semibold rounded-lg sm:rounded-xl transition-all duration-300 ${
                        settingsTab === "website" ? "bg-white/10 text-white shadow-md" : "text-white/50 hover:text-white hover:bg-white/10/5"
                      }`}
                    >
                      <Globe className={`w-3 h-3 sm:w-4 sm:h-4 ${settingsTab === "website" ? "text-gold" : ""}`} />
                      <span className="truncate">Website Info</span>
                    </button>
                    <button
                      onClick={() => setSettingsTab("smtp")}
                      className={`relative flex-1 lg:flex-none flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-6 py-2 sm:py-3 text-[11px] sm:text-sm font-semibold rounded-lg sm:rounded-xl transition-all duration-300 ${
                        settingsTab === "smtp" ? "bg-white/10 text-white shadow-md" : "text-white/50 hover:text-white hover:bg-white/10/5"
                      }`}
                    >
                      <Server className={`w-3 h-3 sm:w-4 sm:h-4 ${settingsTab === "smtp" ? "text-gold" : ""}`} />
                      <span className="truncate">SMTP Setup</span>
                    </button>
                    <button
                      onClick={() => setSettingsTab("security")}
                      className={`relative flex-1 lg:flex-none flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-6 py-2 sm:py-3 text-[11px] sm:text-sm font-semibold rounded-lg sm:rounded-xl transition-all duration-300 ${
                        settingsTab === "security" ? "bg-white/10 text-white shadow-md" : "text-white/50 hover:text-white hover:bg-white/10/5"
                      }`}
                    >
                      <Shield className={`w-3 h-3 sm:w-4 sm:h-4 ${settingsTab === "security" ? "text-gold" : ""}`} />
                      <span className="truncate">Security Logs</span>
                    </button>
                  </div>
                </div>

                <div className="bg-white/10 border border-slate-200/60 rounded-[2rem] p-5 md:p-10 shadow-sm text-left relative overflow-hidden">
                  {settingsTab === "security" ? (
                    <div className="space-y-6">
                      <div className="bg-gradient-to-br from-white via-gold/5 to-electric/5 border border-slate-200 p-5 md:p-6 rounded-3xl shadow-xl shadow-slate-200/50 text-left w-full break-words">
                        <h3 className="font-display font-extrabold text-lg md:text-xl text-slate-900 tracking-tight">Security Telemetry Logs</h3>
                        <p className="text-xs md:text-sm text-slate-500 font-medium mt-1">Review real-time rate limiter blocks and database login attempts.</p>
                      </div>

                      <div className="space-y-3">
                        {auditLogs.length === 0 ? (
                           <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center text-slate-500 text-xs shadow-sm">
                             No security logs found.
                           </div>
                        ) : (
                          auditLogs.map((log) => (
                            <div key={log.id} className="bg-white border border-slate-200 rounded-2xl p-4 md:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm hover:shadow-md transition-all">
                              <div className="flex flex-col gap-2 min-w-0 w-full">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider font-mono border shrink-0 ${
                                    log.success 
                                      ? 'bg-emerald-50 border-emerald-100 text-emerald-600' 
                                      : 'bg-red-50 border-red-100 text-red-500 animate-pulse'
                                  }`}>
                                    {log.success ? 'AUTHORIZED_ACCESS' : 'THREAT_BLOCKED'}
                                  </span>
                                  <span className="text-[10px] md:text-xs text-slate-400 font-medium font-mono shrink-0">
                                    {log.attempt_time}
                                  </span>
                                </div>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-1 min-w-0 w-full">
                                  <span className="text-sm font-bold text-slate-800 font-mono select-all truncate">IP: {log.ip_address}</span>
                                  <span className="hidden sm:inline text-slate-300 shrink-0">•</span>
                                  <span className="text-sm text-slate-600 font-mono truncate">User: {log.username}</span>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSaveSettings} className="space-y-12 font-sans">
                      {settings.length === 0 ? (
                        <div className="text-center py-24 flex flex-col items-center justify-center">
                          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                            <Loader2 className="w-6 h-6 text-slate-400 animate-spin" />
                          </div>
                          <p className="text-slate-500 text-sm font-medium">Loading configuration keys...</p>
                        </div>
                      ) : settingsTab === "website" ? (
                      // Custom UI for Website Information
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        {/* Column 1 */}
                        <div className="space-y-10">
                          {/* General Information Group */}
                          <div className="bg-gradient-to-br from-white via-gold/5 to-electric/5 border border-slate-200 rounded-3xl p-6 md:p-8 hover:border-gold/50 transition-colors duration-300 shadow-xl shadow-slate-200/50">
                            <div className="flex items-center gap-3 mb-6">
                              <div className="w-10 h-10 rounded-xl bg-white text-slate-700 border border-slate-200 shadow-sm flex items-center justify-center shrink-0">
                                <FileText className="w-5 h-5" />
                              </div>
                              <h4 className="text-base font-bold text-slate-900 tracking-tight">General Information</h4>
                            </div>
                            
                            <div className="space-y-5">
                              <div className="group">
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">Site Name</label>
                                <input
                                  type="text"
                                  name="site_name"
                                  placeholder="Tex & Turnkey Interiors"
                                  defaultValue={settings.find(s => s.setting_key === "site_name")?.setting_value}
                                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-slate-400 group-hover:border-slate-300 shadow-sm"
                                />
                              </div>
                            </div>
                          </div>

                          {/* Contact Details Group */}
                          <div className="bg-gradient-to-br from-white via-gold/5 to-electric/5 border border-slate-200 rounded-3xl p-6 md:p-8 hover:border-gold/50 transition-colors duration-300 shadow-xl shadow-slate-200/50">
                            <div className="flex items-center gap-3 mb-6">
                              <div className="w-10 h-10 rounded-xl bg-white text-slate-700 border border-slate-200 shadow-sm flex items-center justify-center shrink-0">
                                <Phone className="w-5 h-5" />
                              </div>
                              <h4 className="text-base font-bold text-slate-900 tracking-tight">Contact Details</h4>
                            </div>

                            <div className="space-y-5">
                              <div className="group">
                                <label className="flex items-center gap-2 text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">
                                  <Mail className="w-3.5 h-3.5" /> Direct Inquiry Email
                                </label>
                                <input
                                  type="text"
                                  name="contact_email"
                                  placeholder="e.g., info@texandturnkey.com"
                                  defaultValue={settings.find(s => s.setting_key === "contact_email")?.setting_value}
                                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-slate-400 group-hover:border-slate-300 shadow-sm"
                                />
                              </div>
                              <div className="group">
                                <label className="flex items-center gap-2 text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">
                                  <Phone className="w-3.5 h-3.5" /> Hotline Support
                                </label>
                                <input
                                  type="text"
                                  name="contact_phone"
                                  placeholder="+971..."
                                  defaultValue={settings.find(s => s.setting_key === "contact_phone")?.setting_value}
                                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-slate-400 group-hover:border-slate-300 shadow-sm"
                                />
                              </div>
                              <div className="group">
                                <label className="flex items-center gap-2 text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">
                                  <MapPin className="w-3.5 h-3.5" /> Corporate Address
                                </label>
                                <input
                                  type="text"
                                  name="office_address"
                                  placeholder="Headquarters Address"
                                  defaultValue={settings.find(s => s.setting_key === "office_address")?.setting_value}
                                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-slate-400 group-hover:border-slate-300 shadow-sm"
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Column 2 */}
                        <div className="space-y-10">
                          {/* Social Media Group */}
                          <div className="bg-gradient-to-br from-white via-gold/5 to-electric/5 border border-slate-200 rounded-3xl p-6 md:p-8 hover:border-gold/50 transition-colors duration-300 shadow-xl shadow-slate-200/50">
                            <div className="flex items-center gap-3 mb-6">
                              <div className="w-10 h-10 rounded-xl bg-white text-slate-700 border border-slate-200 shadow-sm flex items-center justify-center shrink-0">
                                <MessageSquare className="w-5 h-5" />
                              </div>
                              <h4 className="text-base font-bold text-slate-900 tracking-tight">Social Platforms</h4>
                            </div>

                            <div className="space-y-5">
                              <div className="group">
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">LinkedIn Profile</label>
                                <input type="text" name="social_linkedin" placeholder="https://linkedin.com/..." defaultValue={settings.find(s => s.setting_key === "social_linkedin")?.setting_value} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-slate-400 group-hover:border-slate-300 shadow-sm" />
                              </div>
                              <div className="group">
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">Instagram Profile</label>
                                <input type="text" name="social_instagram" placeholder="https://instagram.com/..." defaultValue={settings.find(s => s.setting_key === "social_instagram")?.setting_value} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-slate-400 group-hover:border-slate-300 shadow-sm" />
                              </div>
                              <div className="group">
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">TikTok Profile</label>
                                <input type="text" name="social_tiktok" placeholder="https://tiktok.com/..." defaultValue={settings.find(s => s.setting_key === "social_tiktok")?.setting_value} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-slate-400 group-hover:border-slate-300 shadow-sm" />
                              </div>
                              <div className="group">
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">Twitter / X Profile</label>
                                <input type="text" name="social_twitter" placeholder="https://twitter.com/..." defaultValue={settings.find(s => s.setting_key === "social_twitter")?.setting_value} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-slate-400 group-hover:border-slate-300 shadow-sm" />
                              </div>
                              <div className="group">
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">YouTube Channel</label>
                                <input type="text" name="social_youtube" placeholder="https://youtube.com/..." defaultValue={settings.find(s => s.setting_key === "social_youtube")?.setting_value} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-slate-400 group-hover:border-slate-300 shadow-sm" />
                              </div>
                            </div>
                          </div>

                          {/* System Configuration Group */}
                          <div className="bg-gradient-to-br from-white via-gold/5 to-electric/5 border border-slate-200 rounded-3xl p-6 md:p-8 hover:border-gold/50 transition-colors duration-300 shadow-xl shadow-slate-200/50">
                            <div className="flex items-center gap-3 mb-6">
                              <div className="w-10 h-10 rounded-xl bg-white text-slate-700 border border-slate-200 shadow-sm flex items-center justify-center shrink-0">
                                <AlertTriangle className="w-5 h-5" />
                              </div>
                              <h4 className="text-base font-bold text-slate-900 tracking-tight">System Settings</h4>
                            </div>
                            
                            <div className="space-y-5">
                              <div className="group">
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">Maintenance Mode</label>
                                <div className="relative">
                                  <select
                                    name="maintenance_mode"
                                    defaultValue={settings.find(s => s.setting_key === "maintenance_mode")?.setting_value ? 'true' : 'false'}
                                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all appearance-none group-hover:border-slate-300 cursor-pointer shadow-sm"
                                  >
                                    <option value="false">Disabled (Live Mode)</option>
                                    <option value="true">Enabled (Maintenance Mode)</option>
                                  </select>
                                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                                    <ChevronDown className="w-4 h-4 text-slate-400" />
                                  </div>
                                </div>
                                <p className="text-xs text-slate-500 mt-2">If enabled, front-end visitors will see a lockout placeholder.</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      // Custom UI for SMTP Configuration
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        {/* Server Connection Group */}
                        <div className="bg-gradient-to-br from-white via-gold/5 to-electric/5 border border-slate-200 rounded-3xl p-6 md:p-8 hover:border-gold/50 transition-colors duration-300 shadow-xl shadow-slate-200/50">
                          <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-white text-slate-700 border border-slate-200 shadow-sm flex items-center justify-center shrink-0">
                              <Server className="w-5 h-5" />
                            </div>
                            <h4 className="text-base font-bold text-slate-900 tracking-tight">Connection Details</h4>
                          </div>
                          
                          <div className="space-y-5">
                            <div className="group">
                              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">SMTP Host</label>
                              <input
                                type="text"
                                name="smtp_host"
                                placeholder="e.g., smtp.gmail.com"
                                defaultValue={settings.find(s => s.setting_key === "smtp_host")?.setting_value}
                                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-slate-400 group-hover:border-slate-300 shadow-sm"
                              />
                            </div>
                            
                            <div className="grid grid-cols-2 gap-5">
                              <div className="group">
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">Port</label>
                                <input
                                  type="text"
                                  name="smtp_port"
                                  placeholder="587, 465..."
                                  defaultValue={settings.find(s => s.setting_key === "smtp_port")?.setting_value}
                                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-slate-400 group-hover:border-slate-300 shadow-sm"
                                />
                              </div>
                              <div className="group">
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">Encryption</label>
                                <div className="relative">
                                  <select
                                    name="smtp_encryption"
                                    defaultValue={settings.find(s => s.setting_key === "smtp_encryption")?.setting_value}
                                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all appearance-none cursor-pointer group-hover:border-slate-300 shadow-sm"
                                  >
                                    <option value="tls">TLS</option>
                                    <option value="ssl">SSL</option>
                                    <option value="none">None</option>
                                  </select>
                                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                                    <ChevronDown className="w-4 h-4 text-slate-400" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Credentials & Sender Profile Group */}
                        <div className="bg-gradient-to-br from-white via-gold/5 to-electric/5 border border-slate-200 rounded-3xl p-6 md:p-8 hover:border-gold/50 transition-colors duration-300 shadow-xl shadow-slate-200/50">
                          <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-white text-slate-700 border border-slate-200 shadow-sm flex items-center justify-center shrink-0">
                              <Shield className="w-5 h-5" />
                            </div>
                            <h4 className="text-base font-bold text-slate-900 tracking-tight">Authentication & Profile</h4>
                          </div>

                          <div className="space-y-5">
                            <div className="grid grid-cols-2 gap-5">
                              <div className="group">
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">SMTP Username</label>
                                <input
                                  type="text"
                                  name="smtp_username"
                                  placeholder="Email username"
                                  defaultValue={settings.find(s => s.setting_key === "smtp_username")?.setting_value}
                                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-slate-400 group-hover:border-slate-300 shadow-sm"
                                />
                              </div>
                              <div className="group">
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">SMTP Password</label>
                                <input
                                  type="password"
                                  name="smtp_password"
                                  placeholder="App Password"
                                  defaultValue={settings.find(s => s.setting_key === "smtp_password")?.setting_value}
                                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-slate-400 group-hover:border-slate-300 shadow-sm"
                                />
                              </div>
                            </div>
                            
                            <div className="group">
                              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">From Name (Display Name)</label>
                              <input
                                type="text"
                                name="smtp_from_name"
                                placeholder="e.g., Tex & Turnkey Interiors"
                                defaultValue={settings.find(s => s.setting_key === "smtp_from_name")?.setting_value}
                                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-slate-400 group-hover:border-slate-300 shadow-sm"
                              />
                            </div>

                            <div className="group">
                              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">From Email Address</label>
                              <input
                                type="email"
                                name="smtp_from_email"
                                placeholder="info@texandturnkey.com"
                                defaultValue={settings.find(s => s.setting_key === "smtp_from_email")?.setting_value}
                                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-slate-400 group-hover:border-slate-300 shadow-sm"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-6 justify-between">
                      {settingsTab === "smtp" ? (
                        <div className="flex items-center gap-3 text-slate-500">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                          <span className="text-sm font-medium">Updates apply instantly to the email delivery system.</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3 text-slate-500">
                          <Globe className="w-5 h-5 text-indigo-500" />
                          <span className="text-sm font-medium">Core data mapped securely to frontend rendering.</span>
                        </div>
                      )}
                      <button
                        type="submit"
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-sm font-bold tracking-wide transition-all duration-300 shadow-xl shadow-slate-900/20 hover:shadow-indigo-600/30 hover:-translate-y-0.5"
                      >
                        <Check className="w-5 h-5" />
                        Save Configuration
                      </button>
                    </div>
                  </form>
                  )}
                </div>
              </div>
            )}

          </motion.div>
        )}
      </div>

      {/* ========================================================
          REDESIGNED MODALS (OFF-WHITE LIGHT THEME)
          ======================================================== */}
      
      {/* 1. PROJECT CRUD MODAL */}
      <AnimatePresence>
        {projectModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-gradient-to-br from-[#135A42] via-[#0b4833] to-[#111b21] border border-[#C8A97E]/20 p-8 rounded-[28px] shadow-[0_30px_60px_rgba(0,0,0,0.6)] max-w-3xl w-full text-left relative overflow-y-auto overflow-x-hidden max-h-[90vh] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']"
            >
              {/* Liquid glass inner border and ambient glow */}
              <div className="absolute inset-0 rounded-[28px] pointer-events-none shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]" />
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#C8A97E]/10 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none" />
              
              <div className="flex justify-between items-center mb-8 relative z-10">
                <h3 className="font-display font-extrabold text-2xl text-white tracking-tight">
                  {editingProject ? 'Modify Portfolio Project' : 'Upload New Project'}
                </h3>
                <button 
                  onClick={() => { setProjectModalOpen(false); setEditingProject(null); }}
                  className="p-2 rounded-full text-white/50 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/20 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form key={editingProject?.id || 'new'} onSubmit={handleSaveProject} className="space-y-5 font-sans relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                  <div className="flex flex-col space-y-1 lg:col-span-2">
                    <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest font-mono mb-0.5">Project Title</label>
                    <input
                      type="text"
                      required
                      name="title"
                      defaultValue={editingProject?.title || ''}
                      placeholder="Residential Luxury Villa"
                      className="bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C8A97E] focus:ring-1 focus:ring-[#C8A97E]/30 transition-all placeholder:text-white/30"
                    />
                  </div>

                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest font-mono mb-0.5">Category</label>
                    <select
                      name="category"
                      defaultValue={editingProject?.category || 'residential'}
                      className="bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C8A97E] focus:ring-1 focus:ring-[#C8A97E]/30 transition-all"
                    >
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="hospitality">Hospitality</option>
                      <option value="retail">Retail</option>
                    </select>
                  </div>

                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest font-mono mb-0.5">Location</label>
                    <input
                      type="text"
                      name="location"
                      defaultValue={editingProject?.location || ''}
                      placeholder="e.g. Dubai, UAE"
                      className="bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C8A97E] focus:ring-1 focus:ring-[#C8A97E]/30 transition-all placeholder:text-white/30"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-1">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest font-mono mb-0.5">Description (HTML allowed)</label>
                  <textarea
                    required
                    name="description"
                    rows={4}
                    defaultValue={editingProject?.description || ''}
                    placeholder="Provide bespoke project details..."
                    className="bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C8A97E] focus:ring-1 focus:ring-[#C8A97E]/30 transition-all placeholder:text-white/30 font-sans"
                  />
                </div>

                {/* Featured Image Uploader */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest font-mono mb-0.5">Featured Image</label>
                  <div className="flex flex-col gap-3">
                    <input
                      type="hidden"
                      required
                      name="featured_image"
                      id="project_featured_image"
                      value={featuredImage}
                    />
                    
                    {/* Image Preview & Upload Button */}
                    <div className="flex items-center gap-5">
                      <div className="w-28 h-28 rounded-2xl bg-black/40 border border-white/10 overflow-hidden flex-shrink-0 flex items-center justify-center relative group shadow-inner">
                        <img 
                          id="project_featured_image_preview"
                          src={featuredImage || 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjY2JkNWUxIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHJlY3QgeD0iMyIgeT0iMyIgd2lkdGg9IjE4IiBoZWlnaHQ9IjE4IiByeD0iMiIgcnk9IjIiLz48Y2lyY2xlIGN4PSI4LjUiIGN5PSI4LjUiIHI9IjEuNSIvPjxwb2x5bGluZSBwb2ludHM9IjIxIDE1IDE2IDEwIDUgMjEiLz48L3N2Zz4='}
                          alt="Preview" 
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                          onError={(e) => { e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjY2JkNWUxIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHJlY3QgeD0iMyIgeT0iMyIgd2lkdGg9IjE4IiBoZWlnaHQ9IjE4IiByeD0iMiIgcnk9IjIiLz48Y2lyY2xlIGN4PSI4LjUiIGN5PSI4LjUiIHI9IjEuNSIvPjxwb2x5bGluZSBwb2ludHM9IjIxIDE1IDE2IDEwIDUgMjEiLz48L3N2Zz4='; }}
                        />
                      </div>
                      
                      <div className="flex-grow">
                        <label className="inline-flex w-full px-5 py-3.5 bg-black/20 hover:bg-white/5 text-white/80 hover:text-white border border-dashed border-white/20 hover:border-[#C8A97E]/50 rounded-xl font-bold items-center justify-center gap-2 cursor-pointer transition-all">
                          <Upload className="w-4 h-4" />
                          <span>{isUploading ? "Uploading Image..." : "Select New Image"}</span>
                          <input
                            type="file"
                            accept="image/*"
                            disabled={isUploading}
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                try {
                                  const url = await triggerImageUpload(file);
                                  setFeaturedImage(url);
                                } catch (e) {}
                              }
                            }}
                          />
                        </label>
                        <p className="text-xs text-white/40 mt-2.5 ml-1 font-medium">Upload high-res JPG or PNG for the project cover.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Gallery Uploader */}
                <div className="flex flex-col space-y-3 mt-6 pt-6 border-t border-white/10">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest font-mono mb-0.5">Project Gallery ({galleryImages.length})</label>
                    <label className="inline-flex px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 rounded-lg text-xs font-bold items-center gap-1.5 cursor-pointer transition-all">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{isUploading ? "Uploading..." : "Add Picture"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        disabled={isUploading}
                        className="hidden"
                        onChange={async (e) => {
                          const files = Array.from(e.target.files || []);
                          if (files.length > 0) {
                            try {
                              const urls = await Promise.all(
                                files.map(file => triggerImageUpload(file))
                              );
                              setGalleryImages(prev => [...prev, ...urls.filter(url => url)]);
                            } catch (e) {}
                          }
                        }}
                      />
                    </label>
                  </div>
                  
                  {galleryImages.length === 0 ? (
                    <div className="text-center py-8 border border-dashed border-white/20 rounded-2xl bg-black/20 text-white/40 text-xs font-medium">
                      No gallery pictures uploaded yet.
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-2">
                      <AnimatePresence>
                        {galleryImages.map((img, idx) => (
                          <motion.div 
                            key={img + idx}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="relative aspect-square rounded-xl overflow-hidden border border-white/10 group shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                          >
                            <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
                            <button
                              type="button"
                              onClick={() => setGalleryImages(prev => prev.filter((_, i) => i !== idx))}
                              className="absolute top-2 right-2 w-7 h-7 bg-red-500/90 backdrop-blur-md hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg hover:scale-110"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-5 mt-4">
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest font-mono mb-0.5">Sort Order</label>
                    <input
                      type="number"
                      required
                      name="display_order"
                      defaultValue={editingProject?.display_order || 0}
                      className="bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C8A97E] focus:ring-1 focus:ring-[#C8A97E]/30 transition-all placeholder:text-white/30"
                    />
                  </div>

                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest font-mono mb-0.5">Status</label>
                    <select
                      name="status"
                      defaultValue={editingProject?.status || 'draft'}
                      className="bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C8A97E] focus:ring-1 focus:ring-[#C8A97E]/30 transition-all"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-white/10 mt-8">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => { setProjectModalOpen(false); setEditingProject(null); }}
                  >
                    Discard
                  </Button>
                  <Button
                    type="submit"
                    variant="secondary"
                    className="text-slate-900"
                  >
                    Save Project
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      
      {/* 2. REPLY MESSAGE MODAL */}
      <AnimatePresence>
        {replyMessageOpen && replyingMessage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white/10 border border-slate-100 p-6 rounded-[28px] shadow-[0_20px_50px_rgba(0,0,0,0.08)] max-w-xl w-full text-left relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 to-rose-600" />
              
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-display font-extrabold text-lg text-white">
                  Reply to {replyingMessage.name}
                </h3>
                <button 
                  onClick={() => { setReplyMessageOpen(false); setReplyingMessage(null); setReplyText(""); }}
                  className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10/5 border border-transparent hover:border-slate-100 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mb-4 bg-white/10/5 p-4 rounded-xl border border-slate-100 text-xs text-white/80 max-h-32 overflow-y-auto">
                <strong className="font-mono text-white/50 uppercase text-[9px]">Original Message:</strong><br/>
                <span className="text-slate-700">{replyingMessage.message}</span>
              </div>

              <form onSubmit={handleSendReply} className="space-y-4 font-sans text-xs">
                <div className="flex flex-col space-y-1">
                  <label className="font-bold text-white/50 uppercase text-[9px] font-mono">Your Reply (sent to {replyingMessage.email})</label>
                  <textarea
                    required
                    rows={6}
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Type your response here..."
                    className="bg-white/10/5 border border-slate-200/60 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-rose-400 transition-all font-sans"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 mt-6">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => { setReplyMessageOpen(false); setReplyingMessage(null); setReplyText(""); }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="danger"
                    className="flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Reply</span>
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

{/* 3. TECHNOLOGY CRUD MODAL */}
      <AnimatePresence>
        {techModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white/10 border border-slate-100 p-6 rounded-[28px] shadow-[0_20px_50px_rgba(0,0,0,0.08)] max-w-xl w-full text-left relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 to-rose-600" />
              
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-display font-extrabold text-lg text-white">
                  {editingTech ? 'Modify Technology Asset' : 'Register Technology Module'}
                </h3>
                <button 
                  onClick={() => { setTechModalOpen(false); setEditingTech(null); }}
                  className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10/5 border border-transparent hover:border-slate-100 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveTech} className="space-y-4 font-sans text-xs">
                <div className="flex flex-col space-y-1">
                  <label className="font-bold text-white/50 uppercase text-[9px] font-mono">Module Name</label>
                  <input
                    type="text"
                    required
                    name="title"
                    defaultValue={editingTech?.title || ''}
                    placeholder="BMS Building Management System"
                    className="bg-white/10/5 border border-slate-200/60 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-rose-400 transition-all"
                  />
                </div>

                <div className="flex flex-col space-y-1">
                  <label className="font-bold text-white/50 uppercase text-[9px] font-mono">SVG Path Code</label>
                  <textarea
                    required
                    name="icon_svg"
                    rows={3}
                    defaultValue={editingTech?.icon_svg || ''}
                    placeholder="<path d='M12 2L2 7l10 5 10-5-10-5z'/>"
                    className="bg-white/10/5 border border-slate-200/60 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-rose-400 transition-all font-mono"
                  />
                </div>

                <div className="flex flex-col space-y-1">
                  <label className="font-bold text-white/50 uppercase text-[9px] font-mono">Description</label>
                  <textarea
                    required
                    name="description"
                    rows={4}
                    defaultValue={editingTech?.description || ''}
                    placeholder="Detailed structural telemetry information..."
                    className="bg-white/10/5 border border-slate-200/60 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-rose-400 transition-all font-sans"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-1">
                    <label className="font-bold text-white/50 uppercase text-[9px] font-mono">Sort Order</label>
                    <input
                      type="number"
                      required
                      name="display_order"
                      defaultValue={editingTech?.display_order || 0}
                      className="bg-white/10/5 border border-slate-200/60 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-rose-400 transition-all"
                    />
                  </div>

                  <div className="flex flex-col space-y-1">
                    <label className="font-bold text-white/50 uppercase text-[9px] font-mono">Status</label>
                    <select
                      name="is_active"
                      defaultValue={editingTech ? String(editingTech.is_active) : 'true'}
                      className="bg-white/10/5 border border-slate-200/60 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-rose-400 transition-all"
                    >
                      <option value="true">Active</option>
                      <option value="false">Hidden</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 mt-6">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => { setTechModalOpen(false); setEditingTech(null); }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="danger"
                  >
                    Save Technology
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* GLOBAL CONFIRMATION MODAL */}
      <AnimatePresence>
        {confirmDialog.isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white/10 border border-slate-100 p-6 rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] max-w-sm w-full text-center relative overflow-hidden"
            >
              <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-500">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="font-display font-extrabold text-lg text-white mb-2">
                {confirmDialog.title}
              </h3>
              <p className="text-white/60 text-sm mb-6">
                {confirmDialog.message}
              </p>
              <div className="flex justify-center gap-3">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setConfirmDialog(prev => ({ ...prev, isOpen: false }))}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="danger"
                  onClick={confirmDialog.onConfirm}
                >
                  Confirm
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CAREER MODAL */}
      <AnimatePresence>
        {careerModalOpen && editingCareer && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              className="bg-white p-8 rounded-[2rem] shadow-2xl max-w-2xl w-full relative overflow-y-auto max-h-[90vh] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']"
            >
              <button
                onClick={() => setCareerModalOpen(false)}
                className="absolute top-6 right-6 p-2 bg-slate-100 text-slate-500 rounded-xl hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-slate-800">{editingCareer.id ? "Edit Position" : "Create Position"}</h3>
                <p className="text-slate-500 mt-1">Fill in the details for this open position.</p>
              </div>

              <form onSubmit={handleSaveCareer} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Job Title</label>
                    <input
                      required
                      type="text"
                      value={editingCareer.title || ""}
                      onChange={(e) => setEditingCareer({ ...editingCareer, title: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-[#135A42] focus:ring-2 focus:ring-[#135A42]/20 transition-all outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Department</label>
                    <input
                      required
                      type="text"
                      value={editingCareer.department || ""}
                      onChange={(e) => setEditingCareer({ ...editingCareer, department: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-[#135A42] focus:ring-2 focus:ring-[#135A42]/20 transition-all outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Location</label>
                    <input
                      required
                      type="text"
                      value={editingCareer.location || ""}
                      onChange={(e) => setEditingCareer({ ...editingCareer, location: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-[#135A42] focus:ring-2 focus:ring-[#135A42]/20 transition-all outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Type</label>
                    <select
                      value={editingCareer.type || "Full-Time"}
                      onChange={(e) => setEditingCareer({ ...editingCareer, type: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-[#135A42] focus:ring-2 focus:ring-[#135A42]/20 transition-all outline-none appearance-none"
                    >
                      <option value="Full-Time">Full-Time</option>
                      <option value="Part-Time">Part-Time</option>
                      <option value="Contract">Contract</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Job Description</label>
                  <textarea
                    required
                    rows={4}
                    value={editingCareer.description || ""}
                    onChange={(e) => setEditingCareer({ ...editingCareer, description: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-[#135A42] focus:ring-2 focus:ring-[#135A42]/20 transition-all outline-none resize-none"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Requirements (JSON array format or comma separated)</label>
                  <textarea
                    rows={3}
                    placeholder='e.g. ["3+ years experience", "Strong React skills"]'
                    value={typeof editingCareer.requirements === 'string' ? editingCareer.requirements : JSON.stringify(editingCareer.requirements || [])}
                    onChange={(e) => {
                      try {
                        const parsed = JSON.parse(e.target.value);
                        setEditingCareer({ ...editingCareer, requirements: parsed });
                      } catch {
                        setEditingCareer({ ...editingCareer, requirements: e.target.value });
                      }
                    }}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-[#135A42] focus:ring-2 focus:ring-[#135A42]/20 transition-all outline-none resize-none font-mono text-sm"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Image</label>
                  <div className="flex items-center gap-4">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setCareerImageFile(e.target.files[0]);
                        }
                      }}
                      className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-[#135A42]/10 file:text-[#135A42] hover:file:bg-[#135A42]/20 outline-none"
                    />
                    {(careerImageFile || editingCareer.image_url) && (
                      <div className="text-xs text-slate-500 truncate max-w-[150px]">
                        {careerImageFile ? careerImageFile.name : editingCareer.image_url.split('/').pop()}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={editingCareer.is_active}
                        onChange={(e) => setEditingCareer({ ...editingCareer, is_active: e.target.checked })}
                        className="sr-only"
                      />
                      <div className={`block w-12 h-7 rounded-full transition-colors ${editingCareer.is_active ? 'bg-[#135A42]' : 'bg-slate-300'}`}></div>
                      <div className={`absolute left-1 top-1 bg-white w-5 h-5 rounded-full transition-transform ${editingCareer.is_active ? 'transform translate-x-5' : ''}`}></div>
                    </div>
                    <span className="font-bold text-slate-700 text-sm">Active (Visible to public)</span>
                  </label>
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setCareerModalOpen(false)}
                    className="px-6 py-3 font-bold text-slate-500 hover:bg-slate-100 rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-[#135A42] to-[#0b4833] text-white font-bold rounded-xl shadow-md shadow-[#135A42]/20 hover:shadow-lg transition-all"
                  >
                    Save Position
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* APPLICATION DETAIL MODAL */}
      <AnimatePresence>
        {applicationDetailOpen && selectedApplication && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              className="bg-white p-8 rounded-[2rem] shadow-2xl max-w-2xl w-full relative overflow-y-auto max-h-[90vh] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']"
            >
              <button
                onClick={() => setApplicationDetailOpen(false)}
                className="absolute top-6 right-6 p-2 bg-slate-100 text-slate-500 rounded-xl hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-slate-800">Application Details</h3>
                <p className="text-slate-500 mt-1">Submitted on {new Date(selectedApplication.created_at).toLocaleString()}</p>
              </div>

              <div className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">Applicant Name</div>
                      <div className="font-bold text-slate-800">{selectedApplication.full_name}</div>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">Position</div>
                      <div className="font-bold text-slate-800">{selectedApplication.role_title || `Role #${selectedApplication.career_id}`}</div>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">Email Address</div>
                      <div className="text-slate-700">
                        <a href={`mailto:${selectedApplication.email}`} className="text-[#135A42] hover:underline">
                          {selectedApplication.email}
                        </a>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">Phone Number</div>
                      <div className="text-slate-700">
                        {selectedApplication.phone ? (
                          <a href={`tel:${selectedApplication.phone}`} className="text-[#135A42] hover:underline">
                            {selectedApplication.phone}
                          </a>
                        ) : "N/A"}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-6">
                  {selectedApplication.resume_path && (
                    <div className="flex-1">
                      <div className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Resume / CV</div>
                      <a
                        href={selectedApplication.resume_path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-full gap-2 px-5 py-3 bg-[#135A42]/10 text-[#135A42] rounded-xl font-bold hover:bg-[#135A42]/20 transition-colors"
                      >
                        <Briefcase className="w-5 h-5" />
                        View Document
                      </a>
                    </div>
                  )}

                  <div className="flex-1">
                    <div className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Update Status</div>
                    <select
                      value={tempApplicationStatus}
                      onChange={(e) => setTempApplicationStatus(e.target.value)}
                      className="w-full px-5 py-3 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl font-bold focus:ring-2 focus:ring-[#135A42] focus:border-transparent outline-none transition-all"
                    >
                      <option value="pending">Pending</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="shortlisted">Shortlisted</option>
                      <option value="rejected">Rejected</option>
                      <option value="hired">Hired</option>
                    </select>
                  </div>
                </div>

                {selectedApplication.cover_letter && (
                  <div>
                    <div className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Cover Letter / Message</div>
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 text-slate-700 whitespace-pre-wrap text-sm leading-relaxed">
                      {selectedApplication.cover_letter}
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-center pt-6 border-t border-slate-100">
                  <button
                    onClick={() => handleDeleteApplication(selectedApplication.id)}
                    className="flex items-center gap-2 px-4 py-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors font-bold text-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Application
                  </button>
                  
                  <button
                    onClick={() => handleUpdateApplicationStatus(selectedApplication.id, tempApplicationStatus)}
                    className="flex items-center gap-2 px-6 py-2.5 bg-[#135A42] hover:bg-[#0b4833] text-white rounded-xl transition-colors font-bold text-sm shadow-lg shadow-[#135A42]/20"
                  >
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PROFILE SETTINGS MODAL */}
      <AnimatePresence>
        {isProfileModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              className="bg-gradient-to-br from-[#135A42] via-[#0b4833] to-[#111b21] border border-gold/20 p-8 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] max-w-md w-full relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
              <div className="flex items-center justify-between mb-6 relative z-10">
                <h3 className="font-display font-extrabold text-xl text-white">
                  Account Settings
                </h3>
                <button 
                  onClick={() => setIsProfileModalOpen(false)}
                  className="p-1.5 rounded-xl text-white/50 hover:text-white hover:bg-white/10 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex bg-black/30 p-1.5 rounded-2xl mb-6 border border-white/5 relative z-10 shadow-inner">
                <button
                  onClick={() => setProfileTab("info")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold rounded-xl transition-all ${profileTab === "info" ? "bg-gold text-slate-900 shadow-sm" : "text-white/60 hover:text-white"}`}
                >
                  <User className="w-4 h-4" />
                  Personal Info
                </button>
                <button
                  onClick={() => setProfileTab("security")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold rounded-xl transition-all ${profileTab === "security" ? "bg-gold text-slate-900 shadow-sm" : "text-white/60 hover:text-white"}`}
                >
                  <Shield className="w-4 h-4" />
                  Security
                </button>
              </div>

              {profileTab === "info" ? (
                <form onSubmit={handleUpdateProfile} className="space-y-5 relative z-10">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-white/60 uppercase tracking-widest font-mono">Full Name</label>
                    <input
                      type="text"
                      required
                      value={profileFormData.full_name}
                      onChange={(e) => setProfileFormData(prev => ({ ...prev, full_name: e.target.value }))}
                      className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm text-white font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-white/30"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-white/60 uppercase tracking-widest font-mono">Email Address</label>
                    <input
                      type="email"
                      required
                      value={profileFormData.email}
                      onChange={(e) => setProfileFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm text-white font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-white/30"
                    />
                  </div>
                  <div className="pt-2">
                    <button type="submit" className="w-full py-3.5 bg-gold hover:bg-gold/90 text-slate-900 rounded-xl font-bold uppercase tracking-wider text-xs transition-colors shadow-lg shadow-gold/20">
                      Save Changes
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleChangePassword} className="space-y-5 relative z-10">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-white/60 uppercase tracking-widest font-mono">Current Password</label>
                    <input
                      type="password"
                      required
                      value={passwordFormData.current_password}
                      onChange={(e) => setPasswordFormData(prev => ({ ...prev, current_password: e.target.value }))}
                      className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm text-white font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-white/30"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-white/60 uppercase tracking-widest font-mono">New Password</label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={passwordFormData.new_password}
                      onChange={(e) => setPasswordFormData(prev => ({ ...prev, new_password: e.target.value }))}
                      className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm text-white font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-white/30"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-white/60 uppercase tracking-widest font-mono">Confirm New Password</label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={passwordFormData.confirm_password}
                      onChange={(e) => setPasswordFormData(prev => ({ ...prev, confirm_password: e.target.value }))}
                      className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm text-white font-medium focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/20 transition-all placeholder-white/30"
                    />
                  </div>
                  <div className="pt-2">
                    <button type="submit" className="w-full py-3.5 bg-gold hover:bg-gold/90 text-slate-900 rounded-xl font-bold uppercase tracking-wider text-xs transition-colors shadow-lg shadow-gold/20">
                      Update Password
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MOBILE FLOATING NAVIGATION BAR */}
      <div className="md:hidden fixed bottom-6 left-4 right-4 z-[60]">
        <div className="bg-white/80 backdrop-blur-xl border border-white/60 shadow-[0_10px_40px_rgba(0,0,0,0.1)] rounded-3xl p-2 flex items-center justify-between">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`flex flex-col items-center justify-center w-14 h-12 rounded-2xl transition-all ${activeTab === "dashboard" && !isProfileModalOpen ? "bg-gradient-to-br from-[#135A42] to-[#0b4833] text-white shadow-md shadow-[#135A42]/20" : "text-slate-500 hover:bg-slate-100/50"}`}
          >
            <Home className="w-5 h-5 mb-0.5" />
            <span className="text-[9px] font-bold">Home</span>
          </button>
          
          <button
            onClick={() => setActiveTab("projects")}
            className={`flex flex-col items-center justify-center w-14 h-12 rounded-2xl transition-all ${activeTab === "projects" && !isProfileModalOpen ? "bg-gradient-to-br from-[#135A42] to-[#0b4833] text-white shadow-md shadow-[#135A42]/20" : "text-slate-500 hover:bg-slate-100/50"}`}
          >
            <Building2 className="w-5 h-5 mb-0.5" />
            <span className="text-[9px] font-bold">Projects</span>
          </button>

          <button
            onClick={() => setActiveTab("messages")}
            className={`flex flex-col items-center justify-center w-14 h-12 rounded-2xl transition-all ${activeTab === "messages" && !isProfileModalOpen ? "bg-gradient-to-br from-[#135A42] to-[#0b4833] text-white shadow-md shadow-[#135A42]/20" : "text-slate-500 hover:bg-slate-100/50"}`}
          >
            <MessageSquare className="w-5 h-5 mb-0.5" />
            <span className="text-[9px] font-bold">Messages</span>
          </button>

          <button
            onClick={() => setActiveTab("careers")}
            className={`flex flex-col items-center justify-center w-14 h-12 rounded-2xl transition-all ${activeTab === "careers" && !isProfileModalOpen ? "bg-gradient-to-br from-[#135A42] to-[#0b4833] text-white shadow-md shadow-[#135A42]/20" : "text-slate-500 hover:bg-slate-100/50"}`}
          >
            <Briefcase className="w-5 h-5 mb-0.5" />
            <span className="text-[9px] font-bold">Careers</span>
          </button>

          {user?.role === "super_admin" && (
            <button
              onClick={() => setActiveTab("settings")}
              className={`flex flex-col items-center justify-center w-14 h-12 rounded-2xl transition-all ${activeTab === "settings" && !isProfileModalOpen ? "bg-gradient-to-br from-[#135A42] to-[#0b4833] text-white shadow-md shadow-[#135A42]/20" : "text-slate-500 hover:bg-slate-100/50"}`}
            >
              <SettingsIcon className="w-5 h-5 mb-0.5" />
              <span className="text-[9px] font-bold">Settings</span>
            </button>
          )}

          <button
            onClick={() => setIsProfileModalOpen(true)}
            className={`flex flex-col items-center justify-center w-14 h-12 rounded-2xl transition-all ${isProfileModalOpen ? "bg-gradient-to-br from-[#135A42] to-[#0b4833] text-white shadow-md shadow-[#135A42]/20" : "text-slate-500 hover:bg-slate-100/50"}`}
          >
            <User className="w-5 h-5 mb-0.5" />
            <span className="text-[9px] font-bold">Profile</span>
          </button>
        </div>
      </div>

    </main>
  );
}
{/* 2. PROJECTS TAB VIEW */}undefined