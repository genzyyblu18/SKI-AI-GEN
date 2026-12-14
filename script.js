const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

function openMenu() {
    sidebar.classList.add("open");
    sidebarOverlay.classList.add("show");
    menuToggle.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");

    document.body.classList.add("menu-open");
}

function closeMenu() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("show");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

    document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", function() {
    if (sidebar.classList.contains("open")) {
        closeMenu();
    } else {
        openMenu();
    }
});

sidebarOverlay.addEventListener("click", closeMenu);

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function(link) {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});

window.addEventListener("resize", function() {
    if (window.innerWidth > 700) {
        closeMenu();
    }
});

const videoPrompt = document.getElementById("videoPrompt");
const promptCount = document.getElementById("promptCount");

const videoStyle = document.getElementById("videoStyle");
const videoDuration = document.getElementById("videoDuration");
const videoQuality = document.getElementById("videoQuality");

const previewFormat = document.getElementById("previewFormat");
const previewDuration = document.getElementById("previewDuration");
const previewQuality = document.getElementById("previewQuality");

const generateVideo = document.getElementById("generateVideo");

if (videoPrompt && promptCount) {

    videoPrompt.addEventListener("input", function () {

        promptCount.textContent =
            videoPrompt.value.length + " / 2000";

    });

}

const ratioOptions = document.querySelectorAll(".ratio-option");

ratioOptions.forEach(function (option) {

    option.addEventListener("click", function () {

        ratioOptions.forEach(function (item) {
            item.classList.remove("selected");
        });

        option.classList.add("selected");

        const selectedRatio = option.querySelector("input").value;

        if (previewFormat) {

            if (selectedRatio === "16:9") {
                previewFormat.textContent = "16:9 Landscape";
            }

            else if (selectedRatio === "9:16") {
                previewFormat.textContent = "9:16 Portrait";
            }

            else {
                previewFormat.textContent = "1:1 Square";
            }

        }

    });

});

if (videoDuration && previewDuration) {

    videoDuration.addEventListener("change", function () {

        previewDuration.textContent =
            videoDuration.value + " seconds";

    });

}

if (videoQuality && previewQuality) {

    videoQuality.addEventListener("change", function () {

        previewQuality.textContent =
            videoQuality.options[videoQuality.selectedIndex].text;

    });

}

const ideaCards = document.querySelectorAll(".idea-card");

ideaCards.forEach(function (card) {

    card.addEventListener("click", function () {

        if (videoPrompt) {

            videoPrompt.value = card.dataset.prompt;

            videoPrompt.dispatchEvent(
                new Event("input")
            );

            videoPrompt.focus();

        }

    });

});

if (generateVideo) {

    generateVideo.addEventListener("click", function () {

        if (!videoPrompt || videoPrompt.value.trim() === "") {

            alert("Please enter a description for your video first.");

            if (videoPrompt) {
                videoPrompt.focus();
            }

            return;

        }

        alert(
            "Your prompt is ready! The AI video generation engine has not been connected yet."
        );

    });

}

const imageInput = document.getElementById("imageInput");
const browseImage = document.getElementById("browseImage");
const imageUploadArea = document.getElementById("imageUploadArea");

const uploadPlaceholder = document.getElementById("uploadPlaceholder");
const imagePreviewContainer = document.getElementById("imagePreviewContainer");

const uploadedImage = document.getElementById("uploadedImage");
const resultImage = document.getElementById("resultImage");

const emptyImagePreview = document.getElementById("emptyImagePreview");
const removeImage = document.getElementById("removeImage");

const motionPrompt = document.getElementById("motionPrompt");
const motionCount = document.getElementById("motionCount");

const imageDuration = document.getElementById("imageDuration");
const imageQuality = document.getElementById("imageQuality");

const imageFileName = document.getElementById("imageFileName");
const imagePreviewDuration = document.getElementById("imagePreviewDuration");
const imagePreviewQuality = document.getElementById("imagePreviewQuality");

const generateImageVideo = document.getElementById("generateImageVideo");

let selectedImageURL = null;


if (browseImage && imageInput) {

    browseImage.addEventListener("click", function () {
        imageInput.click();
    });

}

function displayImage(file) {

    if (!file) {
        return;
    }

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {
        alert("Please select a JPG, PNG or WEBP image.");
        return;
    }

    if (file.size > 10 * 1024 * 1024) {
        alert("Your image must be smaller than 10MB.");
        return;
    }

    if (selectedImageURL) {
        URL.revokeObjectURL(selectedImageURL);
    }

    selectedImageURL = URL.createObjectURL(file);

    uploadedImage.src = selectedImageURL;
    resultImage.src = selectedImageURL;

    uploadPlaceholder.hidden = true;
    imagePreviewContainer.hidden = false;

    emptyImagePreview.hidden = true;
    resultImage.hidden = false;

    imageFileName.textContent = file.name;

}

if (imageInput) {

    imageInput.addEventListener("change", function () {

        const file = imageInput.files[0];

        displayImage(file);

    });

}

