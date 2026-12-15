FROM mcr.microsoft.com/devcontainers/javascript-node:bookworm

RUN (curl https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > microsoft.gpg) \ 
    && (sudo mv microsoft.gpg /etc/apt/trusted.gpg.d/microsoft.gpg) \ 
    && (sudo sh -c 'echo "deb [arch=amd64] https://packages.microsoft.com/debian/$(lsb_release -rs 2>/dev/null | cut -d'.' -f 1)/prod $(lsb_release -cs 2>/dev/null) main" > /etc/apt/sources.list.d/dotnetdev.list') \ 
    && sudo apt update \ 
    && sudo apt install -y azure-functions-core-tools-4

ENV FUNCTIONS_WORKER_RUNTIME node

RUN sudo apt update \ 
    && sudo apt install -y chromium lynx

ENV CHROME_PATH /usr/bin/chromium
