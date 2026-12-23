// =========================================================
// 1. Sidebar Toggle (Main.master)
// =========================================================
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const main = document.getElementById('main');
    if (!sidebar || !main) return;

    if (window.innerWidth <= 768) {
        sidebar.classList.toggle('show');
    } else {
        sidebar.classList.toggle('collapsed');
        main.classList.toggle('collapsed');
    }
}

// =========================================================
// 2. Loading Spinner (Main.master)
// =========================================================
function showSpinner() {
    const spinner = document.getElementById("loadingSpinner");
    if (spinner) spinner.style.display = "flex";
}

function hideSpinner() {
    const spinner = document.getElementById("loadingSpinner");
    if (spinner) spinner.style.display = "none";
}

// Automatically show spinner during postbacks (safe for pages without ScriptManager)
document.addEventListener("DOMContentLoaded", function () {
    if (typeof Sys !== "undefined" && Sys.WebForms && Sys.WebForms.PageRequestManager) {
        var prm = Sys.WebForms.PageRequestManager.getInstance();
        prm.add_beginRequest(function () {
            showSpinner();
        });
        prm.add_endRequest(function () {
            hideSpinner();
        });
    }

    // For normal full postbacks
    document.addEventListener("submit", function () {
        showSpinner();
    });
});


// =========================================================
// 3. Accessibility: Font Size & High Contrast (Public.master)
// =========================================================
const FONT_KEY = 'rar_font_scale';
const CONTRAST_KEY = 'rar_high_contrast';
let currentFontScale = 100;

function applyFontSize(scale) {
    currentFontScale = Math.min(120, Math.max(85, scale));
    document.documentElement.style.fontSize = currentFontScale + '%';
    localStorage.setItem(FONT_KEY, currentFontScale);
}

function changeFontSize(step) {
    if (step === 0) {
        applyFontSize(100);
    } else {
        applyFontSize(currentFontScale + (step * 5));
    }
}

function toggleContrast() {
    const isHighContrast = document.body.classList.toggle('high-contrast');
    localStorage.setItem(CONTRAST_KEY, isHighContrast ? '1' : '0');
}

// =========================================================
// 4. Disable/Enable CheckBox on Dropdown Yes/No
// =========================================================
function toggleCheckboxes(dropdown) {
    if (!dropdown) return;
    const row = dropdown.closest("tr");
    if (!row) return;

    const chkSummarise = row.querySelector('[id*="chkSummarise"]');
    const chkConsolidate = row.querySelector('[id*="chkConsolidate"]');
    if (!chkSummarise || !chkConsolidate) return;

    if (dropdown.value === "Y") {
        chkSummarise.disabled = false;
        chkConsolidate.disabled = false;
    } else {
        chkSummarise.checked = false;
        chkConsolidate.checked = false;
        chkSummarise.disabled = true;
        chkConsolidate.disabled = true;
    }
}

// =========================================================
// 5. Password Strength Script
// =========================================================
function checkStrength(password) {
    const strengthBar = document.getElementById("strengthBar");
    const strengthText = document.getElementById("strengthText");
    if (!strengthBar || !strengthText) return;

    let strength = 0;
    if (password.length >= 8) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[@$!%*?&]/.test(password)) strength += 1;

    switch (strength) {
        case 0:
            strengthBar.style.width = "0%";
            strengthBar.className = "progress-bar bg-danger";
            strengthText.innerText = "";
            break;
        case 1:
        case 2:
            strengthBar.style.width = "40%";
            strengthBar.className = "progress-bar bg-danger";
            strengthText.innerText = "Weak";
            break;
        case 3:
            strengthBar.style.width = "60%";
            strengthBar.className = "progress-bar bg-warning";
            strengthText.innerText = "Medium";
            break;
        case 4:
            strengthBar.style.width = "80%";
            strengthBar.className = "progress-bar bg-info";
            strengthText.innerText = "Strong";
            break;
        case 5:
            strengthBar.style.width = "100%";
            strengthBar.className = "progress-bar bg-success";
            strengthText.innerText = "Very Strong";
            break;
    }
}

// =========================================================
// 6. Popup Open and Close
// =========================================================
function openPopup() {
    const overlay = document.getElementById("popupOverlay");
    const popup = document.getElementById("attachPopup");
    if (overlay) overlay.style.display = "block";
    if (popup) popup.style.display = "block";
}

function closePopup() {
    const overlay = document.getElementById("popupOverlay");
    const popup = document.getElementById("attachPopup");
    if (overlay) overlay.style.display = "none";
    if (popup) popup.style.display = "none";
}

// =========================================================
// 7. DOMContentLoaded Initialization (Runs on All Pages)
// =========================================================
document.addEventListener("DOMContentLoaded", function () {
    // A. Restore Accessibility Preferences
    const savedFont = parseInt(localStorage.getItem(FONT_KEY), 10);
    if (!isNaN(savedFont)) {
        applyFontSize(savedFont);
    }
    if (localStorage.getItem(CONTRAST_KEY) === '1') {
        document.body.classList.add('high-contrast');
    }

    // B. Password Show/Hide Toggle (Works on Login & ResetPassword)
document.addEventListener('click', function (e) {
    const btn = e.target.closest('#btnTogglePass, .btn-toggle-pass');
    if (!btn) return;

    const inputGroup = btn.closest('.input-group');
    const passInput = inputGroup ? inputGroup.querySelector('input[type="password"], input[type="text"]') : null;
    const icon = btn.querySelector('i');
    if (!passInput) return;

    if (passInput.type === 'password') {
        passInput.type = 'text';
        if (icon) {
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        }
    } else {
        passInput.type = 'password';
        if (icon) {
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    }
});
    // C. Loading Spinner for ASP.NET UpdatePanel & Full Postbacks
    if (typeof Sys !== "undefined" && Sys.WebForms && Sys.WebForms.PageRequestManager) {
        const prm = Sys.WebForms.PageRequestManager.getInstance();
        prm.add_beginRequest(showSpinner);
        prm.add_endRequest(hideSpinner);
    }
    document.addEventListener("submit", showSpinner);

    // D. Initialize GridView Suggest Dropdown Checkboxes
    document.querySelectorAll('select[id*="ddlSuggest"]').forEach(function (ddl) {
        toggleCheckboxes(ddl);
    });
});

// =========================================================
// 8. Author Meta Tag
// =========================================================
(function () {
    let meta = document.querySelector('meta[name="author"]');
    if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "author");
        document.head.appendChild(meta);
    }
    meta.setAttribute("content", "Shrishail Bagale");
})();
