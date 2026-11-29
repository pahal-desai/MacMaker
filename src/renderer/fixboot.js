async function check() {
    const box = document.getElementById("fixbox");
    if (!box) return;

    box.innerHTML = `<p>Scanning USB stick for EFI and boot logs...</p>`;

    try {
        if (!window.api || typeof window.api.checkbootlog !== "function") {
            throw new Error("Boot log check API not available.");
        }

        const data = await window.api.checkbootlog();

        if (!data.found) {
            box.innerHTML = `
                <div class="itemcard">
                    <div class="itemhead">
                        <span class="itemname">USB Stick Not Found</span>
                        <span class="badge warn">Waiting</span>
                    </div>
                    <p class="itemnotes">Please insert the USB stick that already has your EFI folder on it, then click Check USB.</p>
                    <div style="margin-top: 1rem;">
                        <button class="actionbutton" type="button" id="checkbtn">Check USB</button>
                    </div>
                </div>
            `;
            const cbtn = document.getElementById("checkbtn");
            if (cbtn) {
                cbtn.addEventListener("click", check);
            }
            return;
        }

        const loginfo = data.haslog ? data.logpath : "No opencore-*.txt log file found yet";

        box.innerHTML = `
            <div class="itemcard">
                <div class="itemhead">
                    <span class="itemname">USB Found</span>
                    <span class="badge good">${data.haslog ? "Log Ready" : "EFI Found"}</span>
                </div>
                <p class="itemnotes"><strong>EFI:</strong> ${data.efidir}</p>
                <p class="itemnotes"><strong>Boot Log:</strong> ${loginfo}</p>
            </div>
            <div class="itemcard">
                <div class="itemhead">
                    <span class="itemname">AI Fix Prompt</span>
                    <button class="actionbutton" type="button" id="copybtn" style="min-height: 32px; padding: 0 14px;">Copy Prompt</button>
                </div>
                <p class="itemnotes" style="margin-bottom: 0.6rem;">Copy this prompt and paste it into any agentic AI so it can read the log file and fix the EFI on your USB stick directly.</p>
                <textarea id="promptbox" readonly style="width: 100%; height: 220px; background: #141218; color: var(--text); border: 1px solid #4a4458; border-radius: 8px; padding: 10px; font-family: monospace; font-size: 0.85rem; resize: vertical;"></textarea>
                <p class="itemnotes" style="margin-top: 0.75rem; color: #a8e6cf;"><strong>Pro tip:</strong> Don't have any AI subscription? Use <strong>Antigravity</strong> — it is a free agentic AI that can read your boot log and fix your EFI automatically.</p>
            </div>
        `;

        const area = document.getElementById("promptbox");
        if (area) {
            area.value = data.prompt || "";
        }

        const copybtn = document.getElementById("copybtn");
        if (copybtn && area) {
            copybtn.addEventListener("click", async () => {
                try {
                    await navigator.clipboard.writeText(area.value);
                    copybtn.textContent = "Copied!";
                    setTimeout(() => {
                        copybtn.textContent = "Copy Prompt";
                    }, 2000);
                } catch (e) {
                    area.select();
                    document.execCommand("copy");
                    copybtn.textContent = "Copied!";
                }
            });
        }
    } catch (err) {
        box.innerHTML = `<div class="itemcard"><p class="itemnotes">Error: ${err.message}</p></div>`;
    }
}

function init() {
    const back = document.getElementById("backbtn");
    if (back) {
        back.addEventListener("click", () => {
            if (window.history.length > 1) {
                window.history.back();
            } else {
                window.location.href = "index.html";
            }
        });
    }
    check();
}

document.addEventListener("DOMContentLoaded", init);
