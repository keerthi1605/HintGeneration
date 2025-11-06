# Digital Assignment - Phase I (DA-1)
## AI-Powered Adaptive Hint Generation System (Reference: Healthcare Monitoring AWS Model)

**Team Members:**
- [Your Name] - Team Lead & Backend Infrastructure
- [Partner Name] - Frontend & Analytics

**Project:** Adaptive Programming Learning Platform with AI-Powered Hints

---

## 1. Executive Summary
This report documents the foundation setup for deploying a cloud-native, AI-powered hint generation system for programming education. The system leverages modern backend, AI, and cloud services to provide real-time, adaptive hints and learning analytics for coding learners.

### Key Objectives:
- Deploy multi-tier adaptive learning architecture (backend + AI + analytics)
- Implement comprehensive security and user privacy measures
- Establish monitoring and quality evaluation infrastructure
- Ensure scalability, reliability, and educational effectiveness

---

## 2. Platform Setup & Foundation

### 2.1 Project Configuration
- **Platform Type:** Django + React (cloud-ready)
- **Primary Region/Host:** [Cloud Provider/Region]
- **Account Owner:** [Your Name]
- **Billing Alert:** Configured for cost control (if cloud hosted)
- **Admin Access:** MFA enabled for all admin users

### 2.2 Cost Optimization Strategy
- Use free-tier or open-source services where possible
- Auto-scale backend workers for LLM calls
- Monitor usage and API costs (LLM, cloud)

---

## 3. Identity and Access Management (IAM)

### 3.1 Users and Groups

#### Admin Group
```json
{
  "GroupName": "HintGen-Admins",
  "Policies": ["FullPlatformAccess", "UserDataProtectionPolicy"]
}
```

#### Developers Group
```json
{
  "GroupName": "HintGen-Developers",
  "Policies": ["BackendAccess", "AnalyticsReadWrite"]
}
```

#### Analytics Group
```json
{
  "GroupName": "HintGen-Analytics",
  "Policies": ["AnalyticsReadOnly", "UserProgressRead"]
}
```

### 3.2 Service Roles

#### Backend Service Role
```json
{
  "RoleName": "HintGen-Backend-Role",
  "TrustedEntities": "backend.services",
  "Policies": ["DatabaseAccess", "LLMApiAccess", "StorageWrite"]
}
```

#### Analytics Service Role
```json
{
  "RoleName": "HintGen-Analytics-Role",
  "TrustedEntities": "analytics.services",
  "Policies": ["DatabaseRead", "VisualizationAccess"]
}
```

### 3.3 Multi-Factor Authentication (MFA)
- **Admin Users:** MFA required
- **API Access:** Key rotation policy
- **User Accounts:** Optional MFA for advanced privacy

### 3.4 Security Policies

#### User Data Protection Policy
```json
{
  "Version": "2023-01-01",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["db:Read", "db:Write", "storage:PutObject", "storage:GetObject"],
      "Resource": "arn:platform:hintgen:userdata/*",
      "Condition": {"StringEquals": {"platform:UserRole": "Admin"}}
    }
  ]
}
```

---

## 4. System Architecture

### 4.1 Logical Design
```
Platform: Adaptive Hint Generation (10.0.0.0/16)
├── Public Services
│   ├── API Gateway (REST endpoints)
│   └── Web Frontend (React)
├── Private Services
│   ├── Backend (Django, LLM Orchestration)
│   └── Analytics Engine (Progress, Quality)
└── Data Layer
    ├── PostgreSQL (User, Problem, Attempt, Hint)
    └── Object Storage (Logs, Snapshots)
```

### 4.2 Security Groups

#### API Gateway Security Group
```yaml
SecurityGroup: sg-api-gateway
- Inbound: 443 (HTTPS)
- Outbound: Backend, Storage
```

#### Backend Security Group
```yaml
SecurityGroup: sg-backend
- Inbound: 443 (from API Gateway)
- Outbound: Database, LLM APIs
```

#### Database Security Group
```yaml
SecurityGroup: sg-database
- Inbound: 5432 (from Backend only)
- Outbound: None
```

---

## 5. Core Services Implementation

### 5.1 Backend Services
- **Hint Generation Engine:** Django, LLM API, RAG logic
- **Progress Tracker:** User stats, attempt history, hint level
- **Quality Evaluator:** Hint scoring, analytics

### 5.2 Storage & Data
- **Database:** PostgreSQL (problems, users, attempts, hints)
- **Object Storage:** Logs, analytics snapshots

### 5.3 Monitoring & Analytics
- **Metrics:** Response times, hint quality, user engagement
- **Dashboards:** System health, learning analytics
- **Alarms:** High response time, LLM API errors

---

## 6. Shared Responsibility Model Implementation

