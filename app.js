const viewer = document.querySelector("#heart-model");
const status = document.querySelector("#model-status");
const arButton = document.querySelector("#ar-button");

if (viewer && status) {
  const updateARAvailability = () => {
    status.textContent = viewer.canActivateAR
      ? "3D model ready · AR available"
      : "3D model ready · Checking AR support";
  };

  viewer.addEventListener("load", updateARAvailability);

  viewer.addEventListener("error", () => {
    status.textContent = "Could not load the 3D model";
  });

  viewer.addEventListener("ar-status", (event) => {
    const state = event.detail.status;

    if (state === "session-started") {
      status.textContent = "AR is running";
    } else if (state === "object-placed") {
      status.textContent = "Heart placed in your space";
    } else if (state === "not-presenting") {
      status.textContent = "3D model ready";
    } else if (state === "failed") {
      status.textContent = "AR could not start · Check Chrome and Google Play Services for AR";
    }
  });

  arButton?.addEventListener("click", () => {
    window.setTimeout(() => {
      if (!viewer.canActivateAR) {
        status.textContent = "AR unavailable · Open this page in Chrome and update Google Play Services for AR";
      }
    }, 300);
  });
}
