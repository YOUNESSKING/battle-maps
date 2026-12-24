#!/bin/bash
# Pod start script for Blender/Cycles (sent base64 in env by deploy_blender.py; needs env CTL_TOKEN, CTL_SERVER_B64): control server first, then Blender 4.4.1. Ready in about 1 minute.
export DEBIAN_FRONTEND=noninteractive
mkdir -p /work/logs; exec > /work/logs/setup.log 2>&1
echo "boot $(date +%T)"
apt-get update -qq && apt-get install -y -qq python3 curl xz-utils ca-certificates >/dev/null
echo "$CTL_SERVER_B64" | base64 -d > /work/ctl_server.py
nohup python3 /work/ctl_server.py > /work/logs/server.log 2>&1 &
echo "server up $(date +%T)"
apt-get install -y -qq libxrender1 libxi6 libxkbcommon0 libsm6 libice6 libgl1 libegl1 libxxf86vm1 libxfixes3 libx11-6 libxext6 >/dev/null; echo "apt done $(date +%T)"
mkdir -p /work/blender; curl -fsSL https://download.blender.org/release/Blender4.4/blender-4.4.1-linux-x64.tar.xz | tar xJ -C /work/blender --strip-components=1; echo "SETUP DONE $(date +%T)"
nvidia-smi; nproc; lscpu | grep "Model name"
sleep infinity
