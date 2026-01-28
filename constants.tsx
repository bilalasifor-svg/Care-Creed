import React from 'react';
import { 
  FileText, 
  GitBranch, 
  Code, 
  Shield, 
  Rocket, 
  Wrench,
  MonitorPlay,
  Monitor,
  Smartphone
} from 'lucide-react';
import { Phase, TabContent } from './types';

export const PHASES: Phase[] = [
  {
    id: 1,
    title: 'PLANNING',
    icon: FileText,
    status: 'Complete',
    progress: 100,
    color: 'emerald',
    bgGradient: 'from-emerald-900/40 to-teal-900/40',
    iconBg: 'bg-emerald-500',
    items: ['Functional Mapping', 'Requirement Analysis'],
    milestone: 'SPEC SIGNED'
  },
  {
    id: 2,
    title: 'DESIGN',
    icon: GitBranch,
    status: 'Complete',
    progress: 100,
    color: 'cyan',
    bgGradient: 'from-cyan-900/40 to-blue-900/40',
    iconBg: 'bg-cyan-500',
    items: ['Figma Prototypes', 'UX Flows'],
    milestone: 'UI FREEZE'
  },
  {
    id: 3,
    title: 'CORE DEV',
    icon: Code,
    status: 'Complete',
    progress: 100,
    color: 'indigo',
    bgGradient: 'from-indigo-900/40 to-blue-900/40',
    iconBg: 'bg-indigo-500',
    items: ['Module Scaffolding', 'Core Logic Implementation'],
    milestone: 'ALPHA PRODUCTION READY'
  },
  {
    id: 4,
    title: 'QA',
    icon: Shield,
    status: 'Complete',
    progress: 100,
    color: 'emerald',
    bgGradient: 'from-emerald-900/40 to-teal-900/40',
    iconBg: 'bg-emerald-500',
    items: ['Unit Testing', 'Integration Testing', 'Security Audit'],
    milestone: 'QA PASS'
  },
  {
    id: 5,
    title: 'DEV',
    icon: Rocket,
    status: 'Complete',
    progress: 100,
    color: 'fuchsia',
    bgGradient: 'from-fuchsia-900/40 to-purple-900/40',
    iconBg: 'bg-fuchsia-500',
    items: ['Live Deployment'],
    milestone: 'LIVE'
  },
  {
    id: 6,
    title: 'MAINTENANCE',
    icon: Wrench,
    status: 'Pending',
    progress: 0,
    color: 'rose',
    bgGradient: 'from-rose-900/40 to-pink-900/40',
    iconBg: 'bg-rose-500',
    items: ['SLA Monitoring'],
    milestone: 'STABLE'
  }
];

