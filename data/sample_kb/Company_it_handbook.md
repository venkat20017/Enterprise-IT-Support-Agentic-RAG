# NOVA TECHNOLOGIES
# Internal IT Support Knowledge Base

**Document ID:** NOVA-IT-KB-001  
**Document Version:** 1.0  
**Document Type:** Internal IT Knowledge Base  
**Organization:** Nova Technologies  
**Document Owner:** IT Operations Department  
**Last Updated:** December 2026  
**Classification:** Internal Use Only  
**Status:** Active  
**Applies To:** All employees, contractors, interns, and authorized third-party users.

---

# 1. Company Overview

## 1.1 About Nova Technologies

Nova Technologies is a fictional mid-sized enterprise technology company providing software development, cloud infrastructure, consulting, financial technology, and business process automation services.

The organization operates across multiple locations and employs approximately 1,200 employees.

Nova uses centralized IT services to manage employee devices, applications, network infrastructure, identity management, cybersecurity, and technical support.

## 1.2 Organizational Departments

Nova Technologies consists of the following departments:

1. Human Resources (HR)
2. Finance and Accounting
3. Engineering and Software Development
4. Sales and Business Development
5. Marketing
6. Operations and Administration
7. Customer Support
8. Legal and Compliance
9. Data Science and Analytics
10. Information Technology (IT)
11. Procurement
12. Executive Management

Each department has different technology requirements, application permissions, security responsibilities, and IT support needs.

## 1.3 IT Support Mission

The IT Support Department is responsible for maintaining reliable, secure, and accessible technology services across Nova Technologies.

Its primary responsibilities include:

- Providing technical assistance to employees.
- Managing employee laptops and desktops.
- Maintaining network connectivity.
- Managing user accounts and access permissions.
- Supporting business-critical applications.
- Troubleshooting hardware and software problems.
- Managing cybersecurity incidents.
- Supporting onboarding and offboarding.
- Maintaining IT infrastructure.
- Managing software licenses.
- Monitoring system availability.
- Ensuring business continuity.

---

# 2. IT Support Department Structure

## 2.1 IT Support Teams

Nova's IT department is divided into specialized teams.

### Level 1 Support (L1)

L1 handles basic employee technical issues and first-line troubleshooting.

Responsibilities:

- Password reset assistance.
- Account unlock requests.
- Basic laptop troubleshooting.
- Printer connectivity issues.
- Wi-Fi connectivity issues.
- Email configuration assistance.
- Software installation requests.
- Ticket creation and categorization.
- Initial incident investigation.

Example:

An employee cannot access Outlook. L1 checks internet connectivity, account status, and application availability before escalating if necessary.

### Level 2 Support (L2)

L2 handles technical problems requiring deeper investigation.

Responsibilities:

- Operating system troubleshooting.
- VPN configuration.
- Network troubleshooting.
- Application configuration.
- Active Directory troubleshooting.
- Device performance issues.
- Software deployment.
- Email server troubleshooting.
- Permission-related problems.

Example:

An employee can access the internet but cannot connect to the corporate VPN. L2 investigates VPN configuration, authentication logs, and network policies.

### Level 3 Support (L3)

L3 handles advanced infrastructure and engineering problems.

Responsibilities:

- Server administration.
- Cloud infrastructure management.
- Database troubleshooting.
- Network architecture.
- Application backend failures.
- Identity infrastructure.
- Security infrastructure.
- Complex integration issues.
- Root cause analysis.

Example:

Multiple employees cannot access an internal application because its backend database is unavailable. L3 investigates the database and application infrastructure.

### IT Security Team

Responsibilities:

- Security incident investigation.
- Endpoint protection.
- Malware investigation.
- Phishing incident response.
- Security policy enforcement.
- Access monitoring.
- Vulnerability management.
- Data protection.
- Security audits.

### IT Infrastructure Team

Responsibilities:

- Server management.
- Cloud infrastructure.
- Network infrastructure.
- Backup management.
- Storage management.
- Infrastructure monitoring.
- Disaster recovery.

### IT Asset Management Team

Responsibilities:

- Laptop allocation.
- Desktop allocation.
- Hardware inventory.
- Asset tracking.
- Device replacement.
- Software license tracking.
- Hardware return during employee offboarding.

---

# 3. Department-Wise IT Requirements

# 3.1 Human Resources Department

## Department Overview

The HR department manages employee recruitment, employee records, attendance, payroll coordination, onboarding, and employee lifecycle activities.

## Applications Used

- Workday – HR management.
- Microsoft 365 – Email and collaboration.
- Microsoft Teams – Internal communication.
- SharePoint – HR document storage.
- Employee Self-Service Portal – Employee information.
- DocuSign – Digital signatures.

## Common IT Requests

**Request HR-001: New Employee Account Creation**

Description: HR requires a new employee account before the employee's joining date.

Required information:

- Employee full name.
- Employee ID.
- Department.
- Designation.
- Reporting manager.
- Joining date.
- Office location.
- Required application access.

Approval: HR manager and hiring manager.

Resolution process:

1. HR submits an onboarding request.
2. IT verifies employee information.
3. IT creates the corporate account.
4. IT assigns the required licenses.
5. IT configures email and Microsoft Teams.
6. IT provides laptop and access instructions.
7. Employee receives initial login instructions through an approved secure channel.

**Request HR-002: HR Application Access**

