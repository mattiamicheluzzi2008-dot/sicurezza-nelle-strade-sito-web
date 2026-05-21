const menuToggle = document.querySelector(".menu-toggle");
const siteMenu = document.querySelector("#site-menu");

function closeMenu() {
  siteMenu?.classList.remove("is-open");
  siteMenu?.setAttribute("aria-hidden", "true");
  menuToggle?.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

menuToggle?.addEventListener("click", () => {
  const isOpen = siteMenu.classList.contains("is-open");
  siteMenu.classList.toggle("is-open", !isOpen);
  siteMenu.setAttribute("aria-hidden", String(isOpen));
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  document.body.classList.toggle("menu-open", !isOpen);
});

siteMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (event) => {
  if (!siteMenu || !menuToggle) {
    return;
  }

  const clickedInsideMenu = siteMenu.contains(event.target);
  const clickedToggle = menuToggle.contains(event.target);

  if (!clickedInsideMenu && !clickedToggle) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

window.initBolzanoMap = function initBolzanoMap() {
  const mapTarget = document.querySelector("#bolzano-map");

  if (!mapTarget || !window.google) {
    return;
  }

  const map = new google.maps.Map(mapTarget, {
    center: { lat: 46.4983, lng: 11.3548 },
    zoom: 13,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: true,
  });

  new google.maps.Marker({
    position: { lat: 46.4983, lng: 11.3548 },
    map,
    title: "Centro di Bolzano",
  });

  const surveyZones = [
    { name: "Stazione", lat: 46.4968, lng: 11.3582, radius: 130 },
    { name: "Piazza Verdi", lat: 46.4946, lng: 11.3546, radius: 95 },
    { name: "Casanova", lat: 46.4773, lng: 11.3245, radius: 520 },
    { name: "Firmian", lat: 46.4832, lng: 11.3149, radius: 420 },
    { name: "Piazza Universita", lat: 46.4981, lng: 11.3511, radius: 95 },
    { name: "Oltrisarco", lat: 46.4797, lng: 11.3492, radius: 480 },
    { name: "Zona industriale", lat: 46.4699, lng: 11.3267, radius: 620 },
  ];

  surveyZones.forEach((zone) => {
    const circle = new google.maps.Circle({
      strokeColor: "#c64035",
      strokeOpacity: 0.95,
      strokeWeight: 3,
      fillColor: "#c64035",
      fillOpacity: 0.16,
      map,
      center: { lat: zone.lat, lng: zone.lng },
      radius: zone.radius,
    });

    const infoWindow = new google.maps.InfoWindow({
      content: `${zone.name}: zona citata nel sondaggio`,
    });

    circle.addListener("click", () => {
      infoWindow.setPosition({ lat: zone.lat, lng: zone.lng });
      infoWindow.open({ map });
    });
  });

  const streets = [
    {
      name: "Via Resia",
      origin: "Via Resia 1, Bolzano, Italy",
      destination: "Via Resia 105, Bolzano, Italy",
    },
    {
      name: "Via Palermo",
      origin: "Via Palermo 1, Bolzano, Italy",
      destination: "Via Palermo 90, Bolzano, Italy",
    },
    {
      name: "Via Milano",
      origin: "Via Milano 1, Bolzano, Italy",
      destination: "Via Milano 120, Bolzano, Italy",
    },
    {
      name: "Viale Trento",
      origin: "Viale Trento 1, Bolzano, Italy",
      destination: "Viale Trento 60, Bolzano, Italy",
    },
  ];

  const directionsService = new google.maps.DirectionsService();

  streets.forEach((street) => {
    const renderer = new google.maps.DirectionsRenderer({
      map,
      suppressMarkers: true,
      preserveViewport: true,
      polylineOptions: {
        strokeColor: "#c64035",
        strokeOpacity: 0.95,
        strokeWeight: 7,
      },
    });

    directionsService.route(
      {
        origin: street.origin,
        destination: street.destination,
        travelMode: google.maps.TravelMode.WALKING,
      },
      (result, status) => {
        if (status === "OK") {
          renderer.setDirections(result);
          return;
        }

        console.warn(`Impossibile evidenziare ${street.name}: ${status}`);
      }
    );
  });
};

const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");

contactForm?.addEventListener("submit", async (event) => {
  const formData = new FormData(contactForm);
  const accessKey = formData.get("access_key");

  if (accessKey === "INSERISCI_ACCESS_KEY_WEB3FORMS") {
    event.preventDefault();
    formNote.textContent =
      "Per inviare davvero il messaggio a sophie.barberracorrado@liceopertinibz.it serve inserire la access key di Web3Forms.";
    return;
  }

  event.preventDefault();
  formNote.textContent = "Invio in corso...";

  const response = await fetch(contactForm.action, {
    method: "POST",
    body: formData,
  });

  if (response.ok) {
    contactForm.reset();
    formNote.textContent = "Messaggio inviato correttamente.";
    return;
  }

  formNote.textContent = "Invio non riuscito. Controlla la configurazione del modulo.";
});

const videoModal = document.querySelector("#video-modal");
const modalVideo = document.querySelector("#modal-video");
const videoClose = document.querySelector(".video-close");

document.querySelectorAll(".video-open").forEach((button) => {
  button.addEventListener("click", async () => {
    const source = button.dataset.videoSrc;

    modalVideo.src = source;
    videoModal.classList.add("is-open");
    videoModal.setAttribute("aria-hidden", "false");
    await modalVideo.play().catch(() => {});

    if (videoModal.requestFullscreen) {
      await videoModal.requestFullscreen().catch(() => {});
    }

    if (screen.orientation?.lock) {
      await screen.orientation.lock("landscape").catch(() => {});
    }
  });
});

function closeVideoModal() {
  if (!videoModal || !modalVideo) {
    return;
  }

  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
  videoModal.classList.remove("is-open");
  videoModal.setAttribute("aria-hidden", "true");
}

videoClose?.addEventListener("click", closeVideoModal);

document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && videoModal?.classList.contains("is-open")) {
    closeVideoModal();
  }
});
