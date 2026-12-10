# HeartAR — Interactive 3D Human Heart & Augmented Reality

HeartAR is a small, mobile-friendly educational prototype that lets a visitor inspect a 3D anatomical human heart in the browser and, on a compatible device, place it in their surroundings using augmented reality (AR).

**Live prototype:** https://alliedbeast.github.io/Heart-AR/  
**Repository:** https://github.com/Alliedbeast/Heart-AR

> **Project status:** Working trial prototype. The browser-based 3D viewer and AR launch path have been brought to a working state and manually confirmed by the project owner. This is a miniature proof of concept, not yet a complete anatomy-learning platform. AR tracking stability can still depend on the phone, lighting, surface, and AR runtime.

---

## 1. What we built

The prototype currently provides:

- A 3D human heart model loaded from a local GLB asset in the repository.
- Browser interaction: rotate the model by dragging and zoom using touch/pinch or supported pointer controls.
- A native **View in your space** button supplied through the `model-viewer` AR button slot.
- AR launch through the WebXR and Google Scene Viewer modes supported by `model-viewer`.
- Floor placement configuration for the AR experience.
- A small status area that reports model loading, model errors, and AR session status.
- A responsive, dark-themed page designed to work on desktop and mobile screens.
- Static hosting through GitHub Pages; no application server is required.

The purpose of this first version was to prove that a real 3D anatomical model could be displayed on a webpage and opened in mobile AR before adding educational features such as clickable heart structures and labels.

## 2. System architecture

This is a **static, client-side web application**. There is no backend, database, login system, or API server in the current prototype.

```text
Visitor's browser (HTTPS / GitHub Pages)
                 |
                 v
             index.html
       page structure and viewer
                 |
        +--------+---------+
        |                  |
        v                  v
     style.css           app.js
   layout and UI       status and events
        |                  |
        +--------+---------+
                 |
                 v
       Google model-viewer 4.0.0
          (loaded as ES module)
                 |
                 v
      assets/anatomical-human-heart.glb
          local 3D heart model
                 |
        +--------+---------+
        |                  |
        v                  v
   Browser 3D view      AR hand-off
   rotate / zoom       WebXR / Scene Viewer
                           |
                           v
                 Phone camera + AR runtime
                 surface detection / placement
```

### Main components

| Component | Responsibility |
|---|---|
| `index.html` | Main page, metadata, model-viewer element, model source, AR attributes and native AR button |
| `style.css` | Page layout, responsive styling, viewer container, button and status presentation |
| `app.js` | Listens for model `load`, model `error`, and `ar-status` events; updates the visible status |
| `assets/anatomical-human-heart.glb` | 3D anatomical heart model used by the viewer |
| GitHub Pages | Publishes the static website over HTTPS |
| Google model-viewer 4.0.0 | Displays the GLB model and provides browser and AR integration |

### Technology choices

- **HTML5** — document structure and the `<model-viewer>` component.
- **CSS3** — visual design and responsive layout.
- **Vanilla JavaScript** — lightweight event handling; no framework or bundler.
- **Google model-viewer 4.0.0** — 3D rendering, camera controls, and AR hand-off.
- **glTF Binary (GLB)** — packaged 3D model asset.
- **WebXR / Google Scene Viewer** — AR modes requested by the viewer.
- **GitHub repository + GitHub Pages** — source control and static deployment.

The page loads model-viewer from Google's hosted CDN and loads the heart model from this repository. The site must be served from a secure HTTPS origin for the relevant browser AR capabilities.

## 3. How the current experience works

1. The browser loads `index.html`, the stylesheet, and `app.js`.
2. The model-viewer web component is loaded from the Google CDN.
3. The component fetches `assets/anatomical-human-heart.glb` and displays the heart.
4. The visitor rotates and zooms the model using the viewer's built-in camera controls.
5. The visitor taps the slotted **View in your space** button.
6. The button is handled by model-viewer's own AR implementation. The page requests the configured AR modes: `webxr scene-viewer`.
7. The compatible phone/browser/AR runtime handles camera access, tracking, and placement.
8. The JavaScript status listeners display relevant model and AR state messages.

The current HTML intentionally keeps the AR button inside the `<model-viewer>` element and does not attach a custom click handler to it.

## 4. Development journey: failures, fixes, and confirmed successes