Description: HR employees require access to employee management systems.

Approval: HR manager.

Security requirement: Employee records must only be accessible to authorized HR personnel.

**Request HR-003: Employee Information Access**

Description: An HR employee cannot access employee records.

Troubleshooting:

1. Verify the employee's account status.
2. Check application availability.
3. Verify assigned permissions.
4. Confirm the employee belongs to the correct HR access group.
5. Escalate to the application administrator if access remains unavailable.

## HR Security Requirements

- Employee personal information must remain confidential.
- Salary information must only be accessible to authorized personnel.
- HR documents must not be shared through personal email accounts.
- Employee records must be stored in approved corporate systems.
- Access must be removed when employees leave the organization.

---

# 3.2 Finance and Accounting Department

## Department Overview

The Finance department handles company financial operations, invoices, employee reimbursements, vendor payments, budgeting, and financial reporting.

## Applications Used

- SAP – Enterprise resource planning.
- Oracle Financials – Financial management.
- Microsoft Excel – Financial analysis.
- Microsoft 365 – Communication.
- Power BI – Financial reporting.
- Banking Portal – Authorized financial transactions.

## Common IT Requests

**Request FIN-001: SAP Access Request**

Description: Finance employees require SAP access for financial operations.

Required information:

- Employee ID.
- Department.
- SAP module required.
- Business justification.
- Access duration.

Approval:

1. Reporting manager.
2. Finance department manager.
3. SAP application owner.

Resolution process:

1. Employee submits an access request.
2. Manager validates the business requirement.
3. Application owner reviews the requested role.
4. IT assigns approved permissions.
5. Employee verifies access.

Security requirement: Employees must only receive permissions required for their job responsibilities.

**Request FIN-002: Financial Report Access**

Description: Finance employees cannot access financial reports.

Troubleshooting:

1. Verify account status.
2. Check application availability.
3. Verify report permissions.
4. Check department-level access.
5. Escalate to the SAP or reporting administrator.

**Request FIN-003: Excel License Issue**

Description: Microsoft Excel displays an activation or licensing error.

Resolution:

1. Verify the employee's Microsoft 365 license.
2. Confirm the employee is signed in using the corporate account.
3. Check subscription status.
4. Retry activation.
5. Escalate to Microsoft 365 administration if unresolved.

## Finance Security Requirements

- Financial information is classified as confidential.
- Banking credentials must never be shared.
- Financial applications require MFA.
- Payment approval permissions must be restricted.
- Financial data exports must follow company data protection policies.
- Finance employees must report suspicious financial emails immediately.

---

# 3.3 Engineering and Software Development Department

## Department Overview

The Engineering department develops, tests, deploys, and maintains software applications.

## Applications Used

- GitHub Enterprise – Source code management.
- GitLab – CI/CD.
- Jira – Project management.
- Visual Studio Code – Development environment.
- Docker – Containerization.
- Kubernetes – Container orchestration.
- AWS – Cloud infrastructure.
- Jenkins – Build automation.
- SonarQube – Code quality analysis.
- Postman – API testing.

## Common IT Requests

**Request ENG-001: GitHub Repository Access**

Description: Developers require access to a specific source code repository.

Required information:

- Employee ID.
- Repository name.
- Access level.
- Project name.
- Business justification.
- Project manager.

Approval:

1. Project manager.
2. Repository owner.
3. IT administrator, where applicable.

Access levels:

- Read: View source code.
- Write: Modify and push code.
- Maintain: Manage repository settings and workflows.
- Admin: Full repository administration.

Resolution:

1. Validate the employee's identity.
2. Verify project membership.
3. Obtain repository owner approval.
4. Assign the appropriate access level.
5. Confirm repository access.

**Request ENG-002: Docker Installation**

Description: A developer requires Docker Desktop for local development.

Approval: Engineering manager.

Resolution:

1. Verify the employee's development role.
2. Check device compatibility.
3. Confirm software licensing and security requirements.
4. Install the approved version.
5. Verify Docker functionality.

**Request ENG-003: AWS Access Request**

Description: Engineers require access to AWS resources.

Required information:

- AWS account or environment.
- Project name.
- Required service.
- Access level.
- Business justification.

Approval:

1. Engineering manager.
2. Cloud infrastructure owner.
3. Security team for privileged access.

Security requirement: Production infrastructure access must be restricted and monitored.

**Request ENG-004: Git Push Failure**

Description: A developer cannot push changes to a Git repository.

Troubleshooting:

1. Verify internet connectivity.
2. Confirm repository URL.
3. Verify Git authentication.
4. Check repository permissions.
5. Check branch protection rules.
6. Review SSH key or token configuration.
7. Escalate to repository administration if necessary.

**Request ENG-005: CI/CD Pipeline Failure**

Description: A development pipeline fails during build or deployment.

Troubleshooting:

1. Identify the failed pipeline stage.
2. Review build logs.
3. Check dependency availability.
4. Verify environment variables and secrets configuration.
5. Check runner availability.
6. Identify whether the issue is code-related or infrastructure-related.
7. Escalate infrastructure failures to L3.

## Engineering Security Requirements

- Source code must remain in approved repositories.
- API keys must never be committed to Git.
- Production access requires explicit authorization.
- Personal GitHub accounts must not be used for company source code.
- Software installation must follow approved IT policies.
- Developers must not bypass security controls.