if (imageUploadArea) {

    imageUploadArea.addEventListener("dragover", function (event) {

        event.preventDefault();

        imageUploadArea.classList.add("drag-over");

    });


    imageUploadArea.addEventListener("dragleave", function () {

        imageUploadArea.classList.remove("drag-over");

    });


    imageUploadArea.addEventListener("drop", function (event) {

        event.preventDefault();

        imageUploadArea.classList.remove("drag-over");

        const file = event.dataTransfer.files[0];

        displayImage(file);

    });

}

if (removeImage) {

    removeImage.addEventListener("click", function () {

        if (selectedImageURL) {
            URL.revokeObjectURL(selectedImageURL);
            selectedImageURL = null;
        }

        imageInput.value = "";

        uploadedImage.src = "";
        resultImage.src = "";

        uploadPlaceholder.hidden = false;
        imagePreviewContainer.hidden = true;

        emptyImagePreview.hidden = false;
        resultImage.hidden = true;

        imageFileName.textContent = "Not selected";

    });

}

if (motionPrompt && motionCount) {

    motionPrompt.addEventListener("input", function () {

        motionCount.textContent =
            motionPrompt.value.length + " / 1500";

    });

}

if (imageDuration && imagePreviewDuration) {

    imageDuration.addEventListener("change", function () {

        imagePreviewDuration.textContent =
            imageDuration.value + " seconds";

    });

}

if (imageQuality && imagePreviewQuality) {

    imageQuality.addEventListener("change", function () {

        imagePreviewQuality.textContent =
            imageQuality.options[imageQuality.selectedIndex].text;

    });

}

const imageIdeas = document.querySelectorAll(".image-idea");

imageIdeas.forEach(function (idea) {

    idea.addEventListener("click", function () {

        if (motionPrompt) {

            motionPrompt.value = idea.dataset.prompt;

            motionPrompt.dispatchEvent(
                new Event("input")
            );

            motionPrompt.focus();

        }

    });

});

if (generateImageVideo) {

    generateImageVideo.addEventListener("click", function () {

        if (!selectedImageURL) {

            alert("Please upload an image first.");

            return;

        }

        if (!motionPrompt.value.trim()) {

            alert("Please describe how you want your image to move.");

            motionPrompt.focus();

            return;

        }

        alert(
            "Your image and motion prompt are ready! The AI generation engine has not been connected yet."
        );

    });

}

const creationsGrid = document.getElementById("creationsGrid");
const libraryEmpty = document.getElementById("libraryEmpty");
const noResults = document.getElementById("noResults");

const videoSearch = document.getElementById("videoSearch");
const filterButtons = document.querySelectorAll(".filter-button");

const totalVideos = document.getElementById("totalVideos");
const textVideos = document.getElementById("textVideos");
const imageVideos = document.getElementById("imageVideos");


function getSavedVideos() {

    try {
        return JSON.parse(
            localStorage.getItem("skyAIGenVideos")
        ) || [];
    }

    catch (error) {
        return [];
    }

}

function updateLibraryStats(videos) {

    if (!totalVideos) return;

    totalVideos.textContent = videos.length;

    textVideos.textContent = videos.filter(function(video) {
        return video.type === "text";
    }).length;

    imageVideos.textContent = videos.filter(function(video) {
        return video.type === "image";
    }).length;

}

function displayCreations() {

    if (!creationsGrid) return;

    const videos = getSavedVideos();

    const searchText = videoSearch ?
        videoSearch.value.toLowerCase() : "";

    const activeFilter = document.querySelector(
        ".filter-button.active"
    );

    const filter = activeFilter ?
        activeFilter.dataset.filter : "all";

    const filteredVideos = videos.filter(function(video) {

        const matchesSearch =
            video.name.toLowerCase().includes(searchText);

        const matchesFilter =
            filter === "all" || video.type === filter;

        return matchesSearch && matchesFilter;

    });

    updateLibraryStats(videos);

    creationsGrid.innerHTML = "";

    libraryEmpty.hidden = videos.length !== 0;

    noResults.hidden =
        videos.length === 0 || filteredVideos.length !== 0;

    filteredVideos.forEach(function(video) {

        const card = document.createElement("article");
        card.className = "creation-card";

        const thumbnail = document.createElement("div");
        thumbnail.className = "creation-thumbnail";

        const typeBadge = document.createElement("span");
        typeBadge.className = "creation-type";
        typeBadge.textContent =
            video.type === "text" ? "TEXT TO VIDEO" : "IMAGE TO VIDEO";

        thumbnail.appendChild(typeBadge);

        if (video.url) {

            const videoElement = document.createElement("video");

            videoElement.src = video.url;
            videoElement.controls = true;
            videoElement.preload = "metadata";

            thumbnail.appendChild(videoElement);

        }

        const details = document.createElement("div");
        details.className = "creation-details";

        const name = document.createElement("h3");
        name.textContent = video.name;

        const date = document.createElement("p");
        date.textContent = video.date || "Saved video";

        const actions = document.createElement("div");
        actions.className = "creation-actions";

        const download = document.createElement("a");
        download.textContent = "Download";
        download.href = video.url || "#";
        download.download = video.name + ".mp4";

        const remove = document.createElement("button");
        remove.className = "delete-video";
        remove.textContent = "Delete";

        remove.addEventListener("click", function() {

            const confirmDelete = confirm(
                "Are you sure you want to delete this video?"
            );

            if (!confirmDelete) return;

            const updatedVideos = getSavedVideos().filter(
                function(item) {
                    return item.id !== video.id;
                }
            );

            localStorage.setItem(
                "skyAIGenVideos",
                JSON.stringify(updatedVideos)
            );

            displayCreations();

        });

        actions.appendChild(download);
        actions.appendChild(remove);

        details.appendChild(name);
        details.appendChild(date);
        details.appendChild(actions);

        card.appendChild(thumbnail);
        card.appendChild(details);

        creationsGrid.appendChild(card);

    });

}