This prototype required several debugging and recovery rounds. The notes below preserve the important lessons so a future developer does not repeat the same mistakes.

### Problems encountered

| Problem | What happened | Lesson / resolution |
|---|---|---|
| AR button appeared to do nothing | Tapping **View in your space** did not produce a usable AR session. | Inspect the native button wiring and event flow before replacing the AR implementation. |
| AR attempted to open but showed no usable content / returned to the browser | The hand-off did not complete reliably during early tests. | Check the model-viewer configuration, device/browser AR support, permissions, and the AR runtime. A redirect alone does not prove AR is working. |
| Custom click handling interfered with AR | An earlier `app.js` click handler intercepted the AR button event, stopped propagation, and attempted to call `activateAR()` manually. | This conflicted with the component's built-in AR button behavior. The custom click handler and manual activation were removed. |
| AR button integration needed restoring | The page needed the documented native button slot. | Restored `<button slot="ar-button">...` inside `<model-viewer>`. |
| Attempts to control model scale affected zoom | Adding `ar-scale="fixed"` removed the expected user scaling/pinch-zoom behavior. | That attribute was removed. Do not use fixed scale as a shortcut for solving tracking drift. |
| Heart appeared to shift or drift in the AR scene | The owner reported that the placed model could move or seem to slip in the real-world view. | This is a tracking/placement stability concern, not the same as browser model scaling. It has not been proven solved by the current code. Investigate AR tracking, surface detection, anchors, device conditions, and runtime behavior separately. |

### What ultimately worked

- The original GLB asset was retained and referenced at its repository path.
- The page was restored to the native model-viewer AR button pattern.
- The manual AR click interception and manual `activateAR()` call were removed.
- The AR attributes were restored with `ar` enabled and `ar-modes="webxr scene-viewer"`.
- The user manually confirmed that the AR launch flow was working after the native-button correction.
- The later fixed-scale experiment was reverted, restoring the default scaling behavior in the source so pinch zoom is not deliberately disabled.
- The current JavaScript is limited to status/event handling and does not override the built-in AR button.

### Attempt and success counts

We did not maintain a numbered test log during development. Therefore, **an exact count of failed attempts and successful attempts cannot be stated reliably**. The recorded history confirms multiple failed debugging rounds and at least one user-confirmed working AR launch milestone. Do not turn these qualitative notes into invented numeric statistics.

## 5. Important implementation rules — what to do and what not to do

### Do

- Keep the `<model-viewer>` AR button inside the component using `slot="ar-button"`.
- Let model-viewer handle its own AR button click and AR session activation.
- Keep the `ar` attribute enabled and explicitly review the configured `ar-modes` when testing compatibility.
- Keep the GLB file at the exact path referenced by the `src` attribute.
- Test the ordinary 3D view and AR mode separately.
- Test on the actual target phone using a current compatible browser and AR runtime.
- Check camera permission, HTTPS, Google Play Services for AR availability, lighting, and a textured, well-lit surface when diagnosing AR problems.
- Make one small, reversible change at a time.
- Verify the source file and deployed website after every meaningful change.
- Preserve a known-working commit before experimenting with AR behavior.

### Do not

- Do not add a click listener to the slotted AR button that calls `stopPropagation()` or manually calls `activateAR()` unless there is a documented, tested reason.
- Do not intercept the native AR button event just to show a custom message.
- Do not add `ar-scale="fixed"` as a supposed fix for positional drift; it changes scaling behavior and can remove the expected pinch-to-zoom experience.
- Do not assume that a successful redirect to an AR app means the model has loaded or been placed.
- Do not change the model source path, AR button slot, AR modes, and JavaScript event handling all at once.
- Do not claim that tracking drift is fixed without testing the behavior on the target device in a real environment.
- Do not remove working browser controls while trying to fix a separate AR tracking problem.

## 6. Testing and troubleshooting checklist

Use this checklist whenever the project is changed or deployed.

### Browser / 3D viewer

- [ ] Open the HTTPS website.
- [ ] Confirm the heart model appears.
- [ ] Confirm the status changes from loading to ready.
- [ ] Drag to rotate the model.
- [ ] Pinch to zoom in and out on a touchscreen.
- [ ] Check the browser console and network panel if the model does not load.
- [ ] Confirm the GLB request uses the correct path and succeeds.

