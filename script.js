// VIBE PROFILE STUDIO
// ==================================================================
// STEP 1 - VARIABLES AND SAVED USERNAMES LIST
// ==================================================================
const savedHandles = [];
let selectedStyle = "classic";
let currentHandle = "";
const byId = (id) => document.getElementById(id);

// ==================================================================
// STEP 2 - CREATE USERNAME: PARAMETERS, LIST, LOOP, SELECTION
// ==================================================================
function createUsername(nameParts, style) {
    let username = "";
    const pieces = [];
    for (let i = 0; i < nameParts.length; i++) {
        const cleanedName = nameParts[i].trim().toLowerCase();
        if (style === "initials") {
            pieces.push(cleanedName.slice(0, 1));
        } else if (style === "classic") {
            pieces.push(cleanedName.slice(0, 3));
        } else if (style === "mirror") {
            pieces.push(cleanedName.slice(0, 2));
        } else {
            pieces.push(cleanedName.slice(0, 3));
        }
    }
    if (style === "mirror") {
        const base = pieces.join("");
        username = base + base.split("").reverse().join("");
    } else if (style === "initials") {
        username = pieces.join("") + "vibe";
    } else {
        username = pieces.join("");
    }
    return username;
}

// ==================================================================
// STEP 3 - READ FORM INPUTS
// ==================================================================
function getNames() {
    return [byId("firstName").value.trim(), byId("lastName").value.trim()];
}

// ==================================================================
// STEP 4 - BUILD PROFILE AND SELECT MATCHING IMAGES
// ==================================================================
function updateProfile() {
    const names = getNames();
    if (!names[0] || !names[1]) {
        currentHandle = "";
        byId("handleMessage").textContent = "Please enter both a first and last name.";
        return;
    }

    currentHandle = createUsername(names, selectedStyle);
    const firstName = names[0].toLowerCase();
    const initials = (names[0][0] + names[1][0]).toUpperCase();
    const bio = byId("bio").value.trim();

    byId("previewName").textContent = names.join(" ");
    byId("previewHandle").textContent = "@" + currentHandle;
    byId("previewBio").textContent = bio || "Your story starts here. ✨";
    byId("initialsDisplay").textContent = initials;

    // Choose the photo and cover using the FIRST NAME.
    let profileImage = "";
    let backgroundImage = "";
    if (firstName === "jordan") {
        profileImage = "images/jordan.png";
        backgroundImage = "images/jordan-bg.png";
    } else if (firstName === "maya") {
        profileImage = "images/maya.png";
        backgroundImage = "images/maya-bg.png";
    }

    const photo = byId("profilePhoto");
    const avatarInitials = byId("avatarInitials");
    const background = byId("profileBackground");

    avatarInitials.textContent = initials;
    if (profileImage) {
        photo.src = profileImage;
        photo.alt = names[0] + " profile picture";
        photo.style.display = "block";
        avatarInitials.hidden = true;
    } else {
        photo.removeAttribute("src");
        photo.style.display = "none";
        avatarInitials.hidden = false;
    }

    background.style.backgroundImage = backgroundImage
        ? `linear-gradient(90deg, #21173455, #21173422), url("${backgroundImage}")`
        : "linear-gradient(120deg, #46336e, #20172f)";

    byId("charCount").textContent = currentHandle.length;
    byId("styleDisplay").textContent = selectedStyle[0].toUpperCase() + selectedStyle.slice(1);
    byId("generatedHandle").textContent = "@" + currentHandle;
    byId("handleMessage").textContent = "Profile created successfully!";
}

// ==================================================================
// STEP 5 - CLEAN A STRING USING SLICE
// ==================================================================
function cleanText() {
    const original = byId("dirtyText").value;
    if (original.length < 4) {
        byId("cleanResult").textContent = "Enter at least 4 characters";
        return;
    }
    byId("cleanResult").textContent = original.slice(2, -2) || "(empty string)";
}

// ==================================================================
// STEP 6 - DISPLAY SAVED USERNAMES
// ==================================================================
function renderSavedHandles() {
    const list = byId("savedList");
    list.replaceChildren();
    byId("savedCount").textContent = savedHandles.length + " SAVED";
    if (savedHandles.length === 0) {
        const empty = document.createElement("li");
        empty.className = "empty";
        empty.textContent = "Your saved usernames will appear here.";
        list.appendChild(empty);
        return;
    }
    for (let i = 0; i < savedHandles.length; i++) {
        const item = document.createElement("li");
        const label = document.createElement("span");
        const remove = document.createElement("button");
        label.textContent = "@" + savedHandles[i];
        remove.textContent = "Remove";
        remove.setAttribute("aria-label", "Remove @" + savedHandles[i]);
        remove.addEventListener("click", () => {
            savedHandles.splice(i, 1);
            renderSavedHandles();
        });
        item.append(label, remove);
        list.appendChild(item);
    }
}
// ==================================================================
// STEP 7 - CONNECT BUTTONS AND CONTROLS (CRASH-PROOF)
// ==================================================================
if (byId("buildProfile")) {
    byId("buildProfile").addEventListener("click", updateProfile);
}

if (byId("generateHandle")) {
    byId("generateHandle").addEventListener("click", updateProfile);
}

if (byId("bio")) {
    byId("bio").addEventListener("input", () => {
        if (byId("bioCount")) {
            byId("bioCount").textContent = byId("bio").value.length + " / 100";
        }
    });
}

for (const button of document.querySelectorAll(".style-option")) {
    button.addEventListener("click", () => {
        selectedStyle = button.dataset.style;
        for (const option of document.querySelectorAll(".style-option")) {
            const isSelected = option === button;
            option.classList.toggle("selected", isSelected);
            option.setAttribute("aria-pressed", String(isSelected));
        }
        // Only trigger update if elements exist
        if (byId("firstName") && byId("previewName")) {
            updateProfile();
        }
    });
}

// ==================================================================
// STEP 8 - SAVE, REMOVE, AND CLEAR USERNAMES (CRASH-PROOF)
// ==================================================================
if (byId("saveHandle")) {
    byId("saveHandle").addEventListener("click", () => {
        if (!currentHandle) return;
        if (savedHandles.includes(currentHandle)) {
            if (byId("handleMessage")) byId("handleMessage").textContent = "This handle is already saved.";
            return;
        }
        savedHandles.push(currentHandle);
        if (byId("savedList")) renderSavedHandles();
        if (byId("handleMessage")) byId("handleMessage").textContent = "Username saved!";
    });
}

if (byId("clearSaved")) {
    byId("clearSaved").addEventListener("click", () => {
        savedHandles.length = 0;
        if (byId("savedList")) renderSavedHandles();
    });
}

if (byId("cleanText")) {
    byId("cleanText").addEventListener("click", cleanText);
}

// ==================================================================
// STEP 9 - INITIALIZE THE APP (CRASH-PROOF)
// ==================================================================
if (byId("bio") && byId("bioCount")) {
    byId("bioCount").textContent = byId("bio").value.length + " / 100";
}

// Only auto-run initialization functions if their items exist
if (byId("firstName") && byId("lastName") && byId("previewName")) {
    updateProfile();
}
if (byId("dirtyText") && byId("cleanResult")) {
    cleanText();
}
if (byId("savedList")) {
    renderSavedHandles();
}