---

# 3.4 Sales and Business Development Department

## Department Overview

The Sales department manages customer relationships, sales opportunities, proposals, contracts, and revenue generation.

## Applications Used

- Salesforce – Customer relationship management.
- Microsoft Outlook – Email communication.
- Microsoft Teams – Meetings.
- Zoom – Customer meetings.
- Power BI – Sales reporting.
- DocuSign – Contract signing.

## Common IT Requests

**Request SALES-001: Salesforce Access**

Description: Sales employees require access to Salesforce.

Approval: Sales manager and Salesforce application owner.

Resolution:

1. Verify employee details.
2. Confirm sales team membership.
3. Obtain manager approval.
4. Assign the appropriate Salesforce profile.
5. Verify access.

**Request SALES-002: Customer Data Access**

Description: A sales employee requires access to customer records.

Approval: Sales manager.

Security requirement: Customer information must only be accessible to authorized employees.

**Request SALES-003: Outlook Email Synchronization**

Description: Outlook is not synchronizing emails.

Troubleshooting:

1. Verify internet connectivity.
2. Check Microsoft 365 service status.
3. Verify account authentication.
4. Check mailbox storage.
5. Restart Outlook.
6. Escalate to the messaging team if the issue persists.

**Request SALES-004: Zoom Meeting Issues**

Description: Sales employees experience audio or video issues during customer meetings.

Troubleshooting:

1. Verify microphone permissions.
2. Verify camera permissions.
3. Check internet connectivity.
4. Confirm the correct audio device.
5. Update the Zoom application.
6. Escalate if the issue persists.

## Sales Security Requirements

- Customer information must not be shared externally without authorization.
- Sales CRM credentials must remain confidential.
- Customer contracts must be stored in approved systems.
- Employees must report suspicious customer communications.

---

# 3.5 Marketing Department

## Department Overview

The Marketing department manages advertising campaigns, brand communication, social media, website content, and marketing analytics.

## Applications Used

- Canva Enterprise – Design and content creation.
- Adobe Creative Cloud – Graphic design.
- Google Analytics – Website analytics.
- HubSpot – Marketing automation.
- Meta Business Suite – Social media management.
- WordPress – Website management.
- Microsoft 365 – Communication.

## Common IT Requests

**Request MKT-001: Canva Access**

Description: Marketing employees require access to Canva Enterprise.

Approval: Marketing manager.

Resolution:

1. Verify employee identity.
2. Confirm marketing team membership.
3. Assign an approved license.
4. Add the employee to the appropriate workspace.

**Request MKT-002: Adobe Creative Cloud Installation**

Description: A designer requires Adobe Photoshop or Illustrator.

Approval: Marketing manager and software license administrator.

Resolution:

1. Verify business requirement.
2. Check available licenses.
3. Obtain approval.
4. Install approved software.
5. Verify activation.

**Request MKT-003: Website Publishing Access**

Description: Marketing employees require access to publish website content.

Approval: Marketing manager and website administrator.

Security requirement: Administrative website permissions must be restricted.

**Request MKT-004: Marketing Analytics Access**

Description: Employees cannot access Google Analytics or HubSpot reports.

Troubleshooting:

1. Verify account identity.
2. Check workspace membership.
3. Verify role permissions.
4. Confirm application availability.
5. Escalate to the application owner.

## Marketing Security Requirements

- Brand assets must be stored in approved repositories.
- Social media accounts must use company-managed access.
- Customer data must follow privacy requirements.
- Website administrative credentials must not be shared.

---

# 3.6 Operations and Administration Department

## Department Overview

Operations manages workplace facilities, office administration, business operations, employee coordination, and infrastructure-related administrative activities.

## Applications Used

- Microsoft 365.
- Microsoft Teams.
- ServiceNow.
- Facility Management System.
- Employee Attendance System.
- SharePoint.

## Common IT Requests

**Request OPS-001: Printer Access**

Description: Employees cannot print documents using office printers.

Troubleshooting:

1. Check printer power.
2. Verify network connectivity.
3. Check paper and toner.
4. Verify printer selection.
5. Restart the print spooler if necessary.
6. Escalate hardware failures to the facilities or hardware support team.

**Request OPS-002: Office Wi-Fi Access**

Description: Employees cannot connect to the corporate wireless network.

Troubleshooting:

1. Verify Wi-Fi is enabled.
2. Confirm the correct corporate SSID.
3. Check employee authentication.
4. Verify device compliance.
5. Forget and reconnect to the network.
6. Escalate persistent connectivity problems to L2.

**Request OPS-003: Access Card Issue**

Description: An employee cannot enter the office because their access card is not functioning.

Approval: Facilities or administration manager.

Resolution:

1. Verify employee identity.
2. Check employee active status.
3. Verify access card registration.
4. Check access permissions.
5. Escalate hardware issues to facilities.

## Operations Security Requirements

- Office access must be restricted to authorized individuals.
- Lost access cards must be reported immediately.
- Visitor access must follow company procedures.
- Employees must not share access cards.

---

# 3.7 Customer Support Department

## Department Overview

Customer Support handles customer complaints, service requests, technical issues, and customer communication.

## Applications Used

- Zendesk – Customer support ticketing.
- Salesforce – Customer information.
- Microsoft Teams – Internal communication.
- Knowledge Base Portal – Support documentation.
- Remote Support Tools – Authorized troubleshooting.

