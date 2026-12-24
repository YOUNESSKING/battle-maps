#!/usr/bin/env python3
"""Rent ONE pod for Blender renders. usage: deploy_blender.py WORKDIR [--max-price .30] [--attempts 6] [--minutes 70]      (key from $RUNPOD_API_KEY, never printed)
WORKDIR (outside the repo) gets token.txt (new per pod) and pod.id. Every attempt takes the offer with the most vCPU at or under the price, in either cloud ("no instances" is common:
the listed stock is often already gone; a failed attempt costs nothing). After every attempt the pods are listed and every stray one is terminated. As soon as a pod exists a detached
timer terminates it after --minutes, whatever happens. Terminate it yourself when the work is done:  deploy_blender.py WORKDIR --stop"""
import argparse, base64, json, os, secrets, subprocess, sys, time
R = os.path.dirname(os.path.abspath(__file__)); a = argparse.ArgumentParser(); a.add_argument("work"); a.add_argument("--max-price", type=float, default=.30); a.add_argument("--attempts", type=int, default=6); a.add_argument("--minutes", type=float, default=70); a.add_argument("--stop", action="store_true"); a = a.parse_args()
W = os.path.abspath(a.work); os.makedirs(W, exist_ok=True)
if W.startswith(os.path.dirname(os.path.dirname(R)) + "/"): sys.exit("WORKDIR must be outside the repository (it holds the token)")
b64 = lambda f: base64.b64encode(open(f"{R}/{f}", "rb").read()).decode()
def q(g): return json.loads(subprocess.run(["bash", f"{R}/rp.sh", g], capture_output=True, text=True).stdout)
def mine(): return q("query { myself { clientBalance currentSpendPerHr pods { id costPerHr vcpuCount memoryInGb } } }")["data"]["myself"]
def kill(i): q('mutation { podTerminate(input: {podId: "%s"}) }' % i)
if a.stop:
    kill(open(f"{W}/pod.id").read().strip()); time.sleep(8); m = mine(); print("pods left:", len(m["pods"]), "balance", m["clientBalance"])
    if not m["pods"] and os.path.exists(f"{W}/token.txt"): os.remove(f"{W}/token.txt")
    sys.exit(bool(m["pods"]))
if mine()["pods"]: sys.exit("a pod is already running: stop it first")
fd = os.open(f"{W}/token.txt", os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600); os.write(fd, secrets.token_hex(24).encode()); os.close(fd)
env = {"CTL_TOKEN": open(f"{W}/token.txt").read(), "BOOT_B64": b64("pod_boot_blender.sh"), "CTL_SERVER_B64": b64("ctl_server.py"), "NVIDIA_DRIVER_CAPABILITIES": "all"}      # "all" = OptiX is there too
envs = ", ".join("{key: %s, value: %s}" % (json.dumps(k), json.dumps(v)) for k, v in env.items()); LP = "lowestPrice(input:{gpuCount:1, minVcpuCount:8, minMemoryInGb:24, secureCloud:%s}) { uninterruptablePrice minVcpu }"
def offers():
    o = []
    for g in q("query { gpuTypes { id c: %s s: %s } }" % (LP % "false", LP % "true"))["data"]["gpuTypes"]:
        for k, cloud in (("s", "SECURE"), ("c", "COMMUNITY")):
            l = g[k] or {}; p = l.get("uninterruptablePrice")
            if p and p <= a.max_price and g["id"].startswith("NVIDIA"): o.append((g["id"], cloud, p, l.get("minVcpu") or 0))
    return sorted(o, key=lambda x: (-x[3], x[2]))
tried = []
for n in range(a.attempts):
    o = offers(); new = [x for x in o if x[:2] not in tried] or o
    if not new: print("no offer at or under", a.max_price); time.sleep(60); continue
    c = new[0]; tried.append(c[:2])
    r = q("mutation { podFindAndDeployOnDemand(input: { cloudType: %s, gpuCount: 1, volumeInGb: 0, containerDiskInGb: 20, minVcpuCount: 8, minMemoryInGb: 24, gpuTypeId: %s, name: \"render\", imageName: \"nvidia/cuda:12.4.1-runtime-ubuntu22.04\", dockerArgs: %s, ports: \"8000/http\", env: [%s] }) { id costPerHr } }" % (c[1], json.dumps(c[0]), json.dumps('bash -c "echo $BOOT_B64 | base64 -d > /b.sh && bash /b.sh"'), envs))
    print("attempt", n + 1, c, [e["message"][:80] for e in r.get("errors", [])] or "deployed", flush=True); time.sleep(3); pods = mine()["pods"]      # an error can still have created a pod
    for x in pods[1:]: kill(x["id"])
    if pods and pods[0]["costPerHr"] > a.max_price: kill(pods[0]["id"]); print("dearer than listed: terminated"); continue
    if pods:
        i = pods[0]["id"]; open(f"{W}/pod.id", "w").write(i)
        subprocess.Popen(["bash", "-c", 'sleep "$1"; bash "$2/rp.sh" "mutation { podTerminate(input: {podId: \\"$3\\"}) }"', "timer", str(int(a.minutes * 60)), R, i], stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
        print("pod up: %s vCPU, %s GB, $%s/h; it is terminated in %g minutes at the latest" % (pods[0]["vcpuCount"], pods[0]["memoryInGb"], pods[0]["costPerHr"], a.minutes)); sys.exit(0)
    time.sleep(20)
sys.exit("no machine found; nothing spent")
