# LeadDesk Operations Guide

## 1. What Runs Automatically?

### Duplicate Enquiry Protection

When a customer submits an enquiry using an email address
or phone number already submitted within the last 24 hours,
the existing record is updated instead of creating a new one.

### Spam Protection

Suspicious submissions are discarded automatically.
Repeated submissions from the same IP address are limited.

### Qualified Lead Notifications

When an administrator marks a lead as Qualified, LeadDesk
sends its details to a configured external service.

If delivery fails, the system retries up to three times
after the initial attempt.

The lead remains Qualified even if notification delivery fails.

### Daily Lead Summary

LeadDesk provides a protected daily reporting endpoint
that returns yesterday's enquiry counts by status and budget.

An external scheduler can call this endpoint automatically.
The reporting period uses UTC.

## 2. How to Identify a Failure

| Problem | How to identify it |
|---|---|
| Application unavailable | Website or dashboard does not load |
| Webhook failure | Qualified lead notification is not received |
| Daily report failure | Report is missing or the API returns an error |
| Database failure | Enquiries cannot be submitted or retrieved |

## 3. What to Do When Something Fails

1. Refresh the application and check whether it is accessible.
2. Check the hosting dashboard for service availability.
3. Contact the responsible technical team member.
4. Ask them to review backend logs and environment settings.
5. Verify the affected operation after the issue is resolved.

Do not repeatedly submit the same enquiry or change a lead's
status merely to retry a failed notification.

## 4. Current Limitations

- Webhook retries run inside the backend process.
- Pending retries may be lost if the backend restarts.
- Failed notifications require technical assistance.
- An external scheduler must be configured for automatic
  daily report delivery.
- The application currently uses a shared admin account.

## Production Deployment

- Frontend: YOUR_VERCEL_URL
- Backend: YOUR_RENDER_URL
- Database: MongoDB Atlas

## Checking Application Availability

Open the live application URL to access LeadDesk.

If the application is temporarily slow, wait for the
backend service to start and retry.

The backend health endpoint is available at:

YOUR_RENDER_URL/api/health

## Administrator Access

The administrator password is provided separately.
Credentials must not be stored in public documentation.

## Hosting Limitations

The backend uses a free hosting instance that may
become inactive when unused.

Webhook retries run within the backend process.
Automatic daily report delivery requires an external
scheduler to call the protected daily summary endpoint.