const viewer = document.querySelector("#heart-model");
const status = document.querySelector("#model-status");

if (viewer && status) {
  viewer.addEventListener("load", () => {
    status.textContent = "3D model ready";
  });

  viewer.addEventListener("error", () => {
    status.textContent = "Could not load the 3D model";
  });

  const arButton = viewer.querySelector('[slot="ar-button"]');

  if (arButton) {
    arButton.addEventListener("click", (event) => {
      // Handle activation directly in the tap gesture. This avoids relying
      // only on the component's internal slotted-button click handler.
      event.stopPropagation();

      if (!viewer.canActivateAR) {
        status.textContent = "AR is not available on this device or browser.";
        return;
      }

      status.textContent = "Opening augmented reality…";

      try {
        const activation = viewer.activateAR();
        Promise.resolve(activation).catch((error) => {
          console.error("Could not activate AR:", error);
          status.textContent = "AR could not open. Check AR services and permissions.";
        });
      } catch (error) {
        console.error("Could not activate AR:", error);
        status.textContent = "AR could not open. Check AR services and permissions.";
      }
    });
  }

  viewer.addEventListener("ar-status", (event) => {
    const state = event.detail.status;

    if (state === "session-started") {
      status.textContent = "AR camera started";
    } else if (state === "object-placed") {
      status.textContent = "Heart placed in your space";
    } else if (state === "not-presenting") {
      status.textContent = "3D model ready";
    } else if (state === "failed") {
      status.textContent = "AR could not start. Check camera permission and AR services.";
    }
  });
}
