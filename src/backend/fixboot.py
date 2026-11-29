import os
import sys
import glob
import json
import platform
import subprocess

def runcmd(cmd):
    try:
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=10)
        return proc.stdout
    except Exception:
        return ""

def getmounts():
    mounts = []
    if platform.system() == "Windows":
        ps = "Get-Volume | Where-Object { $_.DriveLetter } | Select-Object DriveLetter, FileSystemLabel, DriveType | ConvertTo-Json"
        raw = runcmd(["powershell", "-NoProfile", "-Command", ps])
        if raw.strip():
            try:
                data = json.loads(raw)
                if isinstance(data, dict):
                    data = [data]
                for item in data:
                    letter = item.get("DriveLetter")
                    if not letter:
                        continue
                    label = (item.get("FileSystemLabel") or "").upper()
                    dtype = str(item.get("DriveType") or "")
                    path = f"{letter}:\\"
                    if label == "MACMAKER" or "Removable" in dtype:
                        prio = 0 if label == "MACMAKER" else 1
                        mounts.append((prio, path))
            except Exception:
                pass
    else:
        raw = runcmd(["lsblk", "-J", "-o", "NAME,MOUNTPOINT,TRAN,RM,HOTPLUG,LABEL,TYPE"])
        if raw.strip():
            try:
                data = json.loads(raw)
                tomount = []
                def walk(nodes, isusb):
                    for n in nodes:
                        curusb = isusb or (n.get("tran") == "usb") or bool(n.get("rm")) or bool(n.get("hotplug"))
                        mnt = n.get("mountpoint")
                        lbl = (n.get("label") or "").upper()
                        ntype = (n.get("type") or "").lower()
                        name = n.get("name") or ""
                        if mnt and mnt != "/" and os.path.isdir(mnt) and (curusb or lbl == "MACMAKER"):
                            prio = 0 if lbl == "MACMAKER" else 1
                            mounts.append((prio, mnt))
                        elif not mnt and ntype == "part" and name and (curusb or lbl == "MACMAKER"):
                            prio = 0 if lbl == "MACMAKER" else 1
                            tomount.append((prio, f"/dev/{name}"))
                        if n.get("children"):
                            walk(n.get("children"), curusb)
                walk(data.get("blockdevices", []), False)
                if tomount:
                    tomount.sort(key=lambda x: x[0])
                    for prio, devpath in tomount:
                        out = runcmd(["udisksctl", "mount", "-b", devpath, "--no-user-interaction"])
                        for tok in out.splitlines():
                            if " at " in tok:
                                newmnt = tok.split(" at ", 1)[1].strip().rstrip(".")
                                if os.path.isdir(newmnt):
                                    mounts.append((prio, newmnt))
            except Exception:
                pass
    mounts.sort(key=lambda x: x[0])
    return [m[1] for m in mounts]

def findusb():
    for mnt in getmounts():
        efidir = os.path.join(mnt, "EFI")
        occfg = os.path.join(efidir, "OC", "config.plist")
        if os.path.isdir(efidir) and (os.path.exists(occfg) or os.path.isdir(os.path.join(efidir, "OC"))):
            logs = glob.glob(os.path.join(mnt, "opencore-*.txt"))
            if not logs:
                logs = glob.glob(os.path.join(mnt, "OpenCore-*.txt"))
            if not logs:
                logs = glob.glob(os.path.join(efidir, "OC", "opencore-*.txt"))
            logs.sort(key=lambda p: os.path.getmtime(p), reverse=True)
            logpath = logs[0] if logs else ""
            return mnt, efidir, logpath
    return "", "", ""

def getspecs():
    specscript = os.path.join(os.path.dirname(os.path.abspath(__file__)), "hardware.py")
    raw = runcmd([sys.executable, specscript])
    if raw.strip():
        try:
            return json.loads(raw.strip())
        except Exception:
            pass
    return {"os": platform.platform(), "cpu": platform.processor() or "Unknown"}

def getmacos():
    cachedir = os.environ.get("MACMAKERCACHE") or os.path.join(os.path.expanduser("~"), ".cache", "macmaker")
    metafile = os.path.join(cachedir, "lastefi.json")
    if os.path.exists(metafile):
        try:
            with open(metafile, "r") as f:
                data = json.load(f)
            return data.get("macos") or "macOS"
        except Exception:
            pass
    return "macOS"

def makeprompt(efidir, logpath, specs, macos):
    logline = logpath if logpath else f"No opencore-*.txt boot log file was found yet in {os.path.dirname(efidir)} (check if OpenCore wrote a log or inspect config.plist directly)."
    return f"""My Hackintosh is failing to boot / hitting a bootloop or kernel panic when trying to boot {macos}.

Please inspect the OpenCore boot log file and directly edit/fix the OpenCore EFI folder on my USB stick to solve the boot issue:
- EFI Folder Path (on USB stick): {efidir}
- Boot Log File Path: {logline}

Here are my PC's hardware specifications:
- CPU: {specs.get("cpu", "Unknown")}
- GPU: {specs.get("gpu", "Unknown")}
- Motherboard: {specs.get("motherboard", "Unknown")}
- RAM: {specs.get("ram", "Unknown")}
- Audio Codec: {specs.get("audio", "Unknown")}
- Ethernet: {specs.get("ethernet", "Unknown")}
- Wi-Fi: {specs.get("wifi", "Unknown")}
- Bluetooth: {specs.get("bluetooth", "Unknown")}
- Target macOS Version: {macos}

Instructions for you:
1. Read the boot log file above to find the exact error, kernel panic, or hang point.
2. Inspect {os.path.join(efidir, "OC", "config.plist")}, kexts in {os.path.join(efidir, "OC", "Kexts")}, and ACPI files in {os.path.join(efidir, "OC", "ACPI")}.
3. Explain what caused the issue in simple terms and modify the files directly inside {efidir} on the USB stick so it boots properly.
"""

def main():
    mnt, efidir, logpath = findusb()
    if not efidir:
        print(json.dumps({"found": False}))
        return
    specs = getspecs()
    macos = getmacos()
    prompt = makeprompt(efidir, logpath, specs, macos)
    print(json.dumps({
        "found": True,
        "mount": mnt,
        "efidir": efidir,
        "logpath": logpath,
        "haslog": bool(logpath),
        "macos": macos,
        "prompt": prompt
    }))

if __name__ == "__main__":
    main()
