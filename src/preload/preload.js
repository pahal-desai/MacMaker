const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
    gethardwarespecs: () => ipcRenderer.invoke("gethardwarespecs"),
    getHardwareSpecs: () => ipcRenderer.invoke("gethardwarespecs"),
    getanalysis: () => ipcRenderer.invoke("getanalysis"),
    getusb: () => ipcRenderer.invoke("getusb"),
    makekext: (data) => ipcRenderer.invoke("makekext", data),
    getmacosversions: () => ipcRenderer.invoke("getmacosversions"),
    makeefi: (ver) => ipcRenderer.invoke("makeefi", ver),
    onefiprogress: (fn) => ipcRenderer.on("efiprogress", (e, val) => fn(val)),
    getusbdrives: () => ipcRenderer.invoke("getusbdrives"),
    makeusb: (drive, ver) => ipcRenderer.invoke("makeusb", drive, ver),
    onusbprogress: (fn) => ipcRenderer.on("usbprogress", (e, val) => fn(val)),
    checkbootlog: () => ipcRenderer.invoke("checkbootlog"),
    openfolder: (target) => ipcRenderer.invoke("openfolder", target),
    installdeps: () => ipcRenderer.invoke("installdeps")
});
