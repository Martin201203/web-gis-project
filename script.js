const Map = await $arcgis.import("@arcgis/core/Map.js");
const Basemap = await $arcgis.import("@arcgis/core/Basemap.js");
const OpenStreetMapLayer = await $arcgis.import("@arcgis/core/layers/OpenStreetMapLayer.js");
const WebTileLayer = await $arcgis.import("@arcgis/core/layers/WebTileLayer.js");

const mapElement = document.querySelector("#map");
const statusText = document.querySelector("#status");
const coordinatesText = document.querySelector("#coordinates");

const btnSofia = document.querySelector("#btnSofia");
const btnPlovdiv = document.querySelector("#btnPlovdiv");
const btnVarna = document.querySelector("#btnVarna");
const resetView = document.querySelector("#resetView");

const zoomIn = document.querySelector("#zoomIn");
const zoomOut = document.querySelector("#zoomOut");

const basemapSelect = document.querySelector("#basemapSelect");

const cityInput = document.querySelector("#cityInput");
const searchCity = document.querySelector("#searchCity");

const osmBasemap = new Basemap({
    baseLayers: [
        new OpenStreetMapLayer()
    ],
    title: "OpenStreetMap"
});

const topoBasemap = new Basemap({
    baseLayers: [
        new WebTileLayer({
            urlTemplate: "https://tile.opentopomap.org/{level}/{col}/{row}.png"
        })
    ],
    title: "Topographic"
});

const map = new Map({
    basemap: osmBasemap
});

mapElement.map = map;

await mapElement.viewOnReady();

const cities = [
    {
        name: "Sofia",
        longitude: 23.3219,
        latitude: 42.6977,
        zoom: 12
    },
    {
        name: "Plovdiv",
        longitude: 24.7453,
        latitude: 42.1354,
        zoom: 12
    },
    {
        name: "Varna",
        longitude: 27.9147,
        latitude: 43.2141,
        zoom: 12
    },
    {
        name: "Burgas",
        longitude: 27.4678,
        latitude: 42.5048,
        zoom: 12
    },
    {
        name: "Ruse",
        longitude: 25.9534,
        latitude: 43.8356,
        zoom: 12
    }
];

const goToCity = async (city) => {
    await mapElement.view.goTo({
        center: [city.longitude, city.latitude],
        zoom: city.zoom
    });

    statusText.textContent = "Status: Moved to " + city.name;
};

const resetMapView = async () => {
    await mapElement.view.goTo({
        center: [23.3219, 42.6977],
        zoom: 7
    });

    statusText.textContent = "Status: Reset View";
};

const changeBasemap = () => {
    if (basemapSelect.value === "osm") {
        map.basemap = osmBasemap;
    } else {
        map.basemap = topoBasemap;
    }

    statusText.textContent = "Status: Basemap changed";
};

const searchForCity = async () => {
    const inputValue = cityInput.value.toLowerCase();

    const foundCity = cities.find(city => city.name.toLowerCase() === inputValue);

    if (foundCity) {
        await goToCity(foundCity);
    } else {
        statusText.textContent = "Status: City not found";
    }
};

btnSofia.addEventListener("click", async () => {
    await goToCity(cities[0]);
});

btnPlovdiv.addEventListener("click", async () => {
    await goToCity(cities[1]);
});

btnVarna.addEventListener("click", async () => {
    await goToCity(cities[2]);
});

resetView.addEventListener("click", async () => {
    await resetMapView();
});

zoomIn.addEventListener("click", () => {
    mapElement.view.zoom = mapElement.view.zoom + 1;
    statusText.textContent = "Status: Zoomed in";
});

zoomOut.addEventListener("click", () => {
    mapElement.view.zoom = mapElement.view.zoom - 1;
    statusText.textContent = "Status: Zoomed out";
});

basemapSelect.addEventListener("change", changeBasemap);

searchCity.addEventListener("click", async () => {
    await searchForCity();
});

mapElement.addEventListener("arcgisViewClick", (event) => {
    const point = event.detail.mapPoint;

    coordinatesText.textContent =
        "Coordinates: " +
        point.longitude.toFixed(4) +
        ", " +
        point.latitude.toFixed(4);

    statusText.textContent = "Status: Coordinates selected";
});