## Common IT Requests

**Request CS-001: Zendesk Access**

Description: Customer support employees require access to Zendesk.

Approval: Customer Support manager.

Resolution:

1. Verify employee details.
2. Confirm support team membership.
3. Assign the correct agent role.
4. Verify ticket access.

**Request CS-002: Customer Ticket Assignment Issue**

Description: Support tickets are not automatically assigned.

Troubleshooting:

1. Check the ticket assignment rules.
2. Verify agent availability.
3. Review routing configuration.
4. Check queue permissions.
5. Escalate automation failures to the application administrator.

**Request CS-003: Customer Support Application Downtime**

Description: Customer support agents cannot access Zendesk.

Troubleshooting:

1. Check internet connectivity.
2. Verify application availability.
3. Check authentication.
4. Determine whether the issue affects one user or multiple users.
5. Escalate widespread failures to L2 or the application owner.

## Customer Support Security Requirements

- Customer information must remain confidential.
- Support agents must verify customer identity before discussing sensitive account information.
- Customer data must not be downloaded unnecessarily.
- Remote access must use approved tools.

---

# 3.8 Legal and Compliance Department

## Department Overview

Legal and Compliance manages contracts, regulatory obligations, legal documentation, audits, and corporate compliance.

## Applications Used

- Microsoft 365.
- SharePoint.
- DocuSign.
- Contract Management System.
- Compliance Management Platform.
- Microsoft Purview.

## Common IT Requests

**Request LEG-001: Contract Management Access**

Description: Legal employees require access to the contract management system.

Approval: Legal manager and application owner.

**Request LEG-002: Confidential Document Access**

Description: An authorized legal employee requires access to restricted documents.

Approval:

1. Legal department manager.
2. Document owner.
3. Information Security, where required.

Security requirement: Confidential documents must only be accessible to explicitly authorized users.

**Request LEG-003: Audit Log Request**

Description: Legal or Compliance requires application access logs for an internal investigation.

Approval: Legal or Compliance manager and Security team.

Resolution:

1. Verify the investigation reference.
2. Validate the requester.
3. Obtain appropriate authorization.
4. Retrieve logs from approved systems.
5. Preserve evidence integrity.
6. Share logs through an approved secure channel.

## Legal Security Requirements

- Legal documents must be classified appropriately.
- Access to privileged legal information must be restricted.
- Audit records must not be modified.
- Document retention requirements must be followed.
- Confidential legal information must not be shared through unauthorized channels.

---

# 3.9 Data Science and Analytics Department

## Department Overview

The Data Science department develops machine learning models, analyzes business data, builds dashboards, and creates data-driven solutions.

## Applications Used

- Python.
- Jupyter Notebook.
- VS Code.
- Databricks.
- Snowflake.
- AWS S3.
- Power BI.
- Tableau.
- GitHub Enterprise.
- MLflow.

## Common IT Requests

**Request DS-001: Jupyter Notebook Access**

Description: Data scientists require access to Jupyter Notebook environments.

Approval: Data Science manager.

Resolution:

1. Verify employee identity.
2. Check device compatibility.
3. Install approved Python environment.
4. Configure required packages.
5. Verify notebook execution.

**Request DS-002: Snowflake Database Access**

Description: Data scientists require access to a Snowflake database.

Required information:

- Employee ID.
- Database name.
- Schema name.
- Required role.
- Business justification.

Approval:

1. Data Science manager.
2. Data owner.
3. Database administrator.

Security requirement: Production database access must be limited to approved personnel.

**Request DS-003: AWS S3 Access**

Description: Data scientists require access to datasets stored in S3.

Approval: Data Science manager and cloud resource owner.

Resolution:

1. Verify employee identity.
2. Validate dataset ownership.
3. Confirm access requirements.
4. Assign approved IAM permissions.
5. Verify access.

**Request DS-004: Python Package Installation**

Description: An employee requires a Python package for a project.

Troubleshooting:

1. Verify package source.
2. Check package security.
3. Verify compatibility.
4. Check corporate software restrictions.
5. Approve and install according to software policies.

## Data Science Security Requirements

- Production datasets must not be copied to personal devices.
- Sensitive customer data must be protected.
- API credentials must be stored securely.
- Cloud permissions must follow least privilege.
- Machine learning datasets must follow company data governance policies.

---

# 3.10 IT Department

## Department Overview

The IT department maintains enterprise technology systems and provides technical support to all business departments.

## Applications Used

- ServiceNow – IT service management.
- Active Directory – Identity management.
- Microsoft Entra ID – Cloud identity.
- Microsoft 365 – Productivity.
- Microsoft Intune – Device management.
- Defender for Endpoint – Endpoint security.
- AWS – Cloud infrastructure.
- Zabbix – Infrastructure monitoring.
- Jira – IT project management.

## Common IT Requests

**Request IT-001: Employee Password Reset**

Description: An employee has forgotten their corporate password.

Resolution:

1. Verify employee identity.
2. Confirm account status.
3. Follow the approved password reset process.
4. Ensure the employee creates a compliant password.
5. Confirm successful authentication.

Security requirement: Passwords must never be sent through unsecured communication channels.

**Request IT-002: Account Unlock**

Description: An employee account is locked after repeated failed login attempts.

Resolution:

1. Verify employee identity.
2. Check account lockout status.
3. Review authentication activity.
4. Unlock the account if legitimate.
5. Investigate suspicious activity before restoring access if compromise is suspected.

**Request IT-003: Laptop Allocation**

Description: A new employee requires a corporate laptop.

Resolution:

1. Verify onboarding request.
2. Check available inventory.
3. Assign an appropriate device.
4. Install the approved operating system.
5. Apply security policies.
6. Install required software.
7. Register the asset.
8. Record employee acknowledgment.

**Request IT-004: Software Installation**

Description: An employee requires software for business purposes.

Resolution:

1. Collect software name and version.
2. Verify business justification.
3. Check license availability.
4. Obtain manager approval.
5. Check security requirements.
6. Install approved software.

---

# 4. Enterprise IT Services

## 4.1 Identity and Access Management

Nova uses centralized identity management to control employee access.

Primary systems:

- Microsoft Active Directory.
- Microsoft Entra ID.
- Single Sign-On (SSO).
- Multi-Factor Authentication (MFA).

### Account Lifecycle

**Account Creation**

Triggered by an approved HR onboarding request.

**Account Modification**

Triggered by department transfers, designation changes, or permission updates.

**Account Suspension**

Triggered by security investigations or approved administrative actions.

**Account Deactivation**

Triggered by employee termination or contract expiration.

### Access Management Principles

1. Least Privilege: Employees receive only the access required for their jobs.
2. Role-Based Access Control: Permissions are assigned according to job roles.
3. Separation of Duties: Sensitive operations require appropriate authorization.
4. Periodic Access Review: Managers review access periodically.
5. Immediate Revocation: Unauthorized or unnecessary access must be removed promptly.

## 4.2 Email and Collaboration Services

Nova provides Microsoft 365 services.

Supported applications:

- Outlook.
- Microsoft Teams.
- SharePoint.
- OneDrive.
- Exchange Online.

Common problems:

- Email delivery failure.
- Mailbox quota exceeded.
- Outlook synchronization problems.
- Teams meeting connection issues.
- SharePoint permission errors.
- OneDrive synchronization failure.

### Email Troubleshooting Procedure

1. Verify internet connectivity.
2. Confirm the employee's account is active.
3. Check Microsoft 365 service availability.
4. Verify mailbox status.
5. Check email configuration.
6. Investigate email delivery logs if necessary.
7. Escalate unresolved problems to L2.

## 4.3 Network Services

Nova provides:

- Corporate Wi-Fi.
- Wired LAN.
- VPN.
- DNS.
- DHCP.
- Firewall services.
- Internet connectivity.

### VPN Troubleshooting

1. Verify internet connectivity.
2. Check VPN client installation.
3. Confirm employee credentials.
4. Verify MFA authentication.
5. Check VPN server availability.
6. Review VPN client logs.
7. Escalate persistent issues to network support.

### DNS Troubleshooting

1. Verify network connectivity.
2. Check DNS configuration.
3. Test hostname resolution.
4. Verify DNS server availability.
5. Escalate persistent resolution failures to L2 or L3.

## 4.4 Endpoint Management

Supported devices:

- Windows laptops.
- macOS laptops.
- Desktop computers.
- Corporate mobile devices.

Endpoint management responsibilities:

- Device enrollment.
- Operating system updates.
- Security patches.
- Antivirus protection.
- Disk encryption.
- Device compliance.
- Software deployment.
- Remote device management.

### Device Security Requirements

- Corporate devices must be enrolled in approved management systems.
- Disk encryption must remain enabled.
- Security updates must be installed.
- Employees must not disable endpoint protection.
- Lost or stolen devices must be reported immediately.

## 4.5 Cloud Infrastructure

Nova uses AWS for cloud infrastructure.

Services include:

- EC2.
- S3.
- RDS.
- IAM.
- CloudWatch.
- Lambda.
- VPC.

Cloud support responsibilities:

- IAM permission management.
- Cloud resource monitoring.
- Infrastructure troubleshooting.
- Storage management.
- Backup monitoring.
- Cost monitoring.
- Security configuration.

Production infrastructure changes require appropriate approval and change management.

---

# 5. IT Service Management (ITSM)

Nova uses ServiceNow as its centralized IT Service Management platform.

Employees can submit incidents and service requests through the IT Service Portal.

## 5.1 Incident Management

An incident is an unplanned interruption or degradation of an IT service.

Examples:

- Outlook is unavailable.
- VPN is not connecting.
- Laptop is not starting.
- Corporate Wi-Fi is unavailable.
- Internal applications are down.

Incident management objectives:

- Restore normal service as quickly as possible.
- Minimize business disruption.
- Communicate status to affected users.
- Escalate incidents appropriately.
- Document resolution details.

## 5.2 Service Request Management

A service request is a formal request for a standard IT service.

Examples:

- Request a new laptop.
- Request software installation.
- Request application access.
- Request a password reset.
- Request a shared mailbox.
- Request a printer.

## 5.3 Problem Management

A problem is the underlying cause of one or more incidents.

Example:

Multiple employees experience repeated VPN disconnections.

Individual incidents may be closed after service restoration, but IT investigates the underlying VPN infrastructure problem separately.

Problem management activities:

1. Identify recurring incidents.
2. Investigate root causes.
3. Document known errors.
4. Identify permanent solutions.
5. Monitor corrective actions.