export const TAB_CONTENT: TabContent = {
  prototypes: [
    { 
      name: 'Admin', 
      status: 'complete', 
      description: 'Comprehensive administrative control panel for facility management and oversight.',
      figmaLink: 'https://www.figma.com/proto/ObCAiBPojf0gRbYIsIp1b7/Care-Library-Admin?page-id=0%3A1&node-id=7%3A28193&viewport=1513%2C-3908%2C0.45&scaling=scale-down&starting-point-node-id=7%3A10145&show-proto-sidebar=1'
    },
    { 
      name: 'Care Coordinator', 
      status: 'complete', 
      description: 'Role-specific interface for shift scheduling and personnel coordination.',
      figmaLink: 'https://www.figma.com/proto/ZbO8gIfMw1RQmMLCEeyxw2/FARIKHA?page-id=3536%3A22786&node-id=3685%3A38794&viewport=-54%2C319%2C0.08&scaling=scale-down&starting-point-node-id=3536%3A23255'
    },
    { 
      name: 'Carer', 
      status: 'complete', 
      description: 'Mobile-first platform for carers to manage shifts, locations, and sign-offs.',
      figmaLink: 'https://www.figma.com/proto/bgTVxiHdg5aETC70d6IAUh/USMAN?page-id=22%3A476&node-id=1412%3A35067&viewport=2939%2C-2681%2C0.16&scaling=contain&starting-point-node-id=1412%3A35067&show-proto-sidebar=1'
    },
    { 
      name: 'Client Portal', 
      status: 'complete', 
      description: 'Dedicated interface for clients to request care and track billing.',
      figmaLink: 'https://www.figma.com/proto/bgTVxiHdg5aETC70d6IAUh/USMAN?page-id=1841%3A35399&node-id=2365%3A55493&viewport=3078%2C-3026%2C0.3&scaling=contain&starting-point-node-id=2783%3A63258'
    }
  ],
  documentations: [
    { 
      name: '03_ Project Vision / Project Scope', 
      status: 'complete', 
      description: 'The vision is to bring humane, holistic care satisfying physical and social needs.', 
      fullContent: `Vision\nThe vision of the product is to bring the high level of humane, holistic care that satisfies a person's physical and social needs. Our product provide the highest quality of care and service to all our customers. We assist people by providing physical ability, dementia care, mental health and secure units. It is also a recruitment platform working towards individual placement.`
    },
    { 
      name: 'Purpose of the Project', 
      status: 'complete', 
      description: 'Revolutionizing healthcare using smart digital technology and machine learning.',
      fullContent: `Purpose of the Project\nThe purpose of the project is to change the way healthcare is planned, provided, and received, which is revolutionising healthcare. Our smart, digital technology uses data and machine learning to empower individuals who provide care while also improving the results for those who receive it.\n\nWe relieve caregivers of the stress of 'pen and paper' labour and eliminate superfluous administrative tasks, allowing them to focus on what they do best caring. we collaborate with the agency to promote and protect the health and social well-being.`
    },
    { 
      name: 'What Problems the Project Will Solve', 
      status: 'complete', 
      description: 'Addressing gaps in existing platforms like Trinity Homecare for Cancer and Palliative care.',
      fullContent: `What Problems the Project Will Solve\nThere are only one company that have offered similar services, Trinity Homecare. But, based on research of the current market, we can establish the following problems that exist in the current systems:\n\n1. The existing experiences do not give all services in one platform, for example, Cancer care which is not provided by any other.\n2. The application is providing medication assistance which is to provide a consistent and standardized approach to assistance services. It is to eliminate the nurse usage and provide accurate assistance with the medications.\n3. Palliative care is a type of medical treatment for those who are suffering from a terminal illness. This sort of treatment focuses on alleviating the illness's symptoms and stress. Palliative care is based on the patient's needs rather than their prognosis. It can be given at any age and at any stage of a serious illness, and it can be given in conjunction with curative treatment.`
    },
    { 
      name: 'Platform Architecture & Roles', 
      status: 'complete', 
      description: 'Role-specific ecosystem for Carer Admins, Users, Referrers, and Organizations.',
      fullContent: `Project Vision & Implementation\nExpanding on the statement of work, By providing a platform, this project will attempt to address a market situation (through a web app, mobile app) via which customers can search for exceptional care service, therefore it recognises and respond to individual needs of users.\n\nThis project will be a comprehensive solution to the problems mentioned as it will include the following:\n\n• Carer admin will have access to a profile/dashboard designed for them and their role will revolve around Agency Decision Making (ADM) and Director, Registered Manager\n• The profile/dashboard for the users who wants to access carers profile. This profile is for customers who wants to access all the services provided such as medical assistance, Call-in service, 24 hour care, elderly care and more.\n• The profile/account is for the customers (referrer) who wants to refer. The carer referrer and client referrer are two various categories where users can attribute to users.\n• Other account is for the employees in our organisation and individual client where the profile/dashboard can designed for them and their role is to refers other organisation/individuals to us.`
    }
  ],
  webApp: [
    { name: 'User Account', status: 'complete', description: 'Centralized authentication system.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Dashboard', status: 'complete', description: 'Real-time analytics and management hub.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Manage User', status: 'complete', description: 'Comprehensive user role management.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'User Profile', status: 'complete', description: 'Individual carer profile management.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'User Profile (Client)', status: 'complete', description: 'Client-side profile and data access.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Client Manager', status: 'complete', description: 'CRM for clinical facility clients.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Onboarding', status: 'complete', description: 'Digitalized facility and staff onboarding.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Staff Manager', status: 'complete', description: 'HR and personnel management engine.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Staff Allocation', status: 'complete', description: 'Smart rostering and shift assignments.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Staff Booking', status: 'complete', description: 'On-demand shift booking interface.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Booking Calendar', status: 'complete', description: 'Personalized interactive schedule.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Shift Manager', status: 'complete', description: 'In-app shift lifecycle management.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Unpublished Shifts', status: 'complete', description: 'Marketplace for available shifts.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Finance', status: 'complete', description: 'Billing, payroll, and financial tracking.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Reports', status: 'complete', description: 'Regulatory and performance reporting.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Settings', status: 'complete', description: 'Global system configuration.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Help Desk', status: 'complete', description: 'Ticketing and support integration.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Audit Logs', status: 'complete', description: 'Secure technical event tracking.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Manage Notifications', status: 'complete', description: 'Alert management for all user roles.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Ratings & Feedback', status: 'complete', description: 'Care quality feedback loops.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Shift Details', status: 'complete', description: 'Comprehensive shift requirements view.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'My Calendar', status: 'complete', description: 'Carer availability and work history.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Training', status: 'complete', description: 'Digitalized certification and assessments.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Manage Course', status: 'complete', description: 'Education and course configuration.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Trainee Info', status: 'complete', description: 'Personal education tracking.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Webinar', status: 'complete', description: 'Interactive training session manager.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Booking Calendar (Client)', status: 'complete', description: 'Client-facing appointment manager.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Manage Shifts', status: 'complete', description: 'Coordination and shift swapping.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'User Management', status: 'complete', description: 'System-wide account administration.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Preferences', status: 'complete', description: 'User-specific application settings and defaults.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' }
  ],
  mobileApp: [
    { name: 'Dashboard', status: 'complete', description: 'Mobile analytics and quick oversight.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'IT Help Desk', status: 'complete', description: 'In-app technical support portal.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Whistle Blowing', status: 'complete', description: 'Anonymous compliance reporting channel.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Finance', status: 'complete', description: 'Personal earnings and expense management.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Reports', status: 'complete', description: 'Mobile-view compliance and activity reports.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'User Profile', status: 'complete', description: 'Personal settings and identity management.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' },
    { name: 'Manage Shift', status: 'complete', description: 'Schedule coordination and shift actions.', feStatus: 'complete', beStatus: 'complete', intStatus: 'complete' }
  ]
};

export const TABS = [
  { id: 'documentations', label: 'Project Vision', icon: FileText },
  { id: 'prototypes', label: 'Role Prototypes', icon: MonitorPlay },
  { id: 'webApp', label: 'Web App Modules', icon: Monitor },
  { id: 'mobileApp', label: 'Mobile App Modules', icon: Smartphone }
];