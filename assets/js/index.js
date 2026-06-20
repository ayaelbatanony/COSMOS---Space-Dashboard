var navLinks = document.querySelectorAll("nav a");
var sections = document.querySelectorAll("#main-content section");
var planetCards = document.querySelectorAll(".planet-card");
var dateInput = document.getElementById("apod-date-input");
var todayStr = new Date().toISOString().split("T")[0];

// NavBar
document.getElementById("sidebar-toggle").addEventListener("click", function () {
  document.getElementById("sidebar").classList.toggle("sidebar-open");
});
for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    document.getElementById("sidebar").classList.remove("sidebar-open");
    for (let j = 0; j < navLinks.length; j++) {
      navLinks[j].classList.remove("bg-blue-500/10", "text-blue-400");
      navLinks[j].classList.add("text-slate-300", "hover:bg-slate-800");
    }
    navLinks[i].classList.add("bg-blue-500/10", "text-blue-400");
    navLinks[i].classList.remove("text-slate-300", "hover:bg-slate-800");
    for (let m = 0; m < sections.length; m++) {
      sections[m].classList.add("hidden");
    }
    for (let k = 0; k < sections.length; k++) {
      if (navLinks[i].dataset.section === sections[k].dataset.section) {
        sections[k].classList.remove("hidden");
      }
    }
  });
}

