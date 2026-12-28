<img width="1440" height="900" alt="Screenshot 2026-12-28 at 5 50 44 PM" src="https://github.com/user-attachments/assets/434b5286-786e-4494-95d3-088fb2f9b849" />
<img width="1440" height="900" alt="Screenshot 2026-12-28 at 5 50 23 PM" src="https://github.com/user-attachments/assets/e4b9fd3f-09a7-4ed6-821a-44d215308f36" />
<img width="1440" height="900" alt="Screenshot 2026-12-28 at 5 50 27 PM" src="https://github.com/user-attachments/assets/00fc2515-e062-43dd-b4c3-bf633e6e8165" />
<img width="1440" height="900" alt="Screenshot 2026-12-28 at 5 50 36 PM" src="https://github.com/user-attachments/assets/e10fcbc2-9b00-4d3a-834f-561bdc53c99c" />

 
# 🚀 CI/CD Pipeline Using Jenkins & AWS EC2

## 📌 Project Overview

In this project, I created an AWS EC2 instance and configured its Security Group to allow access to the application port only from my public IP address, ensuring restricted and secure access.

I implemented a multi-stage CI/CD pipeline using Jenkins to automate the application build and deployment process. The pipeline executes multiple stages and deploys the application directly to the AWS EC2 instance.

The project demonstrates practical implementation of CI/CD automation, cloud infrastructure, and basic security best practices.

## 🛠️ Technologies Used

- AWS EC2
- AWS Security Groups
- Jenkins
- Git & GitHub
- Docker (if used)
- Linux (Ubuntu)
- CI/CD Pipeline

## 🏗️ Architecture

```text
Developer
   |
   | Git Push
   v
GitHub Repository
   |
   | Webhook / Jenkins Trigger
   v
Jenkins CI/CD Pipeline
   |
   |-- Stage 1: Source Code Checkout
   |-- Stage 2: Build
   |-- Stage 3: Test
   |-- Stage 4: Docker Build (if applicable)
   |-- Stage 5: Deployment
   |
   v
AWS EC2 Instance
   |
   | Security Group
   | Allows Application Port
   | Only from My Public IP
   v
Deployed Application
```

## ⚙️ Project Implementation

### 1. AWS EC2 Setup
- Created an AWS EC2 instance.
- Configured the instance with Linux.
- Set up the required application environment.
- Configured the Security Group to allow application port access only from my public IP.
- Restricted unauthorized external access.

### 2. Jenkins CI/CD Pipeline
Created a Jenkins pipeline with multiple stages to automate the deployment process.

Pipeline stages include:
- **Checkout:** Pull source code from GitHub.
- **Build:** Build the application.
- **Test:** Execute application tests.
- **Docker Build:** Build the Docker image (if applicable).
- **Deploy:** Deploy the application to the AWS EC2 instance.

### 3. Application Deployment
- Automated the deployment process using Jenkins.
- Deployed the application on AWS EC2.
- Verified application accessibility through the configured port.
- Ensured access was restricted through Security Group rules.

## 🔐 Security Implementation

- Restricted inbound application port access to my public IP address.
- Used AWS Security Groups as a network-level firewall.
- Prevented unrestricted public access to the application.
- Followed the principle of least privilege for network access.

## 🎯 Key Learnings

- Hands-on experience with AWS EC2 provisioning.
- Configuring Security Groups for secure application access.
- Building multi-stage Jenkins CI/CD pipelines.
- Automating application deployment.
- Integrating GitHub with Jenkins.
- Understanding cloud security and deployment workflows.

## 📸 Project Screenshots

Add screenshots of:
- AWS EC2 Instance
- Security Group inbound rules
- Jenkins pipeline stages
- Successful Jenkins build
- Deployed application in browser

## 👨‍💻 Author

**Rishabh Yadav**

DevOps Engineer | AWS | Jenkins | Docker | Kubernetes | Terraform | Linux