## 5.4 Change Management

A change is an addition, modification, or removal that may affect IT services.

Examples:

- Firewall configuration changes.
- Server upgrades.
- Database migrations.
- Application deployments.
- Network infrastructure modifications.

Change categories:

**Standard Change:** Pre-approved, low-risk, repeatable activity.

**Normal Change:** Requires formal assessment and approval.

**Emergency Change:** Required to resolve critical incidents or serious security issues.

Production changes must be documented and authorized.

## 5.5 Knowledge Management

The IT team maintains knowledge articles to help employees and support engineers resolve common problems.

Each knowledge article should include:

- Article ID.
- Title.
- Description.
- Symptoms.
- Root cause.
- Resolution steps.
- Applicable department.
- Required permissions.
- Escalation team.
- Last updated date.

---

# 6. Incident Priority and SLA Policy

Nova classifies incidents according to business impact and urgency.

## 6.1 Priority Definitions

### P1 – Critical

Definition: A critical business service is unavailable or a major security incident is affecting the organization.

Examples:

- Company-wide network outage.
- Enterprise-wide email outage.
- Critical production system failure.
- Confirmed major cybersecurity incident.

Target response time: 15 minutes.

Target restoration time: 4 hours.

Escalation: Immediate notification to IT management and relevant technical teams.

### P2 – High

Definition: A major service is unavailable for a department or a significant group of employees.

Examples:

- Finance application unavailable.
- Multiple employees cannot connect to VPN.
- Department-wide application outage.

Target response time: 30 minutes.

Target restoration time: 8 business hours.

Escalation: L2 and relevant application owner.

### P3 – Medium

Definition: An individual employee or a limited group experiences a problem affecting normal productivity.

Examples:

- Outlook not synchronizing for one employee.
- Laptop performance issues.
- Application access problem.

Target response time: 4 business hours.

Target restoration time: 2 business days.

Escalation: L1 to L2 when necessary.

### P4 – Low

Definition: A minor issue or standard request with limited business impact.

Examples:

- Software installation request.
- General configuration assistance.
- Non-urgent access request.

Target response time: 1 business day.

Target fulfillment time: 5 business days.

Escalation: Standard service request workflow.

**Note:** These are fictional Nova policy targets. Actual resolution times depend on issue complexity, approval delays, vendor dependencies, and operational conditions. Security incidents follow the security response process.

## 6.2 SLA Summary

| Priority | Response Target | Restoration/Fulfillment Target |
|---|---|---|
| P1 | 15 minutes | 4 hours |
| P2 | 30 minutes | 8 business hours |
| P3 | 4 business hours | 2 business days |
| P4 | 1 business day | 5 business days |

---

# 7. IT Ticket Management Workflow

## 7.1 Ticket Creation

Employees can create tickets through:

- ServiceNow IT portal.
- IT support email.
- IT helpdesk phone.
- Approved internal support channel.

Required ticket information:

- Employee name.
- Employee ID.
- Department.
- Contact information.
- Issue description.
- Application or device affected.
- Business impact.
- Screenshot or error message, if appropriate.

## 7.2 Ticket Categorization

Tickets are categorized into:

1. Hardware.
2. Software.
3. Network.
4. Identity and Access.
5. Email and Collaboration.
6. Application Support.
7. Security.
8. Cloud Infrastructure.
9. Data and Database.
10. Service Request.

## 7.3 Ticket Assignment

The IT service management system routes tickets based on category, priority, service ownership, and support team availability.

Examples:

| Ticket Category | Assigned Team |
|---|---|
| Password Reset | L1 Support |
| Laptop Hardware Failure | Desktop Support |
| VPN Connectivity | Network Support |
| Salesforce Access | Application Support |
| AWS Access | Cloud Infrastructure |
| Malware Detection | Security Team |
| Database Failure | L3 / Database Team |
| Email Synchronization | Messaging Support |

## 7.4 Ticket Escalation

A ticket is escalated when:

- L1 cannot resolve the issue.
- The problem requires advanced technical expertise.
- The issue affects multiple employees.
- SLA targets are at risk.
- A security incident is suspected.
- A business-critical application is unavailable.

## 7.5 Ticket Closure

Before closing a ticket:

1. Confirm the issue is resolved.
2. Document the root cause where known.
3. Record troubleshooting steps.
4. Document the final resolution.
5. Obtain user confirmation where appropriate.
6. Close the ticket with the correct resolution code.

---

# 8. Access Request and Approval Matrix

Access to business applications must follow an approval process.

| Application | Requesting Department | Required Approval |
|---|---|---|
| Workday | HR | HR Manager |
| SAP | Finance | Finance Manager + Application Owner |
| Salesforce | Sales | Sales Manager + Application Owner |
| GitHub Enterprise | Engineering | Project Manager + Repository Owner |
| AWS | Engineering / Data Science | Manager + Cloud Owner |
| Snowflake | Data Science | Manager + Data Owner |
| Canva Enterprise | Marketing | Marketing Manager |
| Adobe Creative Cloud | Marketing | Marketing Manager |
| Zendesk | Customer Support | Support Manager |
| Contract Management System | Legal | Legal Manager + Application Owner |
| Microsoft 365 | All Departments | Manager / Standard Provisioning Policy |
| ServiceNow | IT | IT Manager |

