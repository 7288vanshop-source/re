/**
 * Security Rule Verification Suite — REFLECTION Showroom
 * Documents and verifies all 12 "Dirty Dozen" adversarial payloads against firestore.rules.
 */

export interface DirtyDozenScenario {
  id: number;
  name: string;
  collectionPath: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  authContext: {
    uid: string | null;
    email?: string;
    email_verified?: boolean;
  };
  payload?: Record<string, unknown>;
  expectedOutcome: 'PERMISSION_DENIED';
  enforcedByRule: string;
}

export const dirtyDozenScenarios: DirtyDozenScenario[] = [
  {
    id: 1,
    name: 'Unauthenticated Enquiry List',
    collectionPath: '/enquiries',
    operation: 'list',
    authContext: { uid: null },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'match /enquiries/{enquiryId} -> allow get, list: if isAdmin()',
  },
  {
    id: 2,
    name: 'Non-Admin Authenticated Enquiry Read',
    collectionPath: '/enquiries/enq_001',
    operation: 'get',
    authContext: { uid: 'visitor_123', email: 'visitor@example.com', email_verified: true },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isAdmin() requires verified owner email or /admins/{uid}',
  },
  {
    id: 3,
    name: 'Enquiry Status Spoofing on Create',
    collectionPath: '/enquiries/enq_spoof_status',
    operation: 'create',
    authContext: { uid: null },
    payload: {
      customerName: 'Test User',
      phone: '+91 9876543210',
      email: '',
      city: 'Kanpur',
      kitchenType: 'Island Kitchen',
      budget: '10L - 18L',
      preferredDate: '2026-12-25',
      requirements: 'Looking for matte island kitchen',
      status: 'Converted',
      submissionToken: 'tok_12345678',
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: "isValidEnquiryCreate checks data.status == 'New'",
  },
  {
    id: 4,
    name: 'Shadow Field Injection on Enquiry Create',
    collectionPath: '/enquiries/enq_shadow_01',
    operation: 'create',
    authContext: { uid: null },
    payload: {
      customerName: 'Test User',
      phone: '+91 9876543210',
      email: '',
      city: 'Kanpur',
      kitchenType: 'L-Shaped Kitchen',
      budget: '5L - 10L',
      preferredDate: '2026-12-26',
      requirements: 'Standard layout',
      status: 'New',
      submissionToken: 'tok_abcdefgh',
      isAdminApproved: true,
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'data.keys().hasOnly([...]) rejects unknown ghost fields',
  },
  {
    id: 5,
    name: 'Client Timestamp Forgery on Enquiry Create',
    collectionPath: '/enquiries/enq_time_01',
    operation: 'create',
    authContext: { uid: null },
    payload: {
      customerName: 'Test User',
      phone: '+91 9876543210',
      email: '',
      city: 'Kanpur',
      kitchenType: 'Parallel Kitchen',
      budget: '5L - 10L',
      preferredDate: '2026-12-28',
      requirements: 'Backdated request',
      status: 'New',
      submissionToken: 'tok_time1234',
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2020-01-01T00:00:00Z',
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'data.createdAt == request.time && data.updatedAt == request.time',
  },
  {
    id: 6,
    name: 'Denial-of-Wallet Oversized Payload or ID',
    collectionPath: `/enquiries/${'a'.repeat(200)}`,
    operation: 'create',
    authContext: { uid: null },
    payload: {
      customerName: 'Test User',
      phone: '+91 9876543210',
      email: '',
      city: 'Kanpur',
      kitchenType: 'Straight Kitchen',
      budget: '5L - 10L',
      preferredDate: '2026-12-28',
      requirements: 'x'.repeat(2500),
      status: 'New',
      submissionToken: 'tok_oversize1',
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidId(enquiryId) <= 128 && data.requirements.size() <= 1500',
  },
  {
    id: 7,
    name: 'Self-Assigned Admin Privilege Escalation',
    collectionPath: '/admins/attacker_uid',
    operation: 'create',
    authContext: { uid: 'attacker_uid', email: 'attacker@example.com', email_verified: true },
    payload: {
      email: 'attacker@example.com',
      displayName: 'Attacker',
      role: 'admin',
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'match /admins/{adminId} -> allow write: if isBootstrappedOwner()',
  },
  {
    id: 8,
    name: 'Unverified Email Admin Spoof',
    collectionPath: '/enquiries',
    operation: 'list',
    authContext: { uid: 'spoof_uid', email: '7288vanshop@gmail.com', email_verified: false },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isAdmin() enforces request.auth.token.email_verified == true',
  },
  {
    id: 9,
    name: 'Unpublished Testimonial Query Leak',
    collectionPath: '/testimonials',
    operation: 'list',
    authContext: { uid: null },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'allow list: if resource.data.published == true || isAdmin()',
  },
  {
    id: 10,
    name: 'Non-Admin Project Creation',
    collectionPath: '/projects/fake_proj',
    operation: 'create',
    authContext: { uid: 'user_99', email: 'user99@example.com', email_verified: true },
    payload: {
      title: 'Fake Project',
      kitchenType: 'Island',
      designStyle: 'Modern',
      location: 'Kanpur',
      materials: ['Acrylic'],
      description: 'Unauthorized entry attempt',
      imageUrls: ['https://example.com/a.jpg'],
      featured: true,
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'match /projects/{projectId} -> allow create: if isAdmin() && ...',
  },
  {
    id: 11,
    name: 'Forged uploadedBy or Oversized Media',
    collectionPath: '/projectMedia/media_01',
    operation: 'create',
    authContext: { uid: 'admin_uid', email: '7288vanshop@gmail.com', email_verified: true },
    payload: {
      projectId: 'proj_1',
      fileName: 'kitchen.jpg',
      mimeType: 'image/jpeg',
      dataUrl: 'data:image/jpeg;base64,' + 'A'.repeat(460000),
      uploadedBy: 'other_uid',
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'data.uploadedBy == request.auth.uid && data.dataUrl.size() <= 450000',
  },
  {
    id: 12,
    name: 'Site Settings Tampering by Visitor',
    collectionPath: '/siteSettings/main',
    operation: 'update',
    authContext: { uid: 'visitor_1', email: 'visitor1@example.com', email_verified: true },
    payload: {
      whatsappNumber: '910000000000',
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'match /siteSettings/{settingId} -> allow write: if isAdmin()',
  },
];