if (videoSearch) {

    videoSearch.addEventListener("input", displayCreations);

}

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        displayCreations();

    });

});


if (creationsGrid) {

    displayCreations();

}

const workspaceName = document.getElementById("workspaceName");
const workspaceEmail = document.getElementById("workspaceEmail");
const saveProfile = document.getElementById("saveProfile");

if (workspaceName && workspaceEmail) {

    const savedName = localStorage.getItem("skyWorkspaceName");
    const savedEmail = localStorage.getItem("skyWorkspaceEmail");

    if (savedName) workspaceName.value = savedName;
    if (savedEmail) workspaceEmail.value = savedEmail;

}

if (saveProfile) {

    saveProfile.addEventListener("click", function () {

        const name = workspaceName.value.trim();
        const email = workspaceEmail.value.trim();

        if (!name) {
            alert("Please enter a workspace name.");
            return;
        }

        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        localStorage.setItem("skyWorkspaceName", name);
        localStorage.setItem("skyWorkspaceEmail", email);

        alert("Your profile preferences have been saved.");

    });

}

const themeOptions = document.querySelectorAll(
    'input[name="theme"]'
);

function applyTheme(theme) {

    document.body.classList.toggle(
        "light-mode",
        theme === "light"
    );

}

const savedTheme = localStorage.getItem("skyTheme") || "dark";

applyTheme(savedTheme);

themeOptions.forEach(function (option) {

    option.checked = option.value === savedTheme;

    option.closest(".theme-option").classList.toggle(
        "selected",
        option.checked
    );

    option.addEventListener("change", function () {

        if (option.checked) {

            localStorage.setItem("skyTheme", option.value);

            applyTheme(option.value);

            themeOptions.forEach(function (item) {
                item.closest(".theme-option").classList.toggle(
                    "selected",
                    item.checked
                );
            });

        }

    });

});

const defaultQuality = document.getElementById("defaultQuality");
const defaultDuration = document.getElementById("defaultDuration");
const defaultRatio = document.getElementById("defaultRatio");

const saveGeneration = document.getElementById("saveGeneration");

if (defaultQuality && defaultDuration && defaultRatio) {

    defaultQuality.value =
        localStorage.getItem("skyDefaultQuality") || "720p";

    defaultDuration.value =
        localStorage.getItem("skyDefaultDuration") || "5";

    defaultRatio.value =
        localStorage.getItem("skyDefaultRatio") || "16:9";

}

if (saveGeneration) {

    saveGeneration.addEventListener("click", function () {

        localStorage.setItem(
            "skyDefaultQuality",
            defaultQuality.value
        );

        localStorage.setItem(
            "skyDefaultDuration",
            defaultDuration.value
        );

        localStorage.setItem(
            "skyDefaultRatio",
            defaultRatio.value
        );

        alert("Your generation preferences have been saved.");

    });

}

const storageVideoCount = document.getElementById(
    "storageVideoCount"
);

if (storageVideoCount) {

    let videos = [];

    try {
        videos = JSON.parse(
            localStorage.getItem("skyAIGenVideos")
        ) || [];
    }

    catch (error) {
        videos = [];
    }

    storageVideoCount.textContent =
        videos.length + (videos.length === 1 ? " video" : " videos");

}

const resetSettings = document.getElementById("resetSettings");

if (resetSettings) {

    resetSettings.addEventListener("click", function () {

        const confirmReset = confirm(
            "Reset your theme and generation preferences to their defaults? Your saved videos will not be deleted."
        );

        if (!confirmReset) return;

        localStorage.removeItem("skyTheme");
        localStorage.removeItem("skyDefaultQuality");
        localStorage.removeItem("skyDefaultDuration");
        localStorage.removeItem("skyDefaultRatio");

        alert("Your preferences have been reset. The page will reload.");

        location.reload();

    });

}


const settingsNavLinks = document.querySelectorAll(
    ".settings-nav-link"
);

settingsNavLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        settingsNavLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});