**Important:** Approval does not automatically grant unrestricted access. IT must assign the minimum permissions necessary for the approved business purpose.

---

# 9. Employee Onboarding and Offboarding

## 9.1 Employee Onboarding

When a new employee joins Nova, HR initiates an onboarding request.

IT onboarding checklist:

- Create corporate user account.
- Assign employee email address.
- Configure MFA.
- Assign Microsoft 365 license.
- Allocate laptop.
- Install approved software.
- Enroll device in endpoint management.
- Configure VPN access if required.
- Assign department-specific application access.
- Provide IT usage guidelines.

## 9.2 Employee Department Transfer

When an employee changes departments:

1. HR updates the employee record.
2. The new manager submits access requirements.
3. Existing permissions are reviewed.
4. Unnecessary old permissions are removed.
5. New department permissions are approved.
6. IT updates access groups.
7. Changes are recorded.

## 9.3 Employee Offboarding

When an employee leaves Nova:

1. HR submits an offboarding request.
2. IT verifies the approved termination details.
3. Corporate access is disabled according to the authorized effective time.
4. Active sessions and tokens are revoked where appropriate.
5. Laptop and other assets are collected.
6. Application access is removed.
7. Email and data retention procedures are followed.
8. Asset inventory is updated.
9. Offboarding completion is documented.

Security requirement: Access revocation must be coordinated with HR and Security, particularly for involuntary termination or suspected insider threats.

---

# 10. Information Security Policies

## 10.1 Password Policy

Nova requires employees to:

- Use unique corporate passwords.
- Never share passwords.
- Avoid reusing passwords across personal and corporate services.
- Use approved password management tools.
- Report suspected credential compromise.
- Follow organizational authentication requirements.

MFA is required for supported corporate applications, especially sensitive and privileged systems.

## 10.2 Phishing Prevention

Employees must be cautious about:

- Unexpected password reset emails.
- Suspicious file attachments.
- Unknown links.
- Requests for financial transfers.
- Fake IT support messages.
- Unexpected MFA approval requests.

### Phishing Incident Procedure

If an employee receives a suspicious email:

1. Do not click suspicious links.
2. Do not download unknown attachments.
3. Do not provide credentials.
4. Report the email through the approved security reporting mechanism.
5. If credentials were entered, immediately contact IT Security.
6. Follow instructions from the Security team.

## 10.3 Malware Incident

If malware is suspected:

1. Stop interacting with the suspicious file.
2. Report the incident immediately.
3. Follow Security instructions regarding network isolation.
4. Do not delete evidence or attempt unauthorized cleanup.
5. Security investigates the device.
6. The device is restored only after security clearance.

## 10.4 Data Classification

Nova uses four data classification levels.

**Public**

Information approved for public distribution.

Examples:
- Public website content.
- Published marketing material.

**Internal**

Information intended for employees.

Examples:
- Internal announcements.
- General operating procedures.
- Department contact directories.

**Confidential**

Sensitive business information requiring restricted access.

Examples:
- Financial reports.
- Customer records.
- Employee information.
- Internal contracts.

**Restricted**

Highly sensitive information requiring strict access controls.

Examples:
- Privileged credentials.
- Highly sensitive legal records.
- Critical security information.
- Sensitive production secrets.

---

# 11. Hardware and Asset Management

## 11.1 Supported Hardware

Nova provides:

- Business laptops.
- Desktop computers.
- Monitors.
- Keyboards and mice.
- Headsets.
- Webcams.
- Docking stations.
- Office printers.
- Corporate mobile devices.

## 11.2 Laptop Replacement

An employee may request a replacement laptop when:

- The device has a hardware failure.
- Performance is insufficient for approved business workloads.
- The device reaches its replacement lifecycle.
- The device is damaged.
- The device cannot support required security updates.

Approval: Reporting manager and IT Asset Management.

## 11.3 Lost or Stolen Device

Employees must immediately report lost or stolen corporate devices.

IT actions:

1. Record the incident.
2. Notify IT Security.
3. Attempt authorized remote lock or wipe where appropriate.
4. Revoke active sessions and credentials where necessary.
5. Update asset inventory.
6. Coordinate device replacement.
7. Document the investigation.

---

# 12. Backup and Disaster Recovery

Nova maintains backup and disaster recovery procedures for critical business systems.

## 12.1 Backup Responsibilities

IT Infrastructure manages:

- Server backups.
- Database backups.
- Cloud storage backups.
- Application configuration backups.
- Critical system recovery procedures.

## 12.2 Backup Failure

When a backup job fails:

1. Monitoring generates an alert.
2. Infrastructure team investigates the failure.
3. Backup storage and connectivity are checked.
4. Failed jobs are retried according to policy.
5. Persistent failures are escalated.
6. The incident is documented.

## 12.3 Disaster Recovery

Disaster recovery activities include:

- Infrastructure restoration.
- Database recovery.
- Network recovery.
- Application restoration.
- Identity service recovery.
- Business continuity coordination.

Recovery priorities are determined by business impact and approved recovery objectives.

---

# 13. Frequently Asked Questions

## Account and Access

**Q1. I forgot my corporate password. What should I do?**

Contact the IT Helpdesk or use the approved password reset portal. You may need to complete identity verification.

**Q2. My account is locked. How can I unlock it?**

Create an IT support ticket or contact L1 Support. IT will verify your identity and investigate the lockout.

