const viewer = document.querySelector("#heart-model");
const status = document.querySelector("#model-status");
const arLaunch = document.querySelector("#ar-launch");

const modelUrl = "https://raw.githubusercontent.com/Alliedbeast/Heart-AR/main/assets/anatomical-human-heart.glb";
const pageUrl = "https://alliedbeast.github.io/Heart-AR/";
const isAndroid = /Android/i.test(navigator.userAgent);

if (viewer && status) {
  viewer.addEventListener("load", () => {
    status.textContent = "3D model ready";
  });

  viewer.addEventListener("error", () => {
    status.textContent = "Could not load the 3D model";
  });

  viewer.addEventListener("ar-status", (event) => {
    const state = event.detail.status;
    if (state === "session-started") status.textContent = "AR is running";
    if (state === "object-placed") status.textContent = "Heart placed in your space";
    if (state === "not-presenting") status.textContent = "3D model ready";
    if (state === "failed") status.textContent = "AR could not start";
  });

  if (arLaunch && isAndroid) {
    const intentUrl =
      "intent://arvr.google.com/scene-viewer/1.0?file=" +
      encodeURIComponent(modelUrl) +
      "&mode=ar_preferred&title=HeartAR" +
      "#Intent;scheme=https;package=com.google.android.googlequicksearchbox;" +
      "action=android.intent.action.VIEW;S.browser_fallback_url=" +
      encodeURIComponent(pageUrl) +
      ";end;";
    arLaunch.href = intentUrl;
  }

  arLaunch?.addEventListener("click", (event) => {
    if (isAndroid) {
      status.textContent = "Opening Google AR viewer…";
      return;
    }

    event.preventDefault();
    if (viewer.canActivateAR) {
      viewer.activateAR();
    } else {
      status.textContent = "AR launch is supported on compatible Android phones";
    }
  });
}
