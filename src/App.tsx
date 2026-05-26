import React, { useState, useMemo, useEffect } from 'react';
import { 
  EventModel, 
  OrganizerModel, 
  ActivityModel, 
  TicketTier 
} from './types';
import { 
  CURRENT_MODERATOR, 
  INITIAL_EVENTS, 
  INITIAL_ORGANIZERS, 
  INITIAL_ACTIVITIES, 
  MOCK_VENUES, 
  MOCK_NOTIFICATIONS 
} from './data';

export default function App() {
  // Current active main view: 'dashboard' | 'events' | 'organizers' | 'profile'
  const [activeTab, setActiveTab] = useState<'dashboard' | 'events' | 'organizers' | 'profile'>('events');
  
  // Detail mode
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [selectedOrganizerId, setSelectedOrganizerId] = useState<string | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  
  // Core dynamic states
  const [events, setEvents] = useState<EventModel[]>(INITIAL_EVENTS);
  const [organizers, setOrganizers] = useState<OrganizerModel[]>(INITIAL_ORGANIZERS);
  const [activities, setActivities] = useState<ActivityModel[]>(INITIAL_ACTIVITIES);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  
  // Search and Filter states
  const [eventSearchTerm, setEventSearchTerm] = useState('');
  const [organizerSearchTerm, setOrganizerSearchTerm] = useState('');
  const [rejectReason, setRejectReason] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All Statuses' | 'Pending' | 'Approved' | 'Rejected'>('All Statuses');
  const [organizerStatusFilter, setOrganizerStatusFilter] = useState<'All Statuses' | 'Pending' | 'Approved' | 'Rejected'>('All Statuses');
  const [currentPage, setCurrentPage] = useState(1);
  const [currentOrgPage, setCurrentOrgPage] = useState(1);
  const itemsPerPage = 4;
  const orgsPerPage = 5;

  // Custom Interactivity elements
  const [showNotificationsPanel, setShowNotificationsPanel] = useState(false);
  const [showModeratorDropdown, setShowModeratorDropdown] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  
  // Simulator modal standard states
  const [isSimulateModalOpen, setIsSimulateModalOpen] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventOrganizer, setNewEventOrganizer] = useState('');
  const [newEventCategory, setNewEventCategory] = useState('Live Music');
  const [newEventVenue, setNewEventVenue] = useState('Cyber Docklands');
  const [newEventCapacity, setNewEventCapacity] = useState('2,500');
  const [newEventPrice, setNewEventPrice] = useState('65');

  // Control state for settings
  const [autoModerator, setAutoModerator] = useState(false);
  const [notifyThreshold, setNotifyThreshold] = useState(80);
  const [moderatorProfile, setModeratorProfile] = useState(CURRENT_MODERATOR);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isMyProfileModalOpen, setIsMyProfileModalOpen] = useState(false);

  // My Profile edit fields
  const [profileName, setProfileName] = useState(CURRENT_MODERATOR.name);
  const [profileEmail, setProfileEmail] = useState(CURRENT_MODERATOR.email || 'alice@eventhub.local');
  const [profileRole, setProfileRole] = useState(CURRENT_MODERATOR.role);
  const [profileAvatar, setProfileAvatar] = useState(CURRENT_MODERATOR.avatarUrl);
  const [profileFullName, setProfileFullName] = useState(CURRENT_MODERATOR.fullName);
  const [profileDob, setProfileDob] = useState(CURRENT_MODERATOR.dob);
  const [profilePhone, setProfilePhone] = useState(CURRENT_MODERATOR.phone);
  const [profileSubView, setProfileSubView] = useState<'view' | 'edit' | 'password'>('view');

  // Password fields
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Auto clear toast helper
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Utility to fire beautiful feedback toasts
  const fireToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
  };

  // Derive counts dynamically for both dashboards
  const counts = useMemo(() => {
    const pending = events.filter(e => e.status === 'PENDING').length;
    // We add dynamic state offset to the base dashboard quantities
    const approvedCount = events.filter(e => e.status === 'APPROVED').length;
    const rejectedCount = events.filter(e => e.status === 'REJECTED').length;
    
    // Base figures matching high fidelity:
    // Awaiting Review default is 24, we add delta from initial pending
    const deltaPending = pending - INITIAL_EVENTS.filter(e => e.status === 'PENDING').length;
    const awaitingReview = Math.max(0, 24 + deltaPending);

    // Approved Today default: 158
    const deltaApproved = approvedCount - INITIAL_EVENTS.filter(e => e.status === 'APPROVED').length;
    const approvedToday = Math.max(0, 158 + deltaApproved);

    // Rejected Today default is 12
    const deltaRejected = rejectedCount - INITIAL_EVENTS.filter(e => e.status === 'REJECTED').length;
    const rejectedToday = Math.max(0, 12 + deltaRejected);

    // Active Events default is 1402
    const activeEvents = Math.max(0, 1402 + deltaApproved);

    // Pending organizers
    const pendingOrganizers = organizers.filter(o => o.status === 'PENDING').length;
    const activeOrgCount = organizers.filter(o => o.status === 'APPROVED').length;

    return {
      awaitingReview,
      approvedToday,
      rejectedToday,
      activeEvents,
      totalPendingEvents: 142 + deltaPending,
      totalOrganizers: 2840 + (organizers.length - INITIAL_ORGANIZERS.length),
      approvedEvents: 864 + deltaApproved,
      activeOrganizers: 512 + (activeOrgCount - INITIAL_ORGANIZERS.filter(o => o.status === 'APPROVED').length)
    };
  }, [events, organizers]);

  // Handle Approve Event action on detail page
  const handleApproveEvent = (eventId: string) => {
    const targetEvent = events.find(e => e.id === eventId);
    if (!targetEvent) return;

    setEvents(prev => prev.map(e => {
      if (e.id === eventId) {
        return { 
          ...e, 
          status: 'APPROVED',
          moderatedAt: new Date().toLocaleTimeString(),
          moderatorName: moderatorProfile.name
        };
      }
      return e;
    }));

    // Add activity log
    const newActivity: ActivityModel = {
      id: `ACT-${Date.now()}`,
      title: targetEvent.title,
      details: `Approved manually by ${moderatorProfile.name}`,
      timeAgo: 'Just now',
      status: 'APPROVED',
      imageUrl: targetEvent.imageUrl
    };
    setActivities([newActivity, ...activities]);

    // Add dynamic notification
    const newNotif = {
      id: Date.now(),
      msg: `Event "${targetEvent.title}" has been APPROVED. Active capacity: ${targetEvent.venueMaxCapacity}.`,
      timeAgo: 'Just now',
      unread: true
    };
    setNotifications([newNotif, ...notifications]);

    fireToast(`Successfully APPROVED: "${targetEvent.title}"`, 'success');
    setSelectedEventId(null); // Go back to list mode
  };

  // Handle Reject Event action on detail page
  const handleRejectEvent = (eventId: string) => {
    const targetEvent = events.find(e => e.id === eventId);
    if (!targetEvent) return;

    if (!rejectReason.trim()) {
      fireToast("Please enter a 'Reason for reject' before rejecting!", "error");
      return;
    }

    setEvents(prev => prev.map(e => {
      if (e.id === eventId) {
        return { 
          ...e, 
          status: 'REJECTED',
          moderatedAt: new Date().toLocaleTimeString(),
          moderatorName: moderatorProfile.name,
          rejectionReason: rejectReason.trim()
        };
      }
      return e;
    }));

    // Add activity log
    const newActivity: ActivityModel = {
      id: `ACT-${Date.now()}`,
      title: targetEvent.title,
      details: `Rejected manually by ${moderatorProfile.name} - Reason: ${rejectReason.trim()}`,
      timeAgo: 'Just now',
      status: 'REJECTED',
      imageUrl: targetEvent.imageUrl
    };
    setActivities([newActivity, ...activities]);

    // Add notification
    const newNotif = {
      id: Date.now(),
      msg: `Event "${targetEvent.title}" was REJECTED: ${rejectReason.trim()}`,
      timeAgo: 'Just now',
      unread: true
    };
    setNotifications([newNotif, ...notifications]);

    fireToast(`Successfully REJECTED: "${targetEvent.title}"`, 'error');
    setSelectedEventId(null); // Go back to list mode
  };

  // Handle quick auto approve organizer queue on dashboard
  const handleApproveOrganizer = (orgId: string) => {
    const targetOrg = organizers.find(o => o.id === orgId);
    if (!targetOrg) return;

    setOrganizers(prev => prev.map(o => {
      if (o.id === orgId) {
        return { ...o, status: 'APPROVED' };
      }
      return o;
    }));

    // Add notification
    const newNotif = {
      id: Date.now(),
      msg: `Organizer "${targetOrg.name}" has been vetted and APPROVED.`,
      timeAgo: 'Just now',
      unread: true
    };
    setNotifications([newNotif, ...notifications]);

    fireToast(`Approved credentials for "${targetOrg.name}"!`);
  };

  // Handle reject organizer credentials (Requirement 2 helper)
  const handleRejectOrganizer = (orgId: string) => {
    const targetOrg = organizers.find(o => o.id === orgId);
    if (!targetOrg) return;

    if (!rejectReason.trim()) {
      fireToast("Please enter a 'Reason for reject' before rejecting!", "error");
      return;
    }

    setOrganizers(prev => prev.map(o => {
      if (o.id === orgId) {
        return { 
          ...o, 
          status: 'REJECTED',
          rejectionReason: rejectReason.trim()
        };
      }
      return o;
    }));

    // Add notification
    const newNotif = {
      id: Date.now(),
      msg: `Organizer "${targetOrg.name}" was REJECTED: ${rejectReason.trim()}`,
      timeAgo: 'Just now',
      unread: true
    };
    setNotifications([newNotif, ...notifications]);

    fireToast(`Rejected credentials for "${targetOrg.name}"!`, 'error');
  };

  // Global Refresh Action - returns state to starting values or adds simulated noise
  const handleGlobalRefresh = () => {
    // Add simulation factor: randomize one pending event if wanted, or reset
    fireToast("Refreshed real-time nocturnal circuit feed!", "info");
    // Simulate updating active status counter
    const r = Math.random();
    if (r > 0.5) {
      // Simulate adding a random pending notification
      const mockSubmissionTitles = [
        "Hyperdrive Cyber Synth Night", 
        "Techno Greenhouse Underground", 
        "Holographic Symphony Soundclash",
        "Apex Neon Rave Party"
      ];
      const randomTitle = mockSubmissionTitles[Math.floor(Math.random() * mockSubmissionTitles.length)];
      const randomId = `#EV-${Math.floor(1000 + Math.random() * 9000)}`;
      
      const simulatedInbound: EventModel = {
        id: randomId,
        title: randomTitle,
        organizer: "Pulse Tokyo Dev Team",
        startTime: "21:00",
        dateFormatted: "Dec 10, 2026",
        status: 'PENDING',
        category: 'Club Event',
        interestedCount: '1.5k',
        detailDescription: 'Simulated realtime inbound monitoring submission package for the midnight cyber circuit.',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpbLRQrv1gzbWpLllOJIlA7iRqx0Cy_23Dly7k7hWGeBrMZpmfGccdGLnwvMjbNo6_eOAGXl00TJXWdp9vwk6qnUyPorKMi5yh5ASFDM4A3e7DUPuSyRZl6XrJjiOZfEq23kWpMPCLBfuxkl_cMv1yrs5r9tUuUXAsikxIJviFSTg_jx_DdQENcEUFpG-oe1hyA_PiJYw15iW2o2hEkzuSYqrxCBDRRLVo1dh0CbiTM4S54CRuALGf67GaY1RSkZlDRhnsNyozlAs',
        doorsOpen: '20:00',
        duration: '6 Hours',
        venueName: 'Cyber Docklands',
        venueAddress: '404 Neon Blvd, District 9, Metropolis',
        venueMaxCapacity: '5,000 Persons',
        venueMapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M',
        tickets: [{ tierName: 'VIP', description: 'Early Entry', price: 99, leftCount: '30 Left' }]
      };

      setEvents(prev => [simulatedInbound, ...prev]);
      
      const newNotif = {
        id: Date.now(),
        msg: `Incoming Event Submission Alert: "${randomTitle}" (${randomId}) submitted.`,
        timeAgo: 'Just now',
        unread: true
      };
      setNotifications([newNotif, ...notifications]);
      fireToast(`Inbound signal: Simulated auto-received "${randomTitle}"!`, 'info');
    }
  };

  // Simulator Modal Submission
  const handleSimulateInboundSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle.trim() || !newEventOrganizer.trim()) {
      fireToast("Please enter title and organizer name", "error");
      return;
    }

    const assignedId = `#EV-${Math.floor(1040 + Math.random() * 8900)}`;
    const freshMock: EventModel = {
      id: assignedId,
      title: newEventTitle,
      organizer: newEventOrganizer,
      startTime: '21:30',
      dateFormatted: 'Nov 30, 2026',
      status: 'PENDING',
      category: newEventCategory,
      interestedCount: '800 Interested',
      detailDescription: `This is a brand new simulated event submitted for moderation review. Fully vetted credentials in category "${newEventCategory}". Proposed Capacity: ${newEventCapacity} Guests with standard tickets starting at $${newEventPrice}.`,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUaAxu7oyMkLbu-DydF8DebK-vMPVKfepytE3QxLjguKcTxEnQaQqj90szLOFPF0fabuexUbi_6TBvTvUxlAb8d2_VmoEtIu2Qi3DxNBv-0taeKE3tRt6BbLHocuNEz4iQkGKRz3PLrRPmChUc2OTzkMhB5_zFNAvtrQD2dvAfegIn4VrJDCe55CC6tw8CxYciO_cpeExMZy2pKVNLhjD9SP4wywUqEtqpJYEjby9Ai5FVQHehZuob7eLkfWxem8syKKg8Cpazt4s',
      doorsOpen: '20:30',
      duration: '7 Hours',
      venueName: newEventVenue,
      venueAddress: 'Proposed Metropol Station Core, District 1',
      venueMaxCapacity: `${newEventCapacity} Persons`,
      venueMapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M',
      tickets: [
        {
          tierName: 'GENERAL RESERVED',
          description: 'Access to main floors',
          price: parseFloat(newEventPrice) || 45,
          leftCount: 'Unlimited'
        }
      ]
    };

    setEvents([freshMock, ...events]);
    
    // Log as activity
    const newActivity: ActivityModel = {
      id: `ACT-${Date.now()}`,
      title: newEventTitle,
      details: `Live Inbound Simulator Submission`,
      timeAgo: 'Just now',
      status: 'PENDING',
      imageUrl: freshMock.imageUrl
    };
    setActivities([newActivity, ...activities]);

    // Send notification
    setNotifications([{
      id: Date.now(),
      msg: `New event submission: "${newEventTitle}" by ${newEventOrganizer} awaiting approval.`,
      timeAgo: 'Just now',
      unread: true
    }, ...notifications]);

    setIsSimulateModalOpen(false);
    setNewEventTitle('');
    setNewEventOrganizer('');
    fireToast(`Event "${newEventTitle}" successfully added with PENDING status!`, 'success');
  };

  // Perform search & filter computations
  const filteredEvents = useMemo(() => {
    return events.filter(e => {
      // Local Search
      const text = `${e.id} ${e.title} ${e.organizer} ${e.category} ${e.venueName}`.toLowerCase();
      const matchSearch = text.includes(eventSearchTerm.toLowerCase());
      
      // Status dropdown Filter
      let matchStatus = true;
      if (statusFilter !== 'All Statuses') {
        matchStatus = e.status === statusFilter.toUpperCase();
      }
      
      return matchSearch && matchStatus;
    });
  }, [events, eventSearchTerm, statusFilter]);

  // Perform search & filter computations for organizers (Requirement 6)
  const filteredOrganizers = useMemo(() => {
    return organizers.filter(o => {
      // Local Search
      const text = `${o.id} ${o.name} ${o.email} ${o.tier}`.toLowerCase();
      const matchSearch = text.includes(organizerSearchTerm.toLowerCase());
      
      // Status dropdown Filter
      let matchStatus = true;
      if (organizerStatusFilter !== 'All Statuses') {
        matchStatus = o.status === organizerStatusFilter.toUpperCase();
      }
      
      return matchSearch && matchStatus;
    });
  }, [organizers, organizerSearchTerm, organizerStatusFilter]);

  // Handle dynamic pagination limits for organizers
  const paginatedOrganizers = useMemo(() => {
    const startIndex = (currentOrgPage - 1) * orgsPerPage;
    return filteredOrganizers.slice(startIndex, startIndex + orgsPerPage);
  }, [filteredOrganizers, currentOrgPage]);

  const totalOrgPages = Math.max(1, Math.ceil(filteredOrganizers.length / orgsPerPage));

  // Handle dynamic pagination limits
  const paginatedEvents = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredEvents.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredEvents, currentPage]);

  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / itemsPerPage));

  // Auto reset page when search filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [eventSearchTerm, statusFilter]);

  useEffect(() => {
    setCurrentOrgPage(1);
  }, [organizerSearchTerm, organizerStatusFilter]);

  useEffect(() => {
    setRejectReason('');
  }, [selectedEventId, selectedOrganizerId]);

  // Simulated logout resetting state (Requirement 4)
  const handleLogout = () => {
    setSelectedEventId(null);
    setSelectedOrganizerId(null);
    setActiveTab('events');
    fireToast("Logged out successfully! Dynamic states reset.", "success");
  };

  // Save Moderator Profile from My Profile Modal/SubView
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileFullName.trim() || !profileEmail.trim()) {
      fireToast("Full Name and Email are required!", "error");
      return;
    }
    setModeratorProfile(prev => ({
      ...prev,
      fullName: profileFullName,
      dob: profileDob,
      email: profileEmail,
      phone: profilePhone,
      name: profileName || prev.name,
      avatarUrl: profileAvatar || prev.avatarUrl
    }));
    setProfileSubView('view');
    setIsMyProfileModalOpen(false);
    fireToast("Profile dossier updated successfully!", "success");
  };

  // Change Password Handler
  const handleChangePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      fireToast("Please enter your current password!", "error");
      return;
    }
    if (newPassword.length < 8) {
      fireToast("New password must be at least 8 characters!", "error");
      return;
    }
    if (newPassword !== confirmPassword) {
      fireToast("Confirmed password does not match new password!", "error");
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setProfileSubView('view');
    fireToast("System password was updated successfully!", "success");
  };

  // Retrieve current active event detailed object
  const activeEventDetail = useMemo(() => {
    if (!selectedEventId) return null;
    return events.find(e => e.id === selectedEventId) || null;
  }, [selectedEventId, events]);

  if (isLocked) {
    return (
      <div className="bg-background text-on-surface font-sans min-h-screen flex items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-variant/35 via-background to-background text-[14px]">
        <div className="glass-panel rounded-2xl p-8 max-w-sm w-full border border-primary/25 bg-surface-container-high/95 shadow-[0_0_50px_rgba(251,171,255,0.15)] text-center space-y-6">
          <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary shadow-[0_0_24px_rgba(251,171,255,0.2)] border border-primary/20 animate-pulse">
            <span className="material-symbols-outlined text-3xl">fingerprint</span>
          </div>
          
          <div className="space-y-1">
            <h2 className="text-xl font-headline font-semibold uppercase tracking-wider text-on-surface">Session Terminated</h2>
            <p className="text-[10px] text-primary uppercase tracking-widest font-bold">EventHub Terminal Lockout</p>
          </div>

          <p className="text-xs text-on-surface-variant leading-relaxed">
            Your live moderator session has been disconnected. Click below to re-authenticate and restore nocturnal command controls.
          </p>

          <div className="pt-2">
            <button 
              onClick={() => {
                setIsLocked(false);
                fireToast("Portal access re-authenticated successfully!", "success");
              }}
              className="w-full py-3 bg-primary text-on-primary hover:brightness-110 font-bold rounded-xl active:scale-95 transition-all duration-200 uppercase tracking-wider shadow-lg shadow-primary/25 rotate-glow cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">vpn_key</span>
              Unlock Command Center
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background text-on-surface font-sans selection:bg-primary/30 min-h-screen text-[14px]">
      
      {/* Toast Notification HUD */}
      {toast && (
        <div id="toast-notif" className="fixed top-20 right-6 z-50 animate-toast max-w-sm rounded-lg glass-panel p-4 shadow-2xl flex items-start gap-3 border border-primary/20 bg-surface-container-high/90">
          <span className={`material-symbols-outlined text-xl shrink-0 ${
            toast.type === 'success' ? 'text-emerald-400' : toast.type === 'error' ? 'text-rose-400' : 'text-primary'
          }`}>
            {toast.type === 'success' ? 'check_circle' : toast.type === 'error' ? 'report' : 'info'}
          </span>
          <div>
            <p className="font-semibold text-xs text-on-surface uppercase tracking-wider">System Alert</p>
            <p className="text-on-surface-variant text-sm mt-0.5 leading-snug">{toast.message}</p>
          </div>
          <button onClick={() => setToast(null)} className="text-on-surface-variant hover:text-white shrink-0 ml-auto">
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
      )}

      {/* SideNavBar */}
      <aside className="fixed left-0 top-0 h-screen w-64 border-r border-outline-variant/15 bg-surface/90 backdrop-blur-xl shadow-[4px_0_24px_rgba(0,0,0,0.6)] z-50 flex flex-col p-6">
        <div className="mb-10 px-2 cursor-pointer" onClick={() => { setActiveTab('dashboard'); setSelectedEventId(null); }}>
          <h1 className="font-headline-lg text-3xl font-extrabold bg-gradient-to-r from-primary to-tertiary bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(251,171,255,0.45)] uppercase tracking-wider">
            EventHub
          </h1>
          <p className="font-body-md text-xs tracking-widest text-on-surface-variant/75 uppercase font-semibold">Moderator Portal</p>
        </div>

        <nav className="flex-1 space-y-1">
          {/* Dashboard Tab */}
          <button 
            id="tab-dashboard"
            onClick={() => { setActiveTab('dashboard'); setSelectedEventId(null); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
              activeTab === 'dashboard' && !selectedEventId
                ? 'text-primary bg-primary/10 shadow-[0_0_12px_rgba(251,171,255,0.15)] font-semibold border-l-4 border-primary' 
                : 'text-on-surface-variant hover:bg-white/5 hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-md">dashboard</span>
            <span>Dashboard</span>
          </button>

          {/* Event Management Tab */}
          <button 
            id="tab-events"
            onClick={() => { setActiveTab('events'); setSelectedEventId(null); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
              (activeTab === 'events' || selectedEventId)
                ? 'text-primary bg-primary/10 shadow-[0_0_12px_rgba(251,171,255,0.15)] font-semibold border-l-4 border-primary' 
                : 'text-on-surface-variant hover:bg-white/5 hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-md">calendar_today</span>
            <span>Event Management</span>
          </button>

          {/* Organizer Approvals Tab */}
          <button 
            id="tab-organizers"
            onClick={() => { setActiveTab('organizers'); setSelectedEventId(null); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
              activeTab === 'organizers'
                ? 'text-primary bg-primary/10 shadow-[0_0_12px_rgba(251,171,255,0.15)] font-semibold border-l-4 border-primary' 
                : 'text-on-surface-variant hover:bg-white/5 hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-md">verified_user</span>
            <span>Organizer Approvals</span>
          </button>

          {/* Profile Tab */}
          <button 
            id="tab-profile"
            onClick={() => { setActiveTab('profile'); setSelectedEventId(null); setSelectedOrganizerId(null); setProfileSubView('view'); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
              activeTab === 'profile'
                ? 'text-primary bg-primary/10 shadow-[0_0_12px_rgba(251,171,255,0.15)] font-semibold border-l-4 border-primary' 
                : 'text-on-surface-variant hover:bg-white/5 hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-md">person</span>
            <span>Profile</span>
          </button>
        </nav>

        {/* Footer Actions */}
        <div className="mt-auto pt-6 border-t border-outline-variant/10 space-y-1">
          {/* Logout button */}
          <button 
            id="btn-logout"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-rose-400 hover:bg-rose-500/10 transition-all duration-200"
          >
            <span className="material-symbols-outlined text-md">logout</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* TopAppBar */}
      <header className="fixed top-0 right-0 h-16 border-b border-outline-variant/15 bg-surface/85 backdrop-blur-xl shadow-md z-40 flex items-center justify-between px-8 w-[calc(100%-16rem)] ml-64">
        {/* Brand Control Label */}
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-widest text-primary font-bold">EventHub Control Center</span>
        </div>

        {/* Action Widgets and Profile */}
        <div className="flex items-center gap-5">
          
          {/* Interactive Bell Notifications Dropdown Component */}
          <div className="relative">
            <button 
              id="btn-bell"
              onClick={() => setShowNotificationsPanel(!showNotificationsPanel)} 
              className="hover:bg-white/5 rounded-full p-2 transition-colors relative group"
            >
              <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors text-lg">notifications</span>
              {notifications.some(n => n.unread) && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full border border-surface"></span>
              )}
            </button>

            {/* Notifications Dropdown Panel Overlay */}
            {showNotificationsPanel && (
              <div id="notifications-panel" className="absolute right-0 mt-3 w-80 rounded-xl glass-panel bg-surface-container-high/95 p-4 shadow-2xl z-50 animate-slide-in border border-primary/10">
                <div className="flex items-center justify-between border-b border-outline-variant/20 pb-2 mb-2">
                  <h4 className="font-semibold text-xs uppercase tracking-wider text-primary">Inbound Alerts</h4>
                  <button 
                    onClick={() => {
                      setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
                      fireToast("Marked all alerts as read");
                    }} 
                    className="text-[10px] text-on-surface-variant hover:text-white transition-colors uppercase font-bold"
                  >
                    Clear Badges
                  </button>
                </div>
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {notifications.map((item) => (
                    <div key={item.id} className="text-xs pb-2 border-b border-outline-variant/10 last:border-0">
                      <div className="flex justify-between items-start">
                        <p className={`font-medium ${item.unread ? 'text-on-surface font-semibold' : 'text-on-surface-variant'}`}>
                          {item.msg}
                        </p>
                        {item.unread && <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0 ml-1 mt-1"></span>}
                      </div>
                      <span className="text-[10px] text-on-surface-variant/70 block mt-1">{item.timeAgo}</span>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => setShowNotificationsPanel(false)}
                  className="w-full text-center text-xs text-on-surface-variant hover:text-white border-t border-outline-variant/10 pt-2 mt-2 font-medium"
                >
                  Close Window
                </button>
              </div>
            )}
          </div>

        </div>
      </header>

      {/* Main Content Layout Container */}
      <main className="ml-64 mt-16 p-8 min-h-[calc(100vh-4rem)]">
        
        {/* Render Event Details View if selectedEventId is defined */}
        {selectedEventId ? (
          <div className="animate-fade-in">
            {activeEventDetail ? (
              <div id="event-detail-container" className="space-y-6">
                
                {/* Navigation Breadcrumbs & Top Section */}
                <div className="mb-6 flex flex-col gap-2">
                  <button 
                    id="btn-back-to-list"
                    onClick={() => setSelectedEventId(null)} 
                    className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors group mb-2 text-xs uppercase tracking-widest font-bold"
                  >
                    <span className="material-symbols-outlined text-sm transition-transform group-hover:-translate-x-1">arrow_back</span>
                    <span>Back to list</span>
                  </button>
                  
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold text-primary mr-1 uppercase tracking-widest">EVENT REVIEW PANEL</span>
                      <h2 id="detail-title" className="font-headline-lg text-3xl font-bold text-on-surface">{activeEventDetail.title}</h2>
                    </div>
                    
                    <div className="flex gap-3">
                      {activeEventDetail.status === 'PENDING' && (
                        <span id="detail-status-badge" className="px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-500 font-semibold border border-amber-500/20 flex items-center gap-2 text-xs tracking-wider uppercase">
                          <span className="material-symbols-outlined text-sm animate-pulse">pending_actions</span>
                          PENDING APPROVAL
                        </span>
                      )}
                      {activeEventDetail.status === 'APPROVED' && (
                        <span id="detail-status-badge" className="px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20 flex items-center gap-2 text-xs tracking-wider uppercase">
                          <span className="material-symbols-outlined text-sm">check_circle</span>
                          APPROVED
                        </span>
                      )}
                      {activeEventDetail.status === 'REJECTED' && (
                        <span id="detail-status-badge" className="px-4 py-1.5 rounded-full bg-rose-500/10 text-rose-400 font-semibold border border-rose-500/20 flex items-center gap-2 text-xs tracking-wider uppercase">
                          <span className="material-symbols-outlined text-sm">cancel</span>
                          REJECTED STATUS
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bento Grid Layout */}
                <div className="grid grid-cols-12 gap-6">
                  
                  {/* LEFT COLUMN: Main Visuals & Long text Overview */}
                  <div className="col-span-12 lg:col-span-8 space-y-6">
                    
                    {/* Hero Image Block */}
                    <div className="glass-card rounded-xl overflow-hidden aspect-[16/7] relative group border border-outline-variant/10">
                      <img 
                        id="detail-banner-img"
                        alt={activeEventDetail.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102" 
                        src={activeEventDetail.imageUrl}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60"></div>
                      <div className="absolute bottom-6 left-6 flex gap-2">
                        <span className="bg-primary/20 backdrop-blur-md border border-primary/30 text-primary px-4 py-1.5 rounded-lg font-semibold text-xs tracking-wide">
                          {activeEventDetail.category}
                        </span>
                        <span className="bg-surface/40 backdrop-blur-md border border-white/10 text-on-surface px-4 py-1.5 rounded-lg font-semibold text-xs tracking-wide flex items-center gap-1">
                          <span className="material-symbols-outlined text-[12px]">star</span>
                          {activeEventDetail.interestedCount} Interested
                        </span>
                      </div>
                    </div>

                    {/* Description text area */}
                    <div className="glass-card rounded-xl p-6 border border-outline-variant/10">
                      <h3 className="font-headline-md text-lg font-semibold text-on-surface mb-3 uppercase tracking-wider text-primary border-b border-outline-variant/10 pb-2">
                        Event Overview
                      </h3>
                      <div className="space-y-4 text-on-surface-variant text-sm leading-relaxed">
                        {activeEventDetail.detailDescription.split('\n\n').map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>

                      {/* Technical specifications info row */}
                      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-outline-variant/10 pt-6 text-xs">
                        <div>
                          <p className="font-semibold text-primary uppercase tracking-widest mb-1 opacity-85">Circuit Proposed Date</p>
                          <p className="text-on-surface font-semibold text-sm">{activeEventDetail.dateFormatted}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-primary uppercase tracking-widest mb-1 opacity-85">Doors Standard Open</p>
                          <p className="text-on-surface font-semibold text-sm">{activeEventDetail.startTime} PM</p>
                        </div>
                        <div>
                          <p className="font-semibold text-primary uppercase tracking-widest mb-1 opacity-85">Nocturnal Duration</p>
                          <p className="text-on-surface font-semibold text-sm">{activeEventDetail.duration}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: Location/Venue and Tickets */}
                  <div className="col-span-12 lg:col-span-4 space-y-6">
                    
                    {/* Venue Card Details */}
                    <div className="glass-card rounded-xl p-5 border border-outline-variant/10 space-y-3">
                      <div className="flex items-center gap-2 mb-2 border-b border-outline-variant/10 pb-2">
                        <span className="material-symbols-outlined text-primary text-md">location_on</span>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-on-surface">Venue & Location</h3>
                      </div>
                      
                      <div>
                        <h3 id="venue-name" className="text-md font-bold text-on-surface">{activeEventDetail.venueName}</h3>
                        <p id="venue-address" className="text-on-surface-variant text-xs mb-3">{activeEventDetail.venueAddress}</p>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-outline-variant/10">
                        <span className="text-xs text-on-surface-variant uppercase font-medium">Safe Capacity</span>
                        <span className="text-on-surface font-semibold text-xs">{activeEventDetail.venueMaxCapacity}</span>
                      </div>
                    </div>

                    {/* Ticket Tiers list Card simplified to total tickets count only */}
                    <div className="glass-card rounded-xl p-5 border border-outline-variant/10">
                      <div className="flex items-center gap-2 mb-3 border-b border-outline-variant/10 pb-2">
                        <span className="material-symbols-outlined text-primary text-md">confirmation_number</span>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-on-surface">Total Tickets</h3>
                      </div>
                      <div className="py-4 text-center">
                        <p className="text-4xl font-extrabold text-primary font-mono tracking-tight">{activeEventDetail.venueMaxCapacity}</p>
                        <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold mt-1">Total Available Capacity</p>
                      </div>
                      <div className="mt-2 p-3.5 rounded-lg border border-dashed border-outline-variant/20 text-center text-xs">
                        <p className="text-on-surface-variant uppercase tracking-wider font-semibold">Organized By</p>
                        <p className="font-semibold text-on-surface text-sm">{activeEventDetail.organizer}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Scrollable Bottom Action Panel for Decisions */}
                <div className="glass-panel p-6 rounded-xl border border-outline-variant/20 flex flex-col gap-4 mt-6">
                  {activeEventDetail.status === 'PENDING' && (
                    <div className="w-full flex flex-col gap-2 border-b border-outline-variant/10 pb-4">
                      <label className="text-[10px] uppercase font-bold tracking-widest text-rose-400 flex items-center gap-1.5 ml-1">
                        <span className="material-symbols-outlined text-xs">warning</span>
                        Reason for reject (Required for rejection)
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Please specify why this event is being rejected..."
                        className="bg-surface-container-high border border-outline-variant/30 rounded-lg p-3 text-on-surface text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none transition w-full"
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                      />
                    </div>
                  )}

                  {/* Reject's message shown as a separate data row/line compared to the Status and Actions */}
                  {activeEventDetail.status === 'REJECTED' && activeEventDetail.rejectionReason && (
                    <div className="w-full bg-rose-500/5 border border-rose-500/10 rounded-lg p-4 text-xs border-dashed">
                      <span className="block text-[10px] uppercase font-bold text-rose-400 tracking-wider mb-1">Reason for reject:</span>
                      <span className="text-on-surface-variant italic text-sm">"{activeEventDetail.rejectionReason}"</span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
                    {/* Status Display on the Left */}
                    <div className="flex items-center gap-3">
                      <span className="text-xs uppercase tracking-widest text-on-surface-variant font-bold">Event Status:</span>
                      {activeEventDetail.status === 'PENDING' && (
                        <span className="px-3 py-1 rounded bg-amber-500/10 text-amber-500 border border-amber-500/25 text-[10px] font-bold uppercase tracking-wider">
                          PENDING
                        </span>
                      )}
                      {activeEventDetail.status === 'APPROVED' && (
                        <span className="px-3 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 text-[10px] font-bold uppercase tracking-wider">
                          APPROVED
                        </span>
                      )}
                      {activeEventDetail.status === 'REJECTED' && (
                        <span className="px-3 py-1 rounded bg-rose-500/10 text-rose-400 border border-rose-500/25 text-[10px] font-bold uppercase tracking-wider">
                          REJECTED
                        </span>
                      )}
                    </div>
                    
                    {/* Moderator action buttons / Return to list button on the Right */}
                    <div className="flex gap-4 w-full sm:w-auto justify-end items-center">
                      {activeEventDetail.status === 'PENDING' ? (
                        <>
                          <button 
                            id="btn-reject-event"
                            onClick={() => handleRejectEvent(activeEventDetail.id)}
                            className="px-6 py-2.5 border border-rose-500/50 text-rose-500 font-bold rounded-lg hover:bg-rose-500/10 active:scale-95 transition-all text-xs uppercase tracking-wider text-center cursor-pointer"
                          >
                            Reject Event
                          </button>
                          <button 
                            id="btn-approve-event"
                            onClick={() => handleApproveEvent(activeEventDetail.id)}
                            className="px-8 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg shadow-lg shadow-emerald-900/20 active:scale-95 transition-all text-xs uppercase tracking-wider text-center cursor-pointer"
                          >
                            Approve Event
                          </button>
                        </>
                      ) : (
                        <button 
                          onClick={() => setSelectedEventId(null)}
                          className="px-6 py-2.5 bg-white/5 border border-outline-variant/20 text-on-surface hover:bg-white/10 rounded-lg text-xs font-semibold uppercase tracking-wider cursor-pointer font-bold"
                        >
                          Return to List View
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center p-12 glass-panel rounded-xl">
                <p className="text-rose-400 font-bold">Error: Requested event detail does not exist</p>
                <button onClick={() => setSelectedEventId(null)} className="mt-4 px-4 py-2 bg-primary text-on-primary font-bold rounded-lg">Go back</button>
              </div>
            )}
          </div>
        ) : (
          /* Normal View switching tabs */
          <div className="animate-fade-in space-y-6">
            
            {/* TABS 1: EVENTS VIEW (Event Moderation List screen) */}
            {activeTab === 'events' && (
              <div className="space-y-6">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-outline-variant/15">
                  <div>
                    <h2 className="text-2xl font-bold text-on-surface uppercase tracking-wide">Event Moderation Feed</h2>
                    <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                      Review and certify incoming event applications submitted for the central midnight grid.
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4">
                    {/* Local Search Input for Events */}
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Search Events</label>
                      <div className="relative flex items-center">
                        <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-sm pointer-events-none">search</span>
                        <input 
                          type="text" 
                          placeholder="Search Event, Host, Venue..." 
                          className="bg-surface-container-high border border-outline-variant/30 rounded-lg pl-9 pr-8 py-2 text-on-surface text-xs focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none md:w-56"
                          value={eventSearchTerm}
                          onChange={(e) => setEventSearchTerm(e.target.value)}
                        />
                        {eventSearchTerm && (
                          <button 
                            type="button"
                            onClick={() => setEventSearchTerm('')} 
                            className="absolute right-2.5 text-on-surface-variant hover:text-white transition"
                          >
                            <span className="material-symbols-outlined text-sm">close</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Status Filter select trigger */}
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Status Filter</label>
                      <select 
                        id="status-filter"
                        className="bg-surface-container-high border border-outline-variant/30 rounded-lg px-4 py-2 text-on-surface text-xs focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none cursor-pointer min-w-[150px]"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as any)}
                      >
                        <option>All Statuses</option>
                        <option>Pending</option>
                        <option>Approved</option>
                        <option>Rejected</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Moderation Stats Ribbon */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Stats card pending */}
                  <div className="glass-panel p-4 rounded-xl flex items-center gap-4 border-l-4 border-primary">
                    <div className="bg-primary/10 p-2.5 rounded-lg shrink-0">
                      <span className="material-symbols-outlined text-primary text-lg">pending_actions</span>
                    </div>
                    <div>
                      <p className="text-on-surface-variant text-xs font-semibold">Awaiting Review</p>
                      <p id="stat-awaiting-count" className="text-xl font-bold text-on-surface tracking-tight">{counts.awaitingReview}</p>
                    </div>
                  </div>
                  {/* Stats card approved */}
                  <div className="glass-panel p-4 rounded-xl flex items-center gap-4 border-l-4 border-emerald-500">
                    <div className="bg-primary/10 p-2.5 rounded-lg shrink-0">
                      <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                    </div>
                    <div>
                      <p className="text-on-surface-variant text-xs font-semibold">Approved Today</p>
                      <p id="stat-approved-count" className="text-xl font-bold text-on-surface tracking-tight">{counts.approvedToday}</p>
                    </div>
                  </div>
                  {/* Stats card rejected */}
                  <div className="glass-panel p-4 rounded-xl flex items-center gap-4 border-l-4 border-rose-500">
                    <div className="bg-primary/10 p-2.5 rounded-lg shrink-0">
                      <span className="material-symbols-outlined text-primary text-lg">cancel</span>
                    </div>
                    <div>
                      <p className="text-on-surface-variant text-xs font-semibold">Rejected Today</p>
                      <p className="text-xl font-bold text-on-surface tracking-tight">{counts.rejectedToday}</p>
                    </div>
                  </div>
                  {/* Stats card active */}
                  <div className="glass-panel p-4 rounded-xl flex items-center gap-4 border-l-4 border-interplay border-tertiary">
                    <div className="bg-primary/10 p-2.5 rounded-lg shrink-0">
                      <span className="material-symbols-outlined text-primary text-lg">trending_up</span>
                    </div>
                    <div>
                      <p className="text-on-surface-variant text-xs font-semibold">Active Events</p>
                      <p className="text-xl font-bold text-on-surface tracking-tight">{counts.activeEvents}</p>
                    </div>
                  </div>
                </div>

                {/* Submissions Table List Grid */}
                <div className="glass-panel rounded-xl overflow-hidden shadow-2xl border border-outline-variant/10">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-outline-variant/15 bg-surface-container-low/60 text-xs">
                          <th className="px-6 py-4 font-bold text-on-surface-variant uppercase tracking-wider w-24">ID</th>
                          <th className="px-6 py-4 font-bold text-on-surface-variant uppercase tracking-wider">Event Title</th>
                          <th className="px-6 py-4 font-bold text-on-surface-variant uppercase tracking-wider">Organizer</th>
                          <th className="px-6 py-4 font-bold text-on-surface-variant uppercase tracking-wider">Start Time</th>
                          <th className="px-6 py-4 font-bold text-on-surface-variant uppercase tracking-wider w-36">Status</th>
                          <th className="px-6 py-4 font-bold text-on-surface-variant uppercase tracking-wider text-right w-36">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant/10 text-xs">
                        {paginatedEvents.length > 0 ? (
                          paginatedEvents.map((item) => (
                            <tr key={item.id} className="zebra-row hover:bg-white/5 transition-all duration-150 group">
                              <td className="px-6 py-4 font-mono font-bold text-primary">
                                {item.id}
                              </td>
                              <td className="px-6 py-4 font-bold text-on-surface group-hover:text-primary transition-colors">
                                {item.title}
                              </td>
                              <td className="px-6 py-4 text-on-surface-variant font-medium">
                                {item.organizer}
                              </td>
                              <td className="px-6 py-4 text-on-surface-variant">
                                <div className="flex flex-col">
                                  <span className="font-medium text-on-surface-variant">{item.dateFormatted}</span>
                                  <span className="text-[10px] opacity-65 font-mono">{item.startTime} PM</span>
                                </div>
                              </td>
                              <td className="px-6 py-4">
                                {item.status === 'PENDING' && (
                                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-500 border border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.08)]">
                                    PENDING
                                  </span>
                                )}
                                {item.status === 'APPROVED' && (
                                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.08)]">
                                    APPROVED
                                  </span>
                                )}
                                {item.status === 'REJECTED' && (
                                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rose-500/10 text-rose-400 border border-rose-500/20 shadow-[0_0_10px_rgba(244,63,94,0.08)]">
                                    REJECTED
                                  </span>
                                )}
                              </td>
                              <td className="px-6 py-4 text-right">
                                <button 
                                  onClick={() => setSelectedEventId(item.id)}
                                  className="px-3.5 py-1.5 rounded-lg border border-primary/50 text-primary text-xs font-bold hover:bg-primary/10 transition-all active:scale-95 neon-glow cursor-pointer"
                                >
                                  View Details
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={6} className="text-center p-12 text-on-surface-variant text-sm bg-surface-container-low/20">
                              <span className="material-symbols-outlined text-4xl block mb-2 opacity-50">search_off</span>
                              No event submissions match your search parameters.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Dynamic Table Pagination footer */}
                  <div className="px-6 py-4 bg-surface-container-low/40 border-t border-outline-variant/15 flex items-center justify-between text-xs text-on-surface-variant">
                    <p>
                      Showing <span className="text-on-surface font-semibold">{filteredEvents.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}</span> to <span className="text-on-surface font-semibold">{Math.min(filteredEvents.length, currentPage * itemsPerPage)}</span> of <span className="text-on-surface font-semibold">{filteredEvents.length}</span> results
                    </p>
                    
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant/30 text-on-surface-variant hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                      >
                        <span className="material-symbols-outlined text-sm">chevron_left</span>
                      </button>
                      
                      {Array.from({ length: totalPages }).map((_, i) => (
                        <button 
                          key={i}
                          onClick={() => setCurrentPage(i + 1)}
                          className={`w-8 h-8 flex items-center justify-center rounded-lg font-bold text-xs transition-all ${
                            currentPage === i + 1 
                              ? 'bg-primary text-on-primary' 
                              : 'border border-outline-variant/30 text-on-surface-variant hover:bg-white/5'
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}

                      <button 
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant/30 text-on-surface-variant hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                      >
                        <span className="material-symbols-outlined text-sm">chevron_right</span>
                      </button>
                    </div>
                  </div>
                </div>


              </div>
            )}

            {/* TABS 2: DASHBOARD (Command Center overview) */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                
                {/* Header info */}
                <div className="pb-2 border-b border-outline-variant/15">
                  <h2 className="text-2xl font-bold text-on-surface uppercase tracking-wide">Command Center Dashboard</h2>
                  <p className="text-xs text-on-surface-variant mt-1 leading-normal">
                    Real-time ecosystem monitoring, system notifications, and queue action protocols.
                  </p>
                </div>

                {/* Dashboard Metrics ribbon */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Total Pending Events */}
                  <div className="glass-card neon-glow p-5 rounded-xl transition-all duration-300 group flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                        <span className="material-symbols-outlined text-xl">pending_actions</span>
                      </div>
                    </div>
                    <div className="mt-4">
                      <h3 className="text-xs text-on-surface-variant font-medium">Total Pending Events</h3>
                      <p className="text-2xl font-bold text-on-surface mt-1">{counts.totalPendingEvents}</p>
                    </div>
                  </div>

                  {/* Total Vetted Organizers */}
                  <div className="glass-card neon-glow p-5 rounded-xl transition-all duration-300 group flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                        <span className="material-symbols-outlined text-xl">groups</span>
                      </div>
                    </div>
                    <div className="mt-4">
                      <h3 className="text-xs text-on-surface-variant font-medium">Verified Live Hosts</h3>
                      <p className="text-2xl font-bold text-on-surface mt-1">{counts.totalOrganizers}</p>
                    </div>
                  </div>

                  {/* Approved Events */}
                  <div className="glass-card neon-glow p-5 rounded-xl transition-all duration-300 group flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                        <span className="material-symbols-outlined text-xl">event_available</span>
                      </div>
                    </div>
                    <div className="mt-4">
                      <h3 className="text-xs text-on-surface-variant font-medium">Total Approved Live</h3>
                      <p className="text-2xl font-bold text-on-surface mt-1">{counts.approvedEvents}</p>
                    </div>
                  </div>

                  {/* Active Organizers */}
                  <div className="glass-card neon-glow p-5 rounded-xl transition-all duration-300 group flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                        <span className="material-symbols-outlined text-xl">bolt</span>
                      </div>
                    </div>
                    <div className="mt-4">
                      <h3 className="text-xs text-on-surface-variant font-medium">Hosts Active Now</h3>
                      <p className="text-2xl font-bold text-on-surface mt-1">{counts.activeOrganizers}</p>
                    </div>
                  </div>
                </div>

                {/* Activity Feed layout (Queue removed per Requirement 5) */}
                <div className="grid grid-cols-1 gap-6">
                  
                  {/* Recent Activity Log list - stretched full width */}
                  <div className="glass-panel rounded-xl p-5 border border-outline-variant/10">
                    <div className="flex items-center justify-between mb-4 pb-2 border-b border-outline-variant/15">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-on-surface flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-md">grid_view</span>
                        <span>Recent Activity Stream</span>
                      </h3>
                      <button 
                        onClick={() => setActiveTab('events')} 
                        className="text-primary hover:underline text-xs font-semibold"
                      >
                        View Entire Feed
                      </button>
                    </div>

                    <div className="space-y-1">
                      {activities.map((act) => (
                        <div 
                          key={act.id} 
                          onClick={() => {
                            // Find matching event id if possible to open details directly!
                            const eventMatch = events.find(e => e.title === act.title);
                            if (eventMatch) {
                              setSelectedEventId(eventMatch.id);
                            } else {
                              fireToast("Simulator Event Log detail highlighted", "info");
                            }
                          }}
                          className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-all cursor-pointer group"
                        >
                          <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 border border-outline-variant/15 bg-black/40">
                            <img className="w-full h-full object-cover" src={act.imageUrl} alt={act.title} referrerPolicy="no-referrer" />
                          </div>
                          
                          <div className="flex-grow min-w-0">
                            <p className="font-bold text-on-surface truncate group-hover:text-primary transition-colors text-xs">
                              {act.title}
                            </p>
                            <p className="text-[11px] text-on-surface-variant truncate">
                              {act.details}
                            </p>
                          </div>

                          <div className="text-right shrink-0">
                            <p className="text-[10px] text-on-surface-variant/70 mb-1">{act.timeAgo}</p>
                            
                            {act.status === 'PENDING' && (
                              <span className="px-2.5 py-0.5 bg-amber-500/10 text-amber-500 text-[9px] font-extrabold uppercase rounded-full">
                                Pending
                              </span>
                            )}
                            {act.status === 'APPROVED' && (
                              <span className="px-2.5 py-0.5 bg-emerald-500/10 text-emerald-400 text-[9px] font-extrabold uppercase rounded-full">
                                Approved
                              </span>
                            )}
                            {act.status === 'REJECTED' && (
                              <span className="px-2.5 py-0.5 bg-rose-500/10 text-rose-400 text-[9px] font-extrabold uppercase rounded-full">
                                Rejected
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TABS 3: ORGANIZER APPROVALS TAB SCREEN (Requirement 1, 2, 6) */}
            {activeTab === 'organizers' && (
              selectedOrganizerId ? (
                // DETAIL SCREEN VIEW (Requirement 2)
                (() => {
                  const o = organizers.find(org => org.id === selectedOrganizerId);
                  if (!o) return (
                    <div className="space-y-4 text-center">
                      <p className="text-on-surface-variant">Host profile not found.</p>
                      <button onClick={() => setSelectedOrganizerId(null)} className="text-primary hover:underline font-bold text-xs">Return back</button>
                    </div>
                  );

                  return (
                    <div className="space-y-6 animate-fade-in text-xs">
                      {/* HEADER ACTION BAR CONTAINER */}
                      <div className="pb-3 border-b border-outline-variant/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <button 
                            onClick={() => setSelectedOrganizerId(null)}
                            className="inline-flex items-center gap-1 text-xs text-primary hover:underline font-bold mb-1 focus:outline-none cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[14px]">arrow_back</span>
                            <span>Back to Host Directory</span>
                          </button>
                          <h2 className="text-2xl font-bold text-on-surface uppercase tracking-wide flex items-center gap-2">
                            <span>Host Dossier Review</span>
                            <span className="text-xs text-on-surface-variant/70 font-mono normal-case">/ ID: {o.id}</span>
                          </h2>
                        </div>
                        
                        {/* Action Bar (Top Right) */}
                        <div className="flex items-center gap-3 self-end md:self-auto">
                          {o.status === 'APPROVED' && (
                            <span className="text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1.5 rounded-full text-[10px] uppercase border border-emerald-500/25">Vouched Active App</span>
                          )}
                          {o.status === 'REJECTED' && (
                            <span className="text-rose-400 font-bold bg-rose-500/10 px-3 py-1.5 rounded-full text-[10px] uppercase border border-rose-500/25">Flagged Aborted application</span>
                          )}
                        </div>
                      </div>

                      {/* TWO PRIMARY INFO CARDS (MAPPED TO SQL SCHEMA) */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        
                        {/* Card A: Personal Info (from users table) */}
                        <div className="glass-panel p-6 rounded-xl border border-outline-variant/15 space-y-5 bg-surface-container-low/90 shadow-[0_4px_30px_rgba(0,0,0,0.3)] relative overflow-hidden">
                          <div className="flex justify-between items-center border-b border-outline-variant/15 pb-3">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                              <span className="material-symbols-outlined text-xs">database</span>
                              <span>Personal Info (users table)</span>
                            </h3>
                            <span className="text-[9px] uppercase tracking-widest bg-primary/10 text-primary border border-primary/20 px-1.5 py-0.5 rounded font-mono">
                              Role: Moderator/User
                            </span>
                          </div>

                          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pt-2">
                            {/* Avatar image */}
                            <div className="relative shrink-0">
                              <img
                                src={o.avatarUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy6pV17qc_rLhHUsxBn4btn8V9v9lynHAuayOCLYGDqiGyElG4J6cv8ypRdm2SuZZZG7XnnAYe5J7rccqG6c3j4E2FumWXYMfztVU_eGuQ9On51dIn8Rl_IEHQvio3tyeiDB0qbZdM17UG8gkt1jLz34t_viJezaDQ8w0vq8IDH1fSp4M-o_GAVTRhDvFUWGqHz2V3_c3KTYW9VgnD8l2N4K5F0M3fqNsWbKzARNvcsS769OCmEkYaJDqYb0LjCXaDfll_SyqYeoY'}
                                alt={`${o.fullName || o.name} Avatar`}
                                className="w-24 h-24 rounded-full border-2 border-primary/40 p-1 bg-surface-container-high object-cover shadow-[0_0_15px_rgba(251,171,255,0.15)]"
                                referrerPolicy="no-referrer"
                              />
                              <span className="absolute bottom-0 right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-surface-container-high flex items-center justify-center">
                                <span className="material-symbols-outlined text-[10px] text-white font-bold">check</span>
                              </span>
                            </div>

                            {/* Details layout */}
                            <div className="space-y-4 flex-1 w-full">
                              <div>
                                <label className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold block">Full Name</label>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className="text-sm font-bold text-on-surface">{o.fullName || o.name}</span>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                  <label className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold block">Email address</label>
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className="text-xs font-mono text-on-surface break-all">{o.email}</span>
                                  </div>
                                </div>

                                <div>
                                  <label className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold block">Phone Number</label>
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className="text-xs font-mono text-on-surface">{o.phone || '+1 (555) 019-3821'}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Card B: Business Info (from organizer_profiles table) */}
                        <div className="glass-panel p-6 rounded-xl border border-outline-variant/15 space-y-5 bg-surface-container-low/90 shadow-[0_4px_30px_rgba(0,0,0,0.3)] relative overflow-hidden">
                          <div className="flex justify-between items-center border-b border-outline-variant/15 pb-3">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                              <span className="material-symbols-outlined text-xs">corporate_fare</span>
                              <span>Business Info (organizer_profiles table)</span>
                            </h3>
                            <span className="text-[9px] uppercase tracking-widest bg-primary/10 text-primary border border-primary/20 px-1.5 py-0.5 rounded font-mono">
                              Category: Profile
                            </span>
                          </div>

                          <div className="space-y-4 pt-2">
                            <div>
                              <label className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold block">Company Name</label>
                              <div className="flex items-center gap-2 mt-1.5 p-3 rounded-lg bg-white/5 border border-outline-variant/10">
                                <span className="text-xs font-bold text-on-surface">{o.companyName || o.name}</span>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <label className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold block">Tax Code</label>
                                <div className="flex items-center gap-2 mt-1.5 p-3 rounded-lg bg-white/5 border border-outline-variant/10 font-mono">
                                  <span className="text-xs font-bold text-on-surface uppercase">{o.taxCode || 'TAX-US-9930219'}</span>
                                </div>
                              </div>

                              <div>
                                <label className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold block">Bank Account details</label>
                                <div className="flex items-center gap-2 mt-1.5 p-3 rounded-lg bg-white/5 border border-outline-variant/10 font-mono">
                                  <span className="text-[10px] font-semibold text-on-surface break-all" title={o.bankAccount || 'Chase Bank (Checking) ****9102'}>
                                    {o.bankAccount || 'Chase Bank (Checking) ****9102, Routing: #021000021'}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* ACTION BAR (Bottom) */}
                      <div className="glass-panel p-6 rounded-xl border border-outline-variant/20 flex flex-col gap-4">
                        {o.status === 'PENDING' && (
                          <div className="w-full flex flex-col gap-2 border-b border-outline-variant/10 pb-4">
                            <label className="text-[10px] uppercase font-bold tracking-widest text-rose-400 flex items-center gap-1.5 ml-1">
                              <span className="material-symbols-outlined text-xs">warning</span>
                              Reason for reject (Required for rejection)
                            </label>
                            <textarea
                              rows={2}
                              placeholder="Please specify why this organizer is being rejected..."
                              className="bg-surface-container-high border border-outline-variant/30 rounded-lg p-3 text-on-surface text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none transition w-full"
                              value={rejectReason}
                              onChange={(e) => setRejectReason(e.target.value)}
                            />
                          </div>
                        )}

                        {/* Reject's message shown as a separate data row/line compared to the Status and Actions */}
                        {o.status === 'REJECTED' && o.rejectionReason && (
                          <div className="w-full bg-rose-500/5 border border-rose-500/10 rounded-lg p-4 text-xs border-dashed">
                            <span className="block text-[10px] uppercase font-bold text-rose-400 tracking-wider mb-1">Reason for reject:</span>
                            <span className="text-on-surface-variant italic text-sm">"{o.rejectionReason}"</span>
                          </div>
                        )}

                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
                          {/* Status Display on the Left */}
                          <div className="flex items-center gap-3">
                            <span className="text-xs uppercase tracking-widest text-on-surface-variant font-bold">Organizer Status:</span>
                            {o.status === 'PENDING' && (
                              <span className="px-3 py-1 rounded bg-amber-500/10 text-amber-500 border border-amber-500/25 text-[10px] font-bold uppercase tracking-wider">
                                PENDING
                              </span>
                            )}
                            {o.status === 'APPROVED' && (
                              <span className="px-3 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 text-[10px] font-bold uppercase tracking-wider">
                                APPROVED
                              </span>
                            )}
                            {o.status === 'REJECTED' && (
                              <span className="px-3 py-1 rounded bg-rose-500/10 text-rose-400 border border-rose-500/25 text-[10px] font-bold uppercase tracking-wider">
                                REJECTED
                              </span>
                            )}
                          </div>

                          <div className="flex gap-4 w-full sm:w-auto justify-end items-center">
                            {o.status === 'PENDING' ? (
                              <>
                                <button
                                  onClick={() => {
                                    const currentReason = rejectReason.trim();
                                    handleRejectOrganizer(o.id);
                                    if (currentReason) {
                                      setSelectedOrganizerId(null);
                                    }
                                  }}
                                  className="px-6 py-2.5 border border-rose-500/50 text-rose-500 font-bold rounded-lg hover:bg-rose-500/10 active:scale-95 transition-all text-xs uppercase tracking-wider text-center cursor-pointer"
                                >
                                  Reject Organizer
                                </button>
                                <button
                                  onClick={() => {
                                    handleApproveOrganizer(o.id);
                                    setSelectedOrganizerId(null);
                                  }}
                                  className="px-8 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg shadow-lg shadow-emerald-900/20 active:scale-95 transition-all text-xs uppercase tracking-wider text-center cursor-pointer"
                                >
                                  Approve Organizer
                                </button>
                              </>
                            ) : (
                              <div className="flex flex-col sm:flex-row items-center gap-4">
                                <button
                                  onClick={() => {
                                    setOrganizers(prev => prev.map(item => item.id === o.id ? { ...item, status: 'PENDING', rejectionReason: undefined } : item));
                                    fireToast(`Returned application: "${o.fullName || o.name}" back to pending check queue.`, 'info');
                                  }}
                                  className="px-4 py-2 border border-outline-variant/20 rounded-lg hover:bg-white/5 text-primary uppercase font-bold text-[10px] cursor-pointer"
                                >
                                  Return to queue
                                </button>
                                <button 
                                  onClick={() => setSelectedOrganizerId(null)}
                                  className="px-6 py-2.5 bg-white/5 border border-outline-variant/20 text-on-surface hover:bg-white/10 rounded-lg text-xs font-semibold uppercase tracking-wider cursor-pointer font-bold"
                                >
                                  Return to List View
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()
              ) : (
                // DIRECTORY LIST VIEW
                <div className="space-y-6">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-outline-variant/15">
                    <div>
                      <h2 className="text-2xl font-bold text-on-surface uppercase tracking-wide">Live Host Directory</h2>
                      <p className="text-xs text-on-surface-variant mt-1">
                        Manage promoter background check dossiers, Enterprise credentials, and individual streamer licenses.
                      </p>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4">
                      {/* Search Host bar */}
                      <div className="flex flex-col gap-1.5 shrink-0">
                        <label className="text-[10px] uppercase tracking-widest text-primary font-extrabold ml-1 leading-none">Search Host</label>
                        <div className="relative flex items-center">
                          <span className="material-symbols-outlined absolute left-3 text-[16px] text-on-surface-variant pointer-events-none">search</span>
                          <input 
                            type="text" 
                            placeholder="Search Host, Email, ID..." 
                            className="bg-surface-container-high border border-outline-variant/30 rounded-lg pl-9 pr-8 py-2 text-on-surface text-xs focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none md:w-56"
                            value={organizerSearchTerm}
                            onChange={(e) => setOrganizerSearchTerm(e.target.value)}
                          />
                          {organizerSearchTerm && (
                            <button 
                              type="button"
                              onClick={() => setOrganizerSearchTerm('')} 
                              className="absolute right-2.5 text-on-surface-variant hover:text-white transition"
                            >
                              <span className="material-symbols-outlined text-sm">close</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Status Filter Component (Requirement 6) */}
                      <div className="flex flex-col gap-1.5 shrink-0">
                        <label className="text-[10px] uppercase tracking-widest text-primary font-extrabold ml-1 leading-none">Filter Status</label>
                        <select 
                          id="organizer-status-filter"
                          className="bg-surface-container-high border border-outline-variant/30 rounded-lg px-4 py-2 text-on-surface text-xs focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none cursor-pointer min-w-[160px]"
                          value={organizerStatusFilter}
                          onChange={(e) => setOrganizerStatusFilter(e.target.value as any)}
                        >
                          <option>All Statuses</option>
                          <option>Pending</option>
                          <option>Approved</option>
                          <option>Rejected</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Organizer directory list */}
                  <div className="glass-panel rounded-xl overflow-hidden shadow-2xl border border-outline-variant/10">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-outline-variant/15 bg-surface-container-low/60 text-xs">
                            <th className="px-6 py-4 font-bold text-on-surface-variant uppercase tracking-wider">ID</th>
                            <th className="px-6 py-4 font-bold text-on-surface-variant uppercase tracking-wider">Host Name</th>
                            <th className="px-6 py-4 font-bold text-on-surface-variant uppercase tracking-wider">Email Address</th>
                            <th className="px-6 py-4 font-bold text-on-surface-variant uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 font-bold text-on-surface-variant uppercase tracking-wider text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant/10 text-xs">
                          {filteredOrganizers.length > 0 ? (
                            paginatedOrganizers.map((o) => (
                              <tr 
                                key={o.id} 
                                className="zebra-row hover:bg-white/5 transition-colors cursor-pointer"
                                onClick={() => setSelectedOrganizerId(o.id)}
                              >
                                <td className="px-6 py-4 font-mono font-bold text-primary">{o.id}</td>
                                <td className="px-6 py-4 font-bold text-on-surface group-hover:text-primary transition-colors">
                                  {o.name}
                                </td>
                                <td className="px-6 py-4 text-on-surface-variant font-mono">{o.email}</td>
                                <td className="px-6 py-4">
                                  {o.status === 'PENDING' && (
                                    <span className="text-amber-500 font-bold bg-amber-500/10 px-2.5 py-1 rounded text-[10px] uppercase tracking-wider">Pending</span>
                                  )}
                                  {o.status === 'APPROVED' && (
                                    <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded text-[10px] uppercase tracking-wider">Approved</span>
                                  )}
                                  {o.status === 'REJECTED' && (
                                    <span className="text-rose-400 font-bold bg-rose-500/10 px-2.5 py-1 rounded text-[10px] uppercase tracking-wider">Rejected</span>
                                  )}
                                </td>
                                <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                                  <button 
                                    onClick={() => setSelectedOrganizerId(o.id)}
                                    className="px-4 py-1.5 rounded-lg border border-primary/40 text-primary text-xs font-bold hover:bg-primary/10 transition-all cursor-pointer active:scale-95 text-[11px]"
                                  >
                                    View Detail Organizer
                                  </button>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan={5} className="text-center p-10 text-on-surface-variant/70">
                                <span className="material-symbols-outlined text-3xl opacity-40 block mb-2">person_off</span>
                                No hosts matching the current filter constraints.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>

                    {/* Organizers pagination footer */}
                    <div className="px-6 py-4 bg-surface-container-low/40 border-t border-outline-variant/15 flex items-center justify-between text-xs text-on-surface-variant">
                      <p>
                        Showing <span className="text-on-surface font-semibold">{filteredOrganizers.length === 0 ? 0 : (currentOrgPage - 1) * orgsPerPage + 1}</span> to <span className="text-on-surface font-semibold">{Math.min(filteredOrganizers.length, currentOrgPage * orgsPerPage)}</span> of <span className="text-on-surface font-semibold">{filteredOrganizers.length}</span> results
                      </p>
                      
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setCurrentOrgPage(prev => Math.max(1, prev - 1))}
                          disabled={currentOrgPage === 1}
                          className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant/30 text-on-surface-variant hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                        >
                          <span className="material-symbols-outlined text-sm">chevron_left</span>
                        </button>
                        
                        {Array.from({ length: totalOrgPages }).map((_, i) => (
                          <button 
                            key={i}
                            onClick={() => setCurrentOrgPage(i + 1)}
                            className={`w-8 h-8 flex items-center justify-center rounded-lg font-bold text-xs transition-all ${
                              currentOrgPage === i + 1 
                                ? 'bg-primary text-on-primary' 
                                : 'border border-outline-variant/30 text-on-surface-variant hover:bg-white/5'
                            }`}
                          >
                            {i + 1}
                          </button>
                        ))}

                        <button 
                          onClick={() => setCurrentOrgPage(prev => Math.min(totalOrgPages, prev + 1))}
                          disabled={currentOrgPage === totalOrgPages}
                          className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant/30 text-on-surface-variant hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                        >
                          <span className="material-symbols-outlined text-sm">chevron_right</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            )}

            {activeTab === 'profile' && (
              <div className="space-y-6 max-w-4xl animate-fade-in">
                <div className="pb-2 border-b border-outline-variant/15">
                  <h2 className="text-2xl font-bold text-on-surface uppercase tracking-wide">Moderator Profile Directory</h2>
                  <p className="text-xs text-on-surface-variant mt-1">
                    Manage your security identifiers, clearance level, and digital credentials for Metropol.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left Column - Live Identity Badge Card */}
                  <div className="lg:col-span-1 space-y-6">
                    <div className="glass-panel p-6 rounded-xl border border-primary/20 bg-surface-container-high/60 relative overflow-hidden flex flex-col items-center text-center">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-purple-500"></div>
                      
                      {/* Avatar with dynamic glow */}
                      <div className="relative mt-4 mb-4">
                        <img 
                          src={moderatorProfile.avatarUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy6pV17qc_rLhHUsxBn4btn8V9v9lynHAuayOCLYGDqiGyElG4J6cv8ypRdm2SuZZZG7XnnAYe5J7rccqG6c3j4E2FumWXYMfztVU_eGuQ9On51dIn8Rl_IEHQvio3tyeiDB0qbZdM17UG8gkt1jLz34t_viJezaDQ8w0vq8IDH1fSp4M-o_GAVTRhDvFUWGqHz2V3_c3KTYW9VgnD8l2N4K5F0M3fqNsWbKzARNvcsS769OCmEkYaJDqYb0LjCXaDfll_SyqYeoY'} 
                          alt="Moderator Profile"
                          className="w-24 h-24 rounded-full border-2 border-primary/50 object-cover shadow-[0_0_20px_rgba(251,171,255,0.25)]"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-surface-container-high flex items-center justify-center text-[10px] text-white">✓</span>
                      </div>

                      {/* Name and ID immediately beneath the avatar */}
                      <h3 id="profile-card-name" className="font-bold text-lg text-on-surface leading-snug">{moderatorProfile.name}</h3>
                      <p id="profile-card-id" className="text-xs font-mono text-primary font-bold mt-1">ID: {moderatorProfile.id}</p>

                      <div className="w-full h-px bg-outline-variant/15 my-6"></div>

                      <div className="w-full space-y-3 text-left">
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="text-on-surface-variant font-medium">Clearance:</span>
                          <span className="text-emerald-400 font-bold uppercase tracking-widest text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Authorized</span>
                        </div>
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="text-on-surface-variant font-medium">Department:</span>
                          <span className="text-on-surface font-semibold font-mono">Events Security</span>
                        </div>
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="text-on-surface-variant font-medium">District Zone:</span>
                          <span className="text-on-surface font-semibold font-mono">Cyber Docklands</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column - Profile Actions & Info */}
                  <div className="lg:col-span-2">
                    <div className="glass-panel p-6 rounded-xl border border-outline-variant/15 bg-surface-container-high/30 h-full flex flex-col justify-between">
                      
                      {profileSubView === 'view' && (
                        <div className="space-y-6 animate-fade-in flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-6 pb-2 border-b border-outline-variant/10">
                              <span className="material-symbols-outlined text-primary text-md">badge</span>
                              <h3 className="text-sm font-bold uppercase tracking-widest text-on-surface">Official Profile Credentials</h3>
                            </div>

                            <div id="profile-info-block" className="space-y-2">
                              {/* Full Name display */}
                              <div className="flex justify-between items-center py-3.5 border-b border-outline-variant/5">
                                <span className="text-xs text-on-surface-variant font-medium">Full Name</span>
                                <span className="text-sm font-bold text-on-surface">{moderatorProfile.fullName}</span>
                              </div>

                              {/* Date of Birth display */}
                              <div className="flex justify-between items-center py-3.5 border-b border-outline-variant/5">
                                <span className="text-xs text-on-surface-variant font-medium">Date of Birth</span>
                                <span className="text-sm font-semibold text-on-surface font-mono">{moderatorProfile.dob}</span>
                              </div>

                              {/* Email display */}
                              <div className="flex justify-between items-center py-3.5 border-b border-outline-variant/5">
                                <span className="text-xs text-on-surface-variant font-medium">Email Address</span>
                                <span className="text-sm font-semibold text-on-surface font-mono">{moderatorProfile.email}</span>
                              </div>

                              {/* Phone display */}
                              <div className="flex justify-between items-center py-3.5">
                                <span className="text-xs text-on-surface-variant font-medium">Phone Number</span>
                                <span className="text-sm font-semibold text-on-surface font-mono">{moderatorProfile.phone}</span>
                              </div>
                            </div>
                          </div>

                          {/* Edit trigger button below information block */}
                          <div className="pt-6 border-t border-outline-variant/10 flex justify-end">
                            <button 
                              id="btn-edit-profile-trigger"
                              onClick={() => {
                                setProfileFullName(moderatorProfile.fullName);
                                setProfileDob(moderatorProfile.dob);
                                setProfileEmail(moderatorProfile.email);
                                setProfilePhone(moderatorProfile.phone);
                                setProfileSubView('edit');
                              }}
                              className="px-5 py-2.5 bg-gradient-to-r from-primary to-purple-500 hover:brightness-110 active:scale-95 text-black font-bold rounded-lg text-xs transition duration-200 shadow-[0_0_15px_rgba(251,171,255,0.3)] flex items-center gap-2 cursor-pointer uppercase tracking-wider"
                            >
                              <span className="material-symbols-outlined text-sm">edit</span>
                              <span>Edit Profile</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {profileSubView === 'edit' && (
                        <div className="space-y-6 animate-fade-in">
                          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-outline-variant/10">
                            <span className="material-symbols-outlined text-primary text-md">edit_square</span>
                            <h3 className="text-sm font-bold uppercase tracking-widest text-on-surface">Edit Profile</h3>
                          </div>

                          <form onSubmit={handleSaveProfile} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="flex flex-col gap-1.5 font-sans">
                                <label className="text-[10px] uppercase font-bold tracking-widest text-primary ml-1">Full Name</label>
                                <input 
                                  id="edit-profile-fullname"
                                  type="text" 
                                  required
                                  value={profileFullName}
                                  onChange={(e) => setProfileFullName(e.target.value)}
                                  className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-2.5 text-on-surface text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                                />
                              </div>

                              <div className="flex flex-col gap-1.5 font-sans">
                                <label className="text-[10px] uppercase font-bold tracking-widest text-primary ml-1">Date of Birth</label>
                                <input 
                                  id="edit-profile-dob"
                                  type="date" 
                                  required
                                  value={profileDob}
                                  onChange={(e) => setProfileDob(e.target.value)}
                                  className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-2.5 text-on-surface text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none font-mono"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="flex flex-col gap-1.5 font-sans">
                                <label className="text-[10px] uppercase font-bold tracking-widest text-primary ml-1">Email</label>
                                <input 
                                  id="edit-profile-email"
                                  type="email" 
                                  required
                                  value={profileEmail}
                                  onChange={(e) => setProfileEmail(e.target.value)}
                                  className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-2.5 text-on-surface text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none font-mono"
                                />
                              </div>

                              <div className="flex flex-col gap-1.5 font-sans">
                                <label className="text-[10px] uppercase font-bold tracking-widest text-primary ml-1">Phone Number</label>
                                <input 
                                  id="edit-profile-phone"
                                  type="text" 
                                  required
                                  value={profilePhone}
                                  onChange={(e) => setProfilePhone(e.target.value)}
                                  className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-2.5 text-on-surface text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none font-mono"
                                />
                              </div>
                            </div>

                            {/* Separate point to trigger password change of web system */}
                            <div className="p-4 rounded-lg bg-yellow-500/5 border border-yellow-500/10 flex items-center justify-between">
                              <div>
                                <h4 className="text-xs font-semibold text-yellow-300">Metropol Safe Credentials</h4>
                                <p className="text-[10px] text-on-surface-variant mt-0.5">Need to secure or update system passphrase keys?</p>
                              </div>
                              <button 
                                id="btn-goto-change-password"
                                type="button"
                                onClick={() => {
                                  setCurrentPassword('');
                                  setNewPassword('');
                                  setConfirmPassword('');
                                  setProfileSubView('password');
                                }}
                                className="px-3.5 py-1.5 bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-black font-bold rounded text-[10px] transition font-sans cursor-pointer uppercase tracking-wider"
                              >
                                Change Password
                              </button>
                            </div>

                            {/* Action Buttons */}
                            <div className="pt-4 flex gap-3 justify-end border-t border-outline-variant/15">
                              <button 
                                id="btn-edit-profile-cancel"
                                type="button"
                                onClick={() => setProfileSubView('view')}
                                className="px-4 py-2 border border-outline-variant/35 rounded-lg text-on-surface-variant hover:text-white hover:bg-white/5 transition text-xs font-semibold cursor-pointer"
                              >
                                Cancel
                              </button>
                              <button 
                                id="btn-edit-profile-submit"
                                type="submit"
                                className="px-5 py-2 bg-gradient-to-r from-primary to-purple-500 hover:brightness-110 active:scale-95 text-black font-bold rounded-lg text-xs transition shadow-[0_0_15px_rgba(251,171,255,0.3)] cursor-pointer uppercase tracking-widest"
                              >
                                Save Changes
                              </button>
                            </div>
                          </form>
                        </div>
                      )}

                      {profileSubView === 'password' && (
                        <div className="space-y-6 animate-fade-in">
                          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-outline-variant/10">
                            <span className="material-symbols-outlined text-primary text-md">lock_reset</span>
                            <h3 className="text-sm font-bold uppercase tracking-widest text-on-surface">Change Password</h3>
                          </div>

                          <form onSubmit={handleChangePasswordSubmit} className="space-y-6">
                            <div className="flex flex-col gap-1.5 font-sans">
                              <label className="text-[10px] uppercase font-bold tracking-widest text-primary ml-1">Current Password</label>
                              <input 
                                id="pwd-current"
                                type="password" 
                                required
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                placeholder="••••••••"
                                className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-2.5 text-on-surface text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                              />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="flex flex-col gap-1.5 font-sans">
                                <label className="text-[10px] uppercase font-bold tracking-widest text-primary ml-1">New Password</label>
                                <input 
                                  id="pwd-new"
                                  type="password" 
                                  required
                                  value={newPassword}
                                  onChange={(e) => setNewPassword(e.target.value)}
                                  placeholder="Min. 8 characters"
                                  className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-2.5 text-on-surface text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                                />
                              </div>

                              <div className="flex flex-col gap-1.5 font-sans">
                                <label className="text-[10px] uppercase font-bold tracking-widest text-primary ml-1">Confirm New Password</label>
                                <input 
                                  id="pwd-confirm"
                                  type="password" 
                                  required
                                  value={confirmPassword}
                                  onChange={(e) => setConfirmPassword(e.target.value)}
                                  placeholder="Repeat new password"
                                  className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-2.5 text-on-surface text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                                />
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="pt-4 flex gap-3 justify-end border-t border-outline-variant/15">
                              <button 
                                id="btn-pwd-cancel"
                                type="button"
                                onClick={() => setProfileSubView('edit')}
                                className="px-4 py-2 border border-outline-variant/35 rounded-lg text-on-surface-variant hover:text-white hover:bg-white/5 transition text-xs font-semibold cursor-pointer"
                              >
                                Back to Edit
                              </button>
                              <button 
                                id="btn-pwd-submit"
                                type="submit"
                                className="px-5 py-2 bg-gradient-to-r from-primary to-purple-500 hover:brightness-110 active:scale-95 text-black font-bold rounded-lg text-xs transition shadow-[0_0_15px_rgba(251,171,255,0.3)] cursor-pointer uppercase tracking-widest"
                              >
                                Update Password
                              </button>
                            </div>
                          </form>
                        </div>
                      )}

                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* FIXED DYNAMIC OVERLAYS */}



      {/* Interactive My Profile detailing modal popup */}
      {isMyProfileModalOpen && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-slide-in">
          <div className="glass-panel text-xs rounded-xl p-6 max-w-lg w-full border border-primary/25 bg-surface-container-high/95 shadow-2xl relative animate-slide-in">
            <button 
              onClick={() => setIsMyProfileModalOpen(false)} 
              className="absolute top-4 right-4 text-on-surface-variant hover:text-white transition"
              title="Close Profile"
            >
              <span className="material-symbols-outlined text-md">close</span>
            </button>

            <div className="flex items-center gap-2 mb-1.5">
              <span className="material-symbols-outlined text-primary text-lg">admin_panel_settings</span>
              <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Moderator Identity Portfolio</h3>
            </div>
            <p className="text-on-surface-variant text-[11px] mb-5">
              Dossier view matching the Metropol security <code className="font-mono text-primary">users</code> table schema. Modifying records live.
            </p>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              {/* Profile Avatar Live Circle Display and fast choosing */}
              <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-lg bg-white/5 border border-outline-variant/10">
                <div className="relative">
                  <img 
                    src={profileAvatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy6pV17qc_rLhHUsxBn4btn8V9v9lynHAuayOCLYGDqiGyElG4J6cv8ypRdm2SuZZZG7XnnAYe5J7rccqG6c3j4E2FumWXYMfztVU_eGuQ9On51dIn8Rl_IEHQvio3tyeiDB0qbZdM17UG8gkt1jLz34t_viJezaDQ8w0vq8IDH1fSp4M-o_GAVTRhDvFUWGqHz2V3_c3KTYW9VgnD8l2N4K5F0M3fqNsWbKzARNvcsS769OCmEkYaJDqYb0LjCXaDfll_SyqYeoY'} 
                    alt="Moderator Live Avatar Preview"
                    className="w-16 h-16 rounded-full border border-primary/40 object-cover shadow-[0_0_15px_rgba(251,171,255,0.2)]"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-primary flex items-center justify-center text-[10px] text-white font-bold border border-surface-container-high">✓</span>
                </div>

                <div className="space-y-1.5 flex-1 text-center sm:text-left">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-on-surface-variant block">Quick Presets Avatar Selection</span>
                  <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                    <button
                      type="button"
                      onClick={() => setProfileAvatar('https://lh3.googleusercontent.com/aida-public/AB6AXuBy6pV17qc_rLhHUsxBn4btn8V9v9lynHAuayOCLYGDqiGyElG4J6cv8ypRdm2SuZZZG7XnnAYe5J7rccqG6c3j4E2FumWXYMfztVU_eGuQ9On51dIn8Rl_IEHQvio3tyeiDB0qbZdM17UG8gkt1jLz34t_viJezaDQ8w0vq8IDH1fSp4M-o_GAVTRhDvFUWGqHz2V3_c3KTYW9VgnD8l2N4K5F0M3fqNsWbKzARNvcsS769OCmEkYaJDqYb0LjCXaDfll_SyqYeoY')}
                      className={`text-[10px] py-1 px-2.5 rounded border transition-all cursor-pointer ${profileAvatar.includes('By6p') ? 'bg-primary text-black font-bold border-primary' : 'bg-white/5 text-on-surface border-outline-variant/20 hover:bg-white/10'}`}
                    >
                      Cyber Alice Preset
                    </button>
                    <button
                      type="button"
                      onClick={() => setProfileAvatar('https://lh3.googleusercontent.com/aida-public/AB6AXuAu8EvZ_YIRvB-bOhQk9EdoI9F4CTyi-iY0WOSOLISH3B9VP9VCYUXDcNkxThpvRTO9zYJXBplvjEq0Nk5gTmzuKUl6uIFKzhFeXiOCW4axJYWqYgKXqtm9aBXzuU662CkkofayY5LO3Y0iow46wVGnHx7IkcPyL3i86mL6LZGqboSc9RyAcA9SaXaZl5WMkMVTQaEyPkvDIHebiFbhqEr_cAGCDLQRRG1-YMD6bJf-8hmhUTbTVGU2DEAGggO8U7Gr502WvbqqiYo')}
                      className={`text-[10px] py-1 px-2.5 rounded border transition-all cursor-pointer ${profileAvatar.includes('EvZ_') ? 'bg-primary text-black font-bold border-primary' : 'bg-white/5 text-on-surface border-outline-variant/20 hover:bg-white/10'}`}
                    >
                      Cyber Neon Green Preset
                    </button>
                  </div>
                </div>
              </div>

              {/* Input Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-primary ml-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    placeholder="e.g. Moderator Alice"
                    className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-2.5 text-on-surface text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-primary ml-1">Email address</label>
                  <input 
                    type="email" 
                    required
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    placeholder="e.g. alice@eventhub.local"
                    className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-2.5 text-on-surface text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-primary ml-1">Role Permission</label>
                  <select
                    value={profileRole}
                    onChange={(e) => setProfileRole(e.target.value)}
                    className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-2 text-on-surface text-xs focus:ring-1 focus:ring-primary outline-none cursor-pointer"
                  >
                    <option value="Sr. Moderator">Senior Moderator role</option>
                    <option value="Chief Security Officer">Chief Security Officer Role</option>
                    <option value="Municipal Admin">Municipal Admin Role</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-primary ml-1">Custom Image URL</label>
                  <input 
                    type="url" 
                    value={profileAvatar}
                    onChange={(e) => setProfileAvatar(e.target.value)}
                    placeholder="Paste user image link here..."
                    className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-2.5 text-on-surface text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none font-mono"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex gap-3 justify-end border-t border-outline-variant/15">
                <button 
                  type="button"
                  onClick={() => setIsMyProfileModalOpen(false)}
                  className="px-4 py-2 border border-outline-variant/35 rounded-lg text-on-surface-variant hover:text-white hover:bg-white/5 transition text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-primary to-purple-500 hover:brightness-110 active:scale-95 text-black font-bold rounded-lg text-xs transition shadow-[0_0_15px_rgba(251,171,255,0.3)] cursor-pointer"
                >
                  Save Profile Details
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
