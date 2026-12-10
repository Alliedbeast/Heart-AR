const viewer = document.querySelector("#heart-model");
const status = document.querySelector("#model-status");
const partList = document.querySelector("#part-list");
const detailKicker = document.querySelector("#detail-kicker");
const detailTitle = document.querySelector("#detail-title");
const detailDescription = document.querySelector("#detail-description");
const detailFunction = document.querySelector("#detail-function");
const selectionCount = document.querySelector("#selection-count");

const heartParts = {
  aorta: {
    number: "01",
    category: "MAJOR BLOOD VESSEL",
    name: "Aorta",
    description: "The aorta is the largest artery in the body. It carries oxygen-rich blood away from the left ventricle to the rest of the body.",
    function: "Delivers oxygen-rich blood from the heart to the body."
  },
  "pulmonary-artery": {
    number: "02",
    category: "MAJOR BLOOD VESSEL",
    name: "Pulmonary artery",
    description: "The pulmonary artery carries oxygen-poor blood from the right ventricle toward the lungs, where the blood picks up oxygen.",
    function: "Carries oxygen-poor blood from the heart to the lungs."
  },
  "vena-cava": {
    number: "03",
    category: "MAJOR BLOOD VESSEL",
    name: "Vena cava",
    description: "The superior and inferior vena cava are the body's largest veins. They return oxygen-poor blood from the body to the right atrium.",
    function: "Returns oxygen-poor blood from the body to the heart."
  },
  "right-atrium": {
    number: "04",
    category: "UPPER HEART CHAMBER",
    name: "Right atrium",
    description: "The right atrium is the upper-right chamber of the heart. It receives oxygen-poor blood returning from the body through the venae cavae.",
    function: "Receives oxygen-poor blood and passes it to the right ventricle."
  },
  "left-atrium": {
    number: "05",
    category: "UPPER HEART CHAMBER",
    name: "Left atrium",
    description: "The left atrium is the upper-left chamber. It receives oxygen-rich blood from the lungs through the pulmonary veins.",
    function: "Receives oxygen-rich blood and passes it to the left ventricle."
  },
  "right-ventricle": {
    number: "06",
    category: "LOWER HEART CHAMBER",
    name: "Right ventricle",
    description: "The right ventricle is the lower-right chamber. Its muscular wall contracts to send oxygen-poor blood into the pulmonary artery and toward the lungs.",
    function: "Pumps oxygen-poor blood from the heart to the lungs."
  },
  "left-ventricle": {
    number: "07",
    category: "LOWER HEART CHAMBER",
    name: "Left ventricle",
    description: "The left ventricle is the lower-left chamber. It has a thick muscular wall because it must pump blood through the aorta to the entire body.",
    function: "Pumps oxygen-rich blood through the aorta to the body."
  },
  septum: {
    number: "08",
    category: "INTERNAL WALL",
    name: "Septum",
    description: "The septum is the muscular wall that separates the right and left sides of the heart and helps keep oxygen-poor and oxygen-rich blood apart.",
    function: "Separates the two sides of the heart."
  }
};

function selectPart(partId) {
  const part = heartParts[partId];
  if (!part) return;

  detailKicker.textContent = `PART ${part.number} · ${part.category}`;
  detailTitle.textContent = part.name;
  detailDescription.textContent = part.description;
  detailFunction.textContent = part.function;
  selectionCount.textContent = `Part ${part.number} of 08`;

  document.querySelectorAll("[data-part]").forEach((control) => {
    const active = control.dataset.part === partId;
    if (control.classList.contains("part-button")) {
      control.classList.toggle("is-active", active);
      control.setAttribute("aria-pressed", String(active));
    }
    if (control.classList.contains("heart-hotspot")) {
      control.classList.toggle("is-active", active);
    }
  });
}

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

if (partList) {
  partList.addEventListener("click", (event) => {
    const button = event.target.closest(".part-button");
    if (button) selectPart(button.dataset.part);
  });
}

if (viewer) {
  viewer.addEventListener("click", (event) => {
    const hotspot = event.target.closest(".heart-hotspot");
    if (hotspot) selectPart(hotspot.dataset.part);
  });
}

selectPart("aorta");
