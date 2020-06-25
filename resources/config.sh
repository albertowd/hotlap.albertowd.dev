#!/bin/sh
# Send files...
scp etc/nginx/sites-available/hotlap.albertowd.dev.conf root@albertowd.dev:/etc/nginx/sites-available/hotlap.albertowd.dev.conf
scp -r var/www/hotlap.albertowd.dev/* albertowd@albertowd.dev:/var/www/hotlap.albertowd.dev/

# As albertowd
ssh albertowd@albertowd.dev
sudo ln -s /etc/nginx/sites-available/albertowd.dev.conf /etc/nginx/sites-enabled/
sudo certbot --nginx -d albertowd.dev -d www.albertowd.dev
exit

# Old ones
sudo apt remove docker docker-engine docker.io containerd runc
sudo apt install \
    apt-transport-https \
    ca-certificates \
    curl \
    software-properties-common

sudo apt install \
    apt-transport-https \
    ca-certificates \
    curl \
    gnupg-agent \
    software-properties-common
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo apt-key add -
sudo add-apt-repository \
   "deb [arch=amd64] https://download.docker.com/linux/ubuntu \
   $(lsb_release -cs) \
   stable"
sudo apt update
sudo apt install docker-ce docker-ce-cli containerd.io
sudo curl -L "https://github.com/docker/compose/releases/download/1.25.4/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

sudo usermod -aG docker albertowd
