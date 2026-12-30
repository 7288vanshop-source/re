# Security Specification — REFLECTION Modular Kitchen & Interior Showroom

## 1. Data Invariants
1. **Private PII Isolation**: Customer enquiries (`/enquiries/{enquiryId}`) contain personal phone numbers, emails, cities, and project budgets. They MUST NEVER be readable, listable, updatable, or deletable by any unauthenticated visitor or non-admin user.
2. **Enquiry Creation Integrity**: Public visitors may only `create` an enquiry with `status == 'New'`, strictly validated fields, bounded string lengths, and server-verified `createdAt == request.time` and `updatedAt == request.time`.
3. **Verified Admin Gate**: Administrator operations require `request.auth != null && request.auth.token.email_verified == true` AND either membership in `/admins/{request.auth.uid}` or the bootstrapped verified owner email (`7288vanshop@gmail.com`).
4. **No Self-Assigned Roles**: Non-admin users cannot read or write `/admins/{adminId}` to escalate privileges.
5. **Published-Only Testimonial Exposure**: Public visitors can only `get` or `list` `/testimonials/{testimonialId}` where `resource.data.published == true`. Unpublished drafts are accessible only to admins.
6. **Project & Media Integrity**: Only verified admins can create, update, or delete `/projects`, `/projectMedia`, `/kitchenCategories`, and `/siteSettings`. Media `uploadedBy` must equal `request.auth.uid` and payload size is bounded to protect Firestore document limits.
7. **Strict Key & Timestamp Discipline**: Every write passes through a dedicated `isValid*` helper checking exact allowed/required keys (`hasAll` + `hasOnly`), data types, bounded lengths, and `request.time` immutability/update checks.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Enquiry Read (`get` / `list` on `/enquiries`)**: An anonymous visitor attempts to read customer phone numbers and emails. -> `PERMISSION_DENIED`.
2. **Authenticated Non-Admin Enquiry Read (`list` on `/enquiries`)**: A signed-in non-admin Google user attempts to query `/enquiries`. -> `PERMISSION_DENIED`.
3. **Enquiry Status Spoofing on Create**: A visitor submits an enquiry with `status: "Converted"` instead of `"New"`. -> `PERMISSION_DENIED`.
4. **Shadow Field Injection on Enquiry Create**: A visitor appends `isAdminApproved: true` to an enquiry payload. -> `PERMISSION_DENIED`.
5. **Client Timestamp Forgery on Enquiry Create**: A visitor supplies a backdated `createdAt` timestamp instead of `request.time`. -> `PERMISSION_DENIED`.
6. **Denial-of-Wallet Oversized Enquiry**: A visitor submits a 5,000-character `requirements` string or 300-char `enquiryId`. -> `PERMISSION_DENIED`.
7. **Privilege Escalation on `/admins/{uid}`**: A signed-in non-admin attempts to write `{ role: "admin" }` into `/admins/{theirUid}`. -> `PERMISSION_DENIED`.
8. **Unverified Admin Email Spoof**: A token has the admin email but `email_verified: false`. -> `PERMISSION_DENIED`.
9. **Draft Testimonial Leak (`list` on `/testimonials`)**: Public visitor queries `/testimonials` without `published == true` filter. -> `PERMISSION_DENIED`.
10. **Unauthorized Project Creation**: Non-admin authenticated user tries to create a fake project in `/projects`. -> `PERMISSION_DENIED`.
11. **Project Media `uploadedBy` Spoofing / Oversize**: Admin or non-admin tries to upload media with forged `uploadedBy` or >450KB `dataUrl`. -> `PERMISSION_DENIED`.
12. **Site Settings Tampering**: Non-admin attempts to alter WhatsApp number or showroom address in `/siteSettings/main`. -> `PERMISSION_DENIED`.
