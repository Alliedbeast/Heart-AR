const heartModel = document.querySelector("#heart-model");
const modelStatus = document.querySelector("#model-status");

if (heartModel && modelStatus) {
  heartModel.addEventListener("load", () => {
    modelStatus.textContent = "3D model loaded";
  });

  heartModel.addEventListener("error", () => {
    modelStatus.textContent = "3D model file not added yet";
  });

  heartModel.addEventListener("ar-status", (event) => {
    if (event.detail.status === "session-started") {
      modelStatus.textContent = "AR session started";
    } else if (event.detail.status === "not-presenting") {
      modelStatus.textContent = "3D viewer ready";
    }
  });
}