### AR

- [ ] Use a compatible Android device and browser.
- [ ] Confirm camera permission is granted.
- [ ] Confirm the phone's AR services are installed and up to date where required.
- [ ] Tap the native **View in your space** button.
- [ ] Confirm the AR experience actually displays the heart, not merely that another app opens.
- [ ] Test placement on a well-lit, textured surface.
- [ ] Observe whether the model stays aligned when the phone moves.
- [ ] Test whether pinch zoom remains available in AR.
- [ ] Repeat in a second environment to distinguish code problems from tracking/environment limitations.

### If something breaks

1. Identify whether the failure is in the normal 3D viewer, the AR hand-off, model placement, or tracking after placement.
2. Check the latest deployed source and deployment status before changing code.
3. Compare the changed file with the last known-working version.
4. Revert the smallest faulty change rather than rewriting unrelated files.
5. Retest the exact failed behavior on the target device.

## 7. Current limitations

- This is a single-model demonstration, not a complete educational anatomy application.
- There are no clickable anatomical regions, part names, labels, quizzes, or explanatory overlays yet.
- The model is a single GLB asset; no custom anatomy segmentation or hotspot metadata is currently implemented.
- There is no backend, database, analytics, user account, or content-management system.
- AR tracking and placement depend on device hardware, browser support, the AR runtime, lighting, and the physical environment.
- The reported positional drift has not been conclusively eliminated. The current source preserves normal scaling/pinch behavior and the working native AR launch path; that should not be confused with a verified tracking-stability fix.
- Exact counts of development failures and successes were not recorded.

## 8. Future roadmap

The following is a proposed roadmap, not a claim that these features already exist.

### Phase 1 — Stabilize the prototype
- [ ] Re-test AR launch and pinch zoom after deployment.
- [ ] Record device model, browser version, AR runtime version, and test environment.
- [ ] Investigate positional drift with controlled tests on different surfaces and lighting.
- [ ] Evaluate supported WebXR hit-testing / anchor-based placement approaches before introducing custom tracking code.
- [ ] Preserve a tagged or clearly identified known-working release.

### Phase 2 — Make the heart educational
- [ ] Add selectable hotspots to important heart structures.
- [ ] Show the name of a selected structure.
- [ ] Add short descriptions of each part's function.
- [ ] Add labels that remain readable on mobile.
- [ ] Provide a reset-view control and a simple guided exploration mode.

### Phase 3 — Improve the learning experience
- [ ] Add a guided path through the heart's major structures.
- [ ] Add simple learning questions or a quiz.
- [ ] Add optional explanations of blood flow through the heart.
- [ ] Improve accessibility, loading feedback, and error messages.

### Phase 4 — Expand and maintain
- [ ] Consider additional anatomy models only after the heart prototype is reliable.
- [ ] Optimize 3D assets for mobile download and rendering performance.
- [ ] Add automated checks for static files and basic page behavior.
- [ ] Document supported devices and known compatibility limitations.
- [ ] Keep deployment and rollback steps documented.

## 9. Repository structure

```text
Heart-AR/
├── assets/
│   ├── anatomical-human-heart.glb
│   └── README.md
├── app.js
├── index.html
├── style.css
└── README.md
```

The main model path used by the webpage is:

```text
assets/anatomical-human-heart.glb
```

## 10. Running and deploying

### Run locally

Because this is a static website, serve the repository directory with any simple local HTTP server. For example, with Python installed:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser for the regular 3D viewer. Localhost is treated as a secure context by many browsers, but AR availability still depends on browser and device support. Use the deployed HTTPS site for the normal published-device test.

### Deploy

The project is published using GitHub Pages from the repository's configured publishing source. Commit and push changes to the publishing branch, then wait for the Pages deployment to finish before testing the live URL. A successful Git commit does not by itself prove that the latest website deployment has completed.

Live URL: https://alliedbeast.github.io/Heart-AR/

---

## 11. Final project note

HeartAR began as a miniature experiment: load a human heart model, make it interactive, and try to place it in the real world through a phone. The most important engineering lesson from this prototype was to preserve the 3D component's native AR behavior instead of fighting it with custom event interception.

The next version should build on the working foundation carefully: first measure and improve real-world placement stability, then add educational interactions. Keep the prototype small, test each change on the actual device, and protect the known-working version.