// Today
dateInput.max = todayStr;
document.getElementById("data-value").innerText = new Date(todayStr).toLocaleDateString("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

async function fetchAPOD(date = "") {
  loading();
  var url = `https://api.nasa.gov/planetary/apod?api_key=znjkvRzKt290pCZf0OQpJ3wPwD2UqEhyp8IzmwWd`;
  if (date) {
    url += `&date=${date}`;
  }
  try {
    var response = await fetch(url);
    var dataImage = await response.json();
    updateApodUI(dataImage);
    document.getElementById("apod-loading").classList.add("hidden");
    document.getElementById("apod-image").classList.remove("hidden");
    document.getElementById("vaiw-all-resolution").disabled = false;
  } catch (error) {
    console.log('something wrong with api1')
    document.getElementById("apod-loading").classList.add("hidden");
    document.getElementById("apod-loading-fail").classList.remove("hidden");
    document.getElementById("apod-image").classList.add("hidden");
    document.getElementById("vaiw-all-resolution").disabled = true;
  }
}

function updateApodUI(data) {
  var formattedDate = new Date(data.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  document.getElementById("apod-date").textContent = `Astronomy Picture of the Day - ${formattedDate}`;
  document.getElementById("apod-date-detail").innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;
  document.getElementById("apod-date-info").textContent = data.date;
  document.getElementById("apod-title").textContent = data.title;
  document.getElementById("apod-explanation").textContent = data.explanation;
  document.getElementById("apod-media-type").textContent = data.media_type.charAt(0).toUpperCase() + data.media_type.slice(1);
  document.getElementById("apod-copyright").innerHTML = data.copyright ? `&copy; ${data.copyright}` : "";
  document.getElementById("apod-image").src = data.url;
  document.getElementById("apod-image").alt = data.title;
  document.getElementById("vaiw-all-resolution").addEventListener("click", function () {
    window.open(data.hdurl || data.url, "_blank");
  });
}

document.getElementById("load-date-btn").addEventListener("click", function () {
  var chosenDate = dateInput.value;
  if (chosenDate) {
    fetchAPOD(chosenDate);
  } else {
    fetchAPOD(todayStr)
  }
});

document.getElementById("today-apod-btn").addEventListener("click", function () {
  dateInput.value = todayStr;
  document.getElementById("data-value").innerText = new Date(dateInput.value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  fetchAPOD(todayStr);
});

dateInput.addEventListener("change", function (e) {
  document.getElementById("data-value").textContent = new Date(e.target.value,).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
});

function loading() {
  document.getElementById("apod-date").textContent =
    `Astronomy Picture of the Day - Loading...`;
  document.getElementById("apod-date-detail").innerHTML =
    `<i class="far fa-calendar mr-2"></i>Loading...`;
  document.getElementById("apod-date-info").textContent = `Loading...`;
  document.getElementById("apod-title").textContent = `Loading...`;
  document.getElementById("apod-explanation").textContent =
    `Loading description...`;
  document.getElementById("apod-loading").classList.remove("hidden");
  document.getElementById("apod-image").classList.add("hidden");
  document.getElementById("apod-loading-fail").classList.add("hidden");
  document.getElementById("vaiw-all-resolution").disabled = true;
}

fetchAPOD();

// Lanunches
async function getLaunches() {
  try {
    var allLaunches = await fetch(
      "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?format=json",
    );
    allLaunches = await allLaunches.json();
    displatMainLaunch(allLaunches.results[0]);
    displayLanunches(allLaunches.results);
  } catch (error) {
    console.log("something Wrong with api2")
    document.getElementById("featured-launch").innerHTML =
      `<div class="col-span-full text-center py-12">
                <i class="text-red-400 text-5xl mb-4" data-fa-i2svg=""><svg class="svg-inline--fa fa-triangle-exclamation" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="triangle-exclamation" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 32c14.2 0 27.3 7.5 34.5 19.8l216 368c7.3 12.4 7.3 27.7 .2 40.1S486.3 480 472 480H40c-14.3 0-27.6-7.7-34.7-20.1s-7-27.8 .2-40.1l216-368C228.7 39.5 241.8 32 256 32zm0 128c-13.3 0-24 10.7-24 24V296c0 13.3 10.7 24 24 24s24-10.7 24-24V184c0-13.3-10.7-24-24-24zm32 224a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"></path></svg></i>
                <p class="text-slate-400 text-lg">Failed to load launches data</p>
                <p class="text-slate-500 text-sm mt-2">Please try again later</p>
            </div>`;
    document.getElementById("launches-grid").innerHTML =
      `<div class="col-span-full text-center py-12">
                <i class="text-red-400 text-5xl mb-4" data-fa-i2svg=""><svg class="svg-inline--fa fa-triangle-exclamation" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="triangle-exclamation" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 32c14.2 0 27.3 7.5 34.5 19.8l216 368c7.3 12.4 7.3 27.7 .2 40.1S486.3 480 472 480H40c-14.3 0-27.6-7.7-34.7-20.1s-7-27.8 .2-40.1l216-368C228.7 39.5 241.8 32 256 32zm0 128c-13.3 0-24 10.7-24 24V296c0 13.3 10.7 24 24 24s24-10.7 24-24V184c0-13.3-10.7-24-24-24zm32 224a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"></path></svg></i>
                <p class="text-slate-400 text-lg">Failed to load launches data</p>
                <p class="text-slate-500 text-sm mt-2">Please try again later</p>
            </div>`;
  }
}
getLaunches()
function displatMainLaunch(launch) {
  var launchDate = new Date(launch.net);
  var date = launchDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  var time =
    launchDate.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }) + " UTC";
  var mainLaunch = `
          <div
            class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
            <div
              class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity">
            </div>
            <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8" id="main-launch">
                 <div class="flex flex-col justify-between">
                <div>
                  <div class="flex items-center gap-3 mb-4">
                    <span
                      class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                      <i class="fas fa-star"></i>
                      Featured Launch
                    </span>
                    <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">${launch.status.abbrev} </span>
                  </div>
                  <h3 class="text-3xl font-bold mb-3 leading-tight">${launch.name} </h3>
                  <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                    <div class="flex items-center gap-2">
                      <i class="fas fa-building"></i>
                      <span>${launch.launch_service_provider.name}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <i class="fas fa-rocket"></i>
                      <span>${launch.rocket.configuration.name}</span>
                    </div>
                  </div>
                  <div class="grid xl:grid-cols-2 gap-4 mb-6">
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-calendar"></i>
                        Launch Date
                      </p>
                      <p class="font-semibold">${date}</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-clock"></i>
                        Launch Time
                      </p>
                      <p class="font-semibold">${time}</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-map-marker-alt"></i>
                        Location
                      </p>
                      <p class="font-semibold text-sm" id="main-launch-location">${launch.pad.location.name}</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-globe"></i>
                        Country
                      </p>
                      <p class="font-semibold">${launch.pad.country.name}</p>
                    </div>
                  </div>
                  <p class="text-slate-300 leading-relaxed mb-6">${launch.mission.description}</p>
                </div>
                <div class="flex flex-col md:flex-row gap-3">
                  <button
                    class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
                    <i class="fas fa-info-circle"></i>
                    View Full Details
                  </button>
                  <div class="icons self-end md:self-center">
                    <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                      <i class="far fa-heart"></i>
                    </button>
                    <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                      <i class="fas fa-bell"></i>
                    </button>
                  </div>
                </div>
              </div>
              <div class="relative">
                <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
                  <img id="main-launch-image"
                    src="${launch.image.image_url}"
                    alt="${launch.name}" class="w-full h-full object-cover"
                    onerror="this.onerror=null; this.src='/images/launch-placeholder.png';">
                  <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
                </div>
              </div>
              </div>
            </div>
          </div> `;
  document.getElementById("featured-launch").innerHTML = mainLaunch;
}

function displayLanunches(lanuncheList) {
  var launchesContainer = ""
  var today = new Date();
  for (let i = 0; i < lanuncheList.length; i++) {
    var date = new Date(lanuncheList[i].net);
    if (date.toISOString().split('T')[0] < today.toISOString().split('T')[0]) {
      continue;
    }
    var launchDate = date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", });
    var launchTime = date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
    launchesContainer += ` <div
            class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
            <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
            ${lanuncheList[i].image.image_url
        ? ` <img src="${lanuncheList[i].image.image_url}" alt="${lanuncheList[i].name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" onerror="this.onerror=null; this.src='/images/launch-placeholder.png';">`
        : `<i class="fas fa-space-shuttle text-5xl text-slate-700"></i>`
      }
              <div class="absolute top-3 right-3">
                <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                  ${lanuncheList[i].status.abbrev}
                </span>
              </div>
            </div>
            <div class="p-5">
              <div class="mb-3">
                <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                  ${lanuncheList[i].name}
                </h4>
                <p class="text-sm text-slate-400 flex items-center gap-2">
                  <i class="fas fa-building text-xs"></i>
                  ${lanuncheList[i].launch_service_provider.name}
                </p>
              </div>
              <div class="space-y-2 mb-4">
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-calendar text-slate-500 w-4"></i>
                  <span class="text-slate-300">${launchDate}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-clock text-slate-500 w-4"></i>
                  <span class="text-slate-300">${launchTime} UTC</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-rocket text-slate-500 w-4"></i>
                  <span class="text-slate-300">${lanuncheList[i].rocket.configuration.name}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                  <span class="text-slate-300 line-clamp-1">${lanuncheList[i].pad.location.name}</span>
                </div>
              </div>
              <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                <button
                  class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                  Details
                </button>
                <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                  <i class="far fa-heart"></i>
                </button>
              </div>
            </div>
          </div>
`;
  }
  document.getElementById("launches-grid").innerHTML = launchesContainer;
}

// Planets
async function getPlanets() {
  try {
    var allPlants = await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets");
    allPlants = await allPlants.json();
    displayPlanets(allPlants.bodies);
  } catch (error) {
    console.log('something wrong with api3')
  }
}
getPlanets();
function displayPlanets(planetlist) {
  for (let i = 0; i < planetCards.length; i++) {
    planetCards[i].addEventListener("click", function () {
      for (let j = 0; j < planetlist.length; j++) {
        if (planetCards[i].id == planetlist[j].id) {
          updatePlanetDetails(planetlist[j]);
          break
        }
      }
    });
  }
}
function updatePlanetDetails(planet) {
  document.getElementById("planet-detail-image").src = planet.image;
  document.getElementById("planet-detail-image").alt = planet.englishName;
  document.getElementById("planet-detail-name").innerText = planet.englishName;
  document.getElementById("planet-detail-description").innerText = planet.description;
  document.getElementById("planet-distance").innerText = (planet.semimajorAxis / 1000000).toFixed(1) + "M km";
  document.getElementById("planet-radius").innerText = planet.meanRadius.toFixed(0) + " km";
  document.getElementById("planet-mass").innerHTML = `${planet.mass.massValue} × 10^${planet.mass.massExponent} kg`;
  document.getElementById("planet-density").innerText = planet.density.toFixed(2) + " g/cm³";
  document.getElementById("planet-orbital-period").innerText = planet.sideralOrbit.toFixed(2) + " days";
  document.getElementById("planet-rotation").innerText = planet.sideralRotation.toFixed(2) + " hours";
  document.getElementById("planet-moons").innerText = planet.moons ? planet.moons.length : '0';
  document.getElementById("planet-gravity").innerText = planet.gravity.toFixed(2) + " m/s²";
  document.getElementById("planet-discoverer").innerText = planet.discoveredBy ? planet.discoveredBy : "Known since antiquity";
  document.getElementById("planet-discovery-date").innerText = planet.discoveryDate ? planet.discoveryDate : "Ancient times";
  document.getElementById("planet-volume").innerHTML = `${planet.vol.volValue} × 10^${planet.vol.volExponent}</sup> km<sup>3</sup>`;
  document.getElementById("quick-mass").innerHTML = "Mass:  " + `${planet.mass.massValue} × 10^${planet.mass.massExponent} kg`;
  document.getElementById("quick-gravity").innerText = "Surface gravity:  " + planet.gravity.toFixed(2) + " m/s²";
  document.getElementById("quick-density").innerText = "Density: " + planet.density.toFixed(2) + " g/cm³";
  document.getElementById("quick-axial").innerText = "Axial tilt: " + planet.axialTilt.toFixed(2) + "°";
  document.getElementById("planet-perihelion").innerText = (planet.perihelion / 1000000).toFixed(1) + "M km";
  document.getElementById("planet-aphelion").innerText = (planet.aphelion / 1000000).toFixed(1) + "M km";
  document.getElementById("planet-eccentricity").innerText = planet.eccentricity
  document.getElementById("planet-inclination").innerText = planet.inclination ? planet.inclination.toFixed(2) + "°" : "N/A";
  document.getElementById("planet-axial-tilt").innerText = planet.axialTilt.toFixed(2) + "°";
  document.getElementById("planet-temp").innerText = planet.avgTemp ? planet.avgTemp + " °C" : "N/A";
  document.getElementById("planet-escape").innerText = (planet.escape / 1000).toFixed(2) + " km/s";

}
