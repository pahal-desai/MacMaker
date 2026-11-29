async function load() {
    const box = document.getElementById("verbox");
    const back = document.getElementById("backbtn");
    const btn = document.getElementById("nextbtn");

    if (back) {
        back.addEventListener("click", () => {
            window.location.href = "usbmap.html";
        });
    }

    if (btn) {
        btn.disabled = true;
        btn.addEventListener("click", () => {
            if (!btn.disabled) {
                const pick = document.getElementById("verpick");
                if (pick) {
                    localStorage.setItem("macosver", pick.value);
                }
                window.location.href = "efi.html";
            }
        });
    }

    try {
        if (!window.api || typeof window.api.getmacosversions !== "function") {
            throw new Error("macOS version API not available.");
        }

        const data = await window.api.getmacosversions();
        const vers = data.versions || [];
        const rec = data.recommended || "";

        if (vers.length === 0) {
            throw new Error("No supported macOS versions found.");
        }

        let opts = "";
        for (const item of vers) {
            const sel = item.darwin === rec ? "selected" : "";
            const tag = item.note ? ` (${item.note})` : "";
            opts += `<option value="${item.darwin}" ${sel}>${item.name}${tag}</option>`;
        }

        box.innerHTML = `
            <div class="itemcard">
                <select id="verpick" class="typeopt" style="width: 100%; padding: 10px 12px; font-size: 0.95rem;">
                    ${opts}
                </select>
                <p id="vernote" class="itemnotes" style="margin-top: 0.6rem;"></p>
            </div>
        `;

        const pick = document.getElementById("verpick");
        const note = document.getElementById("vernote");
        const shownote = () => {
            const found = vers.find(v => v.darwin === pick.value);
            if (note && found) {
                note.textContent = found.recommended
                    ? "Recommended for your hardware."
                    : (found.note === "Requires OCLP" ? "Requires OpenCore Legacy Patcher after install." : "Compatible with your hardware.");
            }
        };

        if (pick) {
            pick.addEventListener("change", shownote);
            shownote();
        }

        if (btn) {
            btn.disabled = false;
        }
    } catch (err) {
        box.innerHTML = `<div class="itemcard"><p class="itemnotes">${err.message}</p></div>`;
    }
}

document.addEventListener("DOMContentLoaded", load);
