# Automated Operations

## X1 — SOP-07 Daily End-of-Day Update

Done: Completed lead management system, implemented automation endpoints, passed 10 automated tests | Blocked: none | Next: Verify production deployment | Hours:
[7 hrs]
## X2 — Daily Lead Reporting Automation

### Task

Generate and deliver a daily summary of customer enquiries
to the operations team.

### Trigger

A scheduled job runs every morning at 9:00 AM IST.

### Tools

- LeadDesk REST API
- MongoDB
- n8n or an external cron scheduler
- Email or team communication platform

### Workflow

1. The scheduler triggers the daily reporting workflow.
2. Send an authenticated GET request to /api/cron/daily.
3. Retrieve yesterday's lead counts by status and budget.
4. Validate the HTTP response and returned statistics.
5. Format the data into a readable daily report.
6. Deliver the report to the operations team.
7. Record whether the execution succeeded or failed.
8. Notify the responsible team member if execution fails.

### Human Verification

A team member checks whether the report was delivered,
whether the counts appear reasonable and whether
qualified leads require follow-up.

### Failure Detection

The automation is considered unsuccessful if:

- The API returns a non-200 status.
- The request times out.
- The response contains invalid data.
- The scheduled report is not delivered.

Failed requests should be retried and unresolved failures
should be reported to the responsible team member.

### Flowchart

Scheduled Trigger
       |
       v
Call Daily Summary API
       |
       v
Validate Response
       |
       +---- Failure ---> Retry ---> Notify Team
       |
     Success
       |
       v
Format Daily Report
       |
       v
Send Report to Team
       |
       v
Record Execution Status

Done: Completed automation features, automated tests and documentation, deployed application | Blocked: none | Next: Monitor deployment and address reviewer feedback | Hours: X