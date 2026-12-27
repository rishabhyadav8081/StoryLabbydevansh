# StoryLab

A responsive creative studio website built with React, Vite and Tailwind CSS v4.

## Development

-------------------------------------------------------------------------------------------------------------------------------
# Download eks ctl
curl -sLO "https://github.com/eksctl-io/eksctl/releases/latest/download/eksctl_$(uname -s)_amd64.tar.gz"

# Extract
tar -xzf eksctl_$(uname -s)_amd64.tar.gz

# Move to /usr/local/bin
sudo mv eksctl /usr/local/bin/

# Verify
eksctl version
-------------------------------------------------------------------------------------------------------------------------------
Install kubectl on Linux

# Download the latest stable kubectl binary
curl -LO "https://dl.k8s.io/release/$(curl -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"

# Make it executable and move to PATH
chmod +x kubectl
sudo mv kubectl /usr/local/bin/

# Verify installation
kubectl version --client
-------------------------------------------------------------------------------------------------------------------------------

Install AWS CLI on Linux

# Download the installer
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
sudo apt install unzip
# Unzip and run the installer
unzip awscliv2.zip
sudo ./aws/install

# Verify
aws --version

-------------------------------------------------------------------------------------------------------------------------------

sudo apt install -y wget gnupg apt-transport-https
wget -qO - https://aquasecurity.github.io/trivy-repo/deb/public.key | gpg --dearmor | sudo tee /usr/share/keyrings/trivy.gpg > /dev/null
echo "deb [signed-by=/usr/share/keyrings/trivy.gpg] https://aquasecurity.github.io/trivy-repo/deb generic main" | sudo tee /etc/apt/sources.list.d/trivy.list
sudo apt install -y trivy
trivy --version

-------------------------------------------------------------------------------------------------------------------------------

Create a namespace for Argo CD:

kubectl create namespace argocd
Apply the Argo CD manifest:

kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml
Check services in Argo CD namespace:

kubectl get svc -n argocd
Expose Argo CD server using NodePort:

kubectl patch svc argocd-server -n argocd -p '{"spec": {"type": "NodePort"}}'
Forward ports to access Argo CD server:

kubectl port-forward -n argocd service/argocd-server 8443:443 &
kubectl get secret argocd-initial-admin-secret -n argocd -o jsonpath='{.data.password}' | base64 -d; echo

-------------------------------------------------------------------------------------------------------------------------------




curl -fsSL -o get_helm.sh https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3
chmod 700 get_helm.sh
./get_helm.sh

helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo add stable https://charts.helm.sh/stable
helm repo update
kubectl create namespace monitoring
helm install kind-prometheus prometheus-community/kube-prometheus-stack --namespace monitoring --set prometheus.service.nodePort=30000 --set prometheus.service.type=NodePort --set grafana.service.nodePort=31000 --set grafana.service.type=NodePort --set alertmanager.service.nodePort=32000 --set alertmanager.service.type=NodePort --set prometheus-node-exporter.service.nodePort=32001 --set prometheus-node-exporter.service.type=NodePort
kubectl get svc -n monitoring
kubectl get namespace



kubectl port-forward svc/kind-prometheus-kube-prome-prometheus -n monitoring 9090:9090 --address=0.0.0.0 &
kubectl port-forward svc/kind-prometheus-grafana -n monitoring 31000:80 --address=0.0.0.0 &


graphana-pass-  kubectl get secret kind-prometheus-grafana -n monitoring -o jsonpath='{.data.admin-password}' | base64 -d; echo
-------------------------------------------------------------------------------------------------------------------------------

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

Deploy `dist/` to any static hosting provider. No server secrets or environment variables are required.

## Content and interactions

- Content, INR prices, project videos and contact details are adapted from the supplied StoryLab website.
- The visual direction takes inspiration from Rovenlabs, with an original ivory, charcoal and muted gold treatment.
- Portfolio category filters and inline video controls support keyboard use. Films play directly in the page without popups.
- Selecting a pricing package preselects it in the contact form.
- Enquiries are prepared locally. Visitors explicitly continue to WhatsApp to review and send. There is no backend form submission.
- Hero video is compressed locally; project posters avoid downloading videos until preview or playback.
- Scroll reveals and marquee respect reduced-motion preferences; the background video has a pause control.
- Studio photograph is hosted by Unsplash. Fonts load from Google Fonts with system fallbacks.

Edit services, projects and packages in `src/App.jsx`, and visual styles in `src/styles.css`.
