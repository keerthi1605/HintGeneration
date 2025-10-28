# AWS Multi-Tier Architecture Project Report

## 1. Objective
Enable students to practically apply AWS concepts across infrastructure, security, and integration modules using a free-tier account. The focus is on building a modular, multi-tier architecture for a secure, scalable web application.

---

## 2. Team Formation & Setup
- **Team Size:** Up to 3 students
- **AWS Account:** Any member can create a Free Tier account
- **Submission Format:** Detailed report with architecture diagrams and configuration snapshots

---

## 3. Foundation Setup & Identity Management

### AWS Account Setup
- Free Tier account created at https://aws.amazon.com/free/
- Billing alerts enabled to avoid overages

### IAM Configuration
- **Users/Roles:**
  - Created individual IAM users for each team member
  - Assigned least-privilege policies (e.g., `AmazonEC2ReadOnlyAccess`, custom project policies)
  - Created IAM roles for EC2 and RDS access
- **MFA:**
  - Enabled MFA for root and all IAM users
- **Policies:**
  - Custom policy for S3 access (logs/static/backups)
  - Policy for CloudWatch access
- **Shared Responsibility Model:**
  - AWS manages physical security, infrastructure, and managed services
  - We manage OS, application, IAM, security groups, and data

---

## 4. Architecture Block Diagram

![AWS Architecture Diagram](<insert-your-diagram-link-or-attach-image-here>)

**Diagram Description:**
- Custom VPC with 2 public and 2 private subnets across two AZs
- Internet Gateway (IGW) attached to VPC
- NAT Instance in public subnet for private subnet egress
- Route tables for public/private subnets
- EC2 Bastion Host in public subnet (SSH access)
- EC2 Application Server in private subnet
- RDS (MySQL/PostgreSQL) in private subnet (no public access)
- S3 Buckets for logs, static assets, and backups
- Security Groups and IAM roles for least-privilege access

---

## 5. Implementation Scope & Details

### 5.1 Custom VPC Design
- **VPC CIDR:** 10.0.0.0/16
- **Subnets:**
  - Public Subnet 1: 10.0.1.0/24 (AZ-a)
  - Public Subnet 2: 10.0.2.0/24 (AZ-b)
  - Private Subnet 1: 10.0.10.0/24 (AZ-a)
  - Private Subnet 2: 10.0.20.0/24 (AZ-b)
- **Internet Gateway:** Attached to VPC
- **NAT Instance:** In Public Subnet 1, allows private subnet egress
- **Route Tables:**
  - Public subnets: Route 0.0.0.0/0 to IGW
  - Private subnets: Route 0.0.0.0/0 to NAT instance
- **Security Groups:**
  - Bastion Host: SSH (port 22) from specific IPs
  - App Server: Allow HTTP/HTTPS from ALB or Bastion, DB port from app only
  - RDS: Only allow DB port (3306/5432) from app server SG

### 5.2 Database Layer
- **RDS Engine:** MySQL 8.0 or PostgreSQL 15 (Free Tier eligible)
- **Subnet:** Private subnet (no public access)
- **Backups:** Automated backups enabled (7 days)
- **Monitoring:** Enhanced monitoring enabled
- **IAM Authentication:** Enabled
- **Security:** Only accessible from app server SG

### 5.3 Storage Integration (S3)
- **Buckets:**
  - `project-logs-bucket`: Application logs
  - `project-static-bucket`: Static assets
  - `project-backup-bucket`: DB/app backups
- **Policies:**
  - Bucket policies to restrict access to IAM roles only
  - Versioning and server-side encryption enabled
- **Usage:**
  - App server writes logs to S3
  - Static files served from S3
  - Backups stored in S3

### 5.4 Monitoring & Logging
- **CloudWatch:**
  - EC2 and RDS metrics monitored
  - Alarms set (e.g., CPU > 70%, disk usage)
  - Log groups for application and system logs
- **CloudTrail:**
  - Enabled for auditing API calls (optional, Free Tier limits apply)

---

## 6. Implementation Screenshots (Attach as Appendix)
- VPC and subnet setup
- Route table and NAT instance configuration
- RDS instance creation and connectivity test
- S3 bucket setup and access policy
- CloudWatch dashboard or alarms
- IAM roles, policies, and MFA setup

---

## 7. Configuration Summary Table

| Component         | Key Parameters/Settings                  |
|-------------------|------------------------------------------|
| VPC               | 10.0.0.0/16                              |
| Public Subnets    | 10.0.1.0/24, 10.0.2.0/24                 |
| Private Subnets   | 10.0.10.0/24, 10.0.20.0/24               |
| IGW               | Attached                                 |
| NAT Instance      | t2.micro, Public Subnet 1                |
| Bastion Host      | t2.micro, Public, SSH only               |
| App Server        | t2.micro, Private, no public IP          |
| RDS               | MySQL/PostgreSQL, Private, backups on    |
| S3 Buckets        | logs/static/backups, private, encrypted  |
| CloudWatch        | Metrics, alarms, log groups              |
| IAM               | MFA, custom roles, least-privilege       |
| Security Groups   | Strict, as described above               |

---

## 8. Security Group Rules (Sample)
- **Bastion Host:** Allow SSH (22) from your IP only
- **App Server:** Allow HTTP/HTTPS from ALB or Bastion, DB port from app only
- **RDS:** Allow DB port (3306/5432) from app server SG only

---

## 9. Design Choices & Best Practices
- **Multi-AZ:** Subnets span two AZs for high availability
- **Least-Privilege:** IAM and SGs restrict access
- **No Public DB:** RDS only accessible from app server
- **Monitoring:** CloudWatch for proactive alerting
- **Cost Control:** Free Tier instance types and services
- **Documentation:** All steps and settings documented for reproducibility

---

## 10. References
- [AWS Free Tier](https://aws.amazon.com/free/)
- [AWS VPC Best Practices](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Scenario2.html)
- [AWS IAM Best Practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
- [AWS RDS Free Tier](https://aws.amazon.com/rds/free/)
- [AWS S3 Security](https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html)
- [AWS CloudWatch](https://docs.aws.amazon.com/cloudwatch/)

---

> _Replace placeholders and add screenshots/diagram as you implement. This template covers all required deliverables for your AWS assignment._
