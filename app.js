const viewer = document.querySelector("#heart-model");
const status = document.querySelector("#model-status");

if (viewer && status) {
  viewer.addEventListener("load", () => {
    status.textContent = "3D model ready";
  });

  viewer.addEventListener("error", () => {
    status.textContent = "Could not load the 3D model";
  });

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
