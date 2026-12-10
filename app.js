const viewer = document.querySelector("#heart-model");
const status = document.querySelector("#model-status");

if (viewer && status) {
  viewer.addEventListener("load", () => {
    status.textContent = viewer.canActivateAR
      ? "3D model ready · AR supported"
      : "3D model ready · AR not detected";
  });

  viewer.addEventListener("error", (event) => {
    console.error("Heart model failed to load:", event);
    status.textContent = "Could not load the 3D model";
  });

  viewer.addEventListener("ar-status", (event) => {
    const messages = {
      "session-started": "AR camera started",
      "object-placed": "Heart placed in your space",
      "not-presenting": "3D model ready",
      "failed": "AR failed to start. Check Chrome camera permission and Google Play Services for AR."
    };
    status.textContent = messages[event.detail.status] || "AR status: " + event.detail.status;
  });
}
