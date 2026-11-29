function openefi(target) {
    if (window.api && typeof window.api.openfolder === "function") {
        window.api.openfolder(target);
    }
}

async function start() {
    const box = document.getElementById("efibox");
    const msg = document.getElementById("efimsg");
    const fill = document.getElementById("efifill");
    const back = document.getElementById("backbtn");
    const btn = document.getElementById("nextbtn");
    const ver = localStorage.getItem("macosver") || "";

    if (back) {
        back.addEventListener("click", () => {
            window.location.href = "macos.html";
        });
    }

    if (btn) {
        btn.disabled = true;
        btn.addEventListener("click", () => {
            if (!btn.disabled) {
                window.location.href = "recosver.html";
            }
        });
    }

    if (window.api && typeof window.api.onefiprogress === "function") {
        window.api.onefiprogress((info) => {
            if (msg && info.msg) {
                msg.textContent = info.msg;
            }
            if (fill && typeof info.pct === "number") {
                fill.style.width = `${info.pct}%`;
            }
        });
    }

    try {
        if (!window.api || typeof window.api.makeefi !== "function") {
            throw new Error("EFI generation API not available.");
        }

        const res = await window.api.makeefi(ver);

        box.innerHTML = `
            <div class="scorecard">
                <div class="scoreinfo">
                    <h2>EFI Ready</h2>
                    <p>${res.macos || "macOS"} &bull; ${res.smbios || "Unknown"}</p>
                </div>
                <button class="actionbutton" type="button" id="openefibtn">Open EFI</button>
            </div>
        `;

        const openbtn = document.getElementById("openefibtn");
        if (openbtn) {
            openbtn.addEventListener("click", () => {
                openefi(res.path);
            });
        }

        if (btn) {
            btn.disabled = false;
        }
    } catch (err) {
        box.innerHTML = `<div class="itemcard"><p class="itemnotes">${err.message}</p></div>`;
    }
}

document.addEventListener("DOMContentLoaded", start);