### 6.1 Platform Responsibilities (Security OF the Platform)
- **Infrastructure Security:** Host, DB, storage
- **API Security:** HTTPS, auth tokens
- **Service Security:** LLM API keys, backend roles

### 6.2 Customer Responsibilities (Security IN the Platform)
- **User Security:** Passwords, MFA, privacy settings
- **Data Security:** Code, progress, hint history
- **Compliance:** Data protection (GDPR, FERPA)

### 6.3 Implementation Checklist
- [x] Enable audit logging
- [x] Secure API endpoints
- [x] Encrypt data at rest and in transit
- [x] Regular access reviews
- [x] Key rotation for LLM/API
- [x] Backup and disaster recovery

---

## 7. Proposed Architecture Block Diagram

```
┌───────────────────────────────────────────────────────────────┐
│                  Adaptive Hint Generation Platform           │
├──────────────────────────────────────────────────────────────┤
│   ┌─────────────┐   ┌─────────────┐   ┌─────────────┐        │
│   │  Frontend   │   │ API Gateway │   │ Monitoring  │        │
│   └─────────────┘   └─────────────┘   └─────────────┘        │
│          │                │                │                │
│          ▼                ▼                ▼                │
│   ┌───────────────────────────────────────────────────────┐ │
│   │                Backend Services                      │ │
│   │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │ │
│   │  │ Hint Engine │  │ Progress    │  │ Analytics   │   │ │
│   │  │  (LLM+RAG)  │  │ Tracker     │  │ Engine      │   │ │
│   │  └─────────────┘  └─────────────┘  └─────────────┘   │ │
│   └───────────────────────────────────────────────────────┘ │
│          │                │                │                │
│          ▼                ▼                ▼                │
│   ┌───────────────────────────────────────────────────────┐ │
│   │                Data Layer                            │ │
│   │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │ │
│   │  │ PostgreSQL  │  │ Object      │  │ Log Storage │   │ │
│   │  │ (Problems,  │  │ Storage     │  │ (S3/Blob)   │   │ │
│   │  │ Users, etc) │  │ (Snapshots) │  │             │   │ │
│   │  └─────────────┘  └─────────────┘  └─────────────┘   │ │
│   └───────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────────┘
```

---

## 8. Security Implementation

### 8.1 Data Encryption
- **At Rest:** DB encryption, storage encryption
- **In Transit:** HTTPS, TLS 1.2+
- **Application Level:** User code/hint privacy

### 8.2 Network Security
- **VPC/Network:** Isolated backend, strict SGs
- **API Gateway:** HTTPS only
- **Audit Logging:** All access logged

### 8.3 Access Control
- **IAM:** Role-based access
- **MFA:** For all admins
- **Session Management:** JWT tokens
- **Audit Logging:** All user actions

---

## 9. Cost Analysis (Free Tier / Open Source)
- **Backend:** Free-tier compute or local server
- **Database:** Free-tier PostgreSQL or managed
- **Storage:** Free-tier S3/Blob or local
- **LLM API:** Free-tier or open-source models
- **Monitoring:** Open-source (Prometheus/Grafana)

---

## 10. Compliance & Governance
- **Data Privacy:** GDPR/FERPA compliance
- **Access Reviews:** Quarterly
- **Security Audits:** Monthly
- **Backup Testing:** Weekly
- **Disaster Recovery:** Annual

---

## 11. Monitoring & Alerting
- **Metrics:** API response, hint quality, user engagement
- **Dashboards:** Analytics, system health
- **Alarms:** High latency, API errors

---

## 12. Next Steps (Phase II)
- **Auto Scaling:** Add backend workers
- **Containerization:** Dockerize backend
- **Advanced Analytics:** Add learning insights
- **Disaster Recovery:** Multi-region backup
- **Infra as Code:** Terraform/CloudFormation

---

## 13. Conclusion
This foundation provides a robust, scalable, and secure platform for adaptive hint generation. The implementation follows best practices and supports future growth and advanced analytics.

### Key Achievements:
- ✅ Secure multi-tier architecture
- ✅ Comprehensive IAM implementation
- ✅ User privacy and compliance
- ✅ Cost-optimized deployment
- ✅ Monitoring and analytics infrastructure

---

## 14. Appendices

### Appendix A: Example CLI/Infra Commands
```bash
# Create DB
createdb hintgen
# Create Service Role
# (example command)
# Create Storage Bucket
# (example command)
```

### Appendix B: Infra as Code Template
[Include YAML/JSON template for infra as code]

### Appendix C: Security Checklist
[Include detailed security implementation checklist]

---

**Document Version:** 1.0  
**Last Updated:** [Current Date]  
**Next Review:** [Date + 3 months]
