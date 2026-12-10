const viewer = document.querySelector("#heart-model");
const status = document.querySelector("#model-status");
const arButton = document.querySelector("#launch-ar");

function showStatus(message) {
  if (status) status.textContent = message;
}

if (viewer) {
  viewer.addEventListener("load", () => {
    showStatus(viewer.canActivateAR
      ? "3D model ready · AR available"
      : "3D model ready · AR not supported here");
  });

  viewer.addEventListener("error", () => {
    console.error("Heart GLB failed to load");
    showStatus("3D model failed to load");
  });

  viewer.addEventListener("ar-status", (event) => {
    const state = event.detail.status;
    const messages = {
      "session-started": "AR camera started",
      "object-placed": "Heart placed in your space",
      "not-presenting": viewer.canActivateAR
        ? "3D model ready · AR available"
        : "AR closed · not available in this browser",
      failed: "AR launch failed. Update Google Play Services for AR and allow camera access."
    };
    showStatus(messages[state] || `AR status: ${state}`);
  });
}

if (viewer && arButton) {
  arButton.addEventListener("click", () => {
    if (!viewer.canActivateAR) {
      showStatus("AR unavailable. Open this page in Chrome and update Google Play Services for AR.");
      return;
    }

    showStatus("Opening Google Scene Viewer…");
    try {
      const launch = viewer.activateAR();
      if (launch && typeof launch.catch === "function") {
        launch.catch((error) => {
          console.error("AR launch failed:", error);
          showStatus("Could not open AR. Check Google Play Services for AR and camera permission.");
        });
      }
    } catch (error) {
      console.error("AR launch failed:", error);
      showStatus("Could not open AR. Check Google Play Services for AR and camera permission.");
    }
  });
}
