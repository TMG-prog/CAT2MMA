document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("promo-video");
    const videoContainer = document.getElementById("video-container");
    const actionBtn = document.getElementById("video-action-btn");

    
    actionBtn.addEventListener("click", () => {
        if (videoContainer.classList.contains("hidden")) {
            videoContainer.classList.remove("hidden");
            video.play().catch(error => {
                console.log("Autoplay blocked by browser configurations until user interaction:", error);
            });
            actionBtn.textContent = "Hide Video";
        } else {
            video.pause();
            videoContainer.classList.add("hidden");
            actionBtn.textContent = "Show & Play Video";
        }
    });

    actionBtn.textContent = "Hide Video";
});