const viewer = document.querySelector("#heart-model");
const status = document.querySelector("#model-status");

if (viewer && status) {
  viewer.addEventListener("load", () => {
    status.textContent = viewer.canActivateAR
      ? "3D model ready · AR available"
      : "3D model ready · AR unavailable in this browser";
  });

  viewer.addEventListener("error", (event) => {
    console.error("Heart model failed to load:", event);
    status.textContent = "Could not load the 3D model";
  });

  // Do not intercept the slotted AR button's click.
  // <model-viewer> must receive that original user gesture so it can
  // launch Scene Viewer / WebXR itself.

  viewer.addEventListener("ar-status", (event) => {
    const state = event.detail.status;

    if (state === "session-started") {
      status.textContent = "AR camera started";
    } else if (state === "object-placed") {
      status.textContent = "Heart placed in your space";
    } else if (state === "not-presenting") {
      status.textContent = viewer.canActivateAR
        ? "3D model ready · AR available"
        : "3D model ready · AR unavailable in this browser";
    } else if (state === "failed") {
      status.textContent =
        "AR could not start. Check camera permission and Google Play Services for AR.";
    }
  });
}