**Q3. How can I request access to Salesforce?**

Submit an application access request through ServiceNow. Your Sales Manager and Salesforce application owner must approve the request.

**Q4. How can I get AWS access?**

Submit an AWS access request with the required account, environment, role, and business justification. Your manager and cloud resource owner must approve it.

**Q5. Can I request administrator access to my laptop?**

Local administrator access is restricted. Submit a request with a valid business justification. IT Security and the relevant manager must approve privileged access.

## Network and Connectivity

**Q6. My VPN is not connecting. What should I do?**

Check your internet connection, VPN client, corporate credentials, and MFA. If the problem persists, submit a Network Support ticket.

**Q7. I cannot connect to office Wi-Fi.**

Verify that Wi-Fi is enabled and that you are connecting to the correct corporate network. If the issue persists, contact L1 Support.

**Q8. The internet is slow.**

Check whether the problem affects one device or multiple employees. Report the affected location, device, and approximate time to IT Support.

## Email and Collaboration

**Q9. My Outlook is not receiving emails.**

Check your internet connection, account status, mailbox storage, and Outlook synchronization. If the issue continues, contact Messaging Support.

**Q10. Microsoft Teams is not detecting my microphone.**

Check microphone permissions, the selected audio device, and application settings. Restart Teams and contact IT if unresolved.

**Q11. My OneDrive files are not synchronizing.**

Check internet connectivity, account authentication, storage availability, and synchronization status.

## Hardware and Software

**Q12. My laptop is not starting.**

Check the power adapter and charging connection. If the device still does not start, contact Desktop Support.

**Q13. My laptop is running slowly.**

Restart the device, check available storage, and close unnecessary applications. Report persistent performance issues to IT.

**Q14. Can I install software myself?**

Only software permitted by Nova's software installation policy may be installed. Restricted software requires IT approval.

**Q15. My printer is not working.**

Check power, paper, toner, network connectivity, and printer selection. If the issue continues, contact Desktop Support.

## Security

**Q16. I clicked a suspicious email link. What should I do?**

Immediately report the incident to IT Security. If you entered credentials, tell Security immediately so they can take appropriate containment measures.

**Q17. I lost my company laptop.**

Immediately contact IT Helpdesk and IT Security. Provide the asset ID, approximate location, and relevant details.

**Q18. Can I share company documents using my personal Google Drive?**

No. Company information must be stored and shared using approved corporate services.

**Q19. I received an unexpected MFA approval request.**

Do not approve it. Report it to IT Security immediately.

## Employee Lifecycle

**Q20. I am joining Nova next week. When will I receive my laptop?**

HR initiates your onboarding request. IT prepares the device and required access before your joining date, subject to approval and inventory availability.

**Q21. I am transferring to another department. Will my application access change?**

Yes. Existing access is reviewed, unnecessary permissions are removed, and new permissions are granted after approval.

**Q22. I am leaving Nova. What should I return?**

Return all company-owned devices, accessories, access cards, and other assigned assets according to the offboarding process.

---

# 14. Escalation Directory

| Support Team | Responsibility | Escalation |
|---|---|---|
| L1 Helpdesk | Basic troubleshooting | L2 Support |
| L2 Desktop Support | Laptop and OS issues | L3 Infrastructure |
| Network Support | VPN, LAN, Wi-Fi | L3 Network Engineering |
| Application Support | Business application issues | Application Owner |
| Cloud Infrastructure | AWS and cloud issues | Cloud Engineering Lead |
| Database Support | Database problems | Database Administrator |
| IT Security | Security incidents | Security Manager |
| Asset Management | Device allocation | IT Operations Manager |
| Messaging Support | Outlook and Teams | Messaging Administrator |
| IT Management | Critical incidents | Head of IT |

**Important:** Suspected security incidents must be reported directly through the approved IT Security escalation channel. They must not wait in the normal troubleshooting queue.

---

# 15. IT Support Best Practices

All employees must follow these practices:

1. Submit IT requests through approved support channels.
2. Provide accurate issue descriptions.
3. Include screenshots of error messages when appropriate and safe.
4. Never share passwords or MFA codes.
5. Avoid installing unauthorized applications.
6. Keep corporate devices updated.
7. Report security incidents immediately.
8. Protect confidential company information.
9. Follow access approval procedures.
10. Return company assets during offboarding.

IT Support employees must:

1. Verify employee identity before sensitive account changes.
2. Follow the access approval matrix.
3. Record all troubleshooting activities.
4. Maintain ticket documentation.
5. Respect data confidentiality.
6. Follow escalation procedures.
7. Avoid granting unnecessary privileges.
8. Communicate incident status clearly.
9. Document recurring problems.
10. Follow change management procedures.

---

# 16. Document Governance

This knowledge base is maintained by the Nova IT Operations Department.

Document updates must be reviewed by the appropriate IT service owner.

| Field | Value |
|---|---|
| Document Owner | IT Operations |
| Security Review | IT Security |
| Policy Review | IT Management |
| Review Frequency | Every 6 months |
| Document Classification | Internal Use Only |
| Version | 1.0 |
| Status | Active |

**Disclaimer:** Nova Technologies is a fictional company created for IT support knowledge base development and RAG application testing. All company policies, application assignments, SLAs, department structures, and procedures in this document are illustrative examples, not actual corporate policies.

**END OF DOCUMENT**