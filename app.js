/**
 * MetroPick — 번역 데이터 (ko / en)
 * app.js의 STATION_DEFS id와 stations 키가 일치해야 합니다.
 */
const TRANSLATIONS = {
  ko: {
    htmlLang: "ko",
    documentTitle: "메트로픽 (MetroPick) - 내 스타일 지하철 안내",
    ui: {
      langSelectAria: "표시 언어 선택",
      langLabel: "언어",
      styleBarAria: "이동 스타일 선택",
      styleBarTitle: "당신의 스타일은?",
      btnLightningAria: "번개 이동, 빠른 하차",
      btnLightningHtml: '번개 이동<br /><span class="style-btn-sub">(빠른 하차)</span>',
      btnRelaxedAria: "여유 이동, 앉아 가기",
      btnRelaxedHtml: '여유 이동<br /><span class="style-btn-sub">(앉아 가기)</span>',
      brandTitle: "메트로픽",
      brandSub: "MetroPick",
      tagline: "번개처럼 빠르게? 의자처럼 편하게! 내 스타일 지하철",
      summaryPlaceholder: "현재 역과 목적지를 선택하면<br />남은 정거장이 표시됩니다",
      summaryPlaceholderSame: "현재 역과 목적지가 같습니다.<br />다른 역을 선택해 주세요.",
      summaryLabel: "남은 정거장",
      summaryUnit: "정거장",
      labelCurrent: "현재 역",
      labelDest: "목적지",
      selectPlaceholder: "선택하세요",
      tipsTitle: "이번 구간 팁",
      listTitle: "역 목록",
      line2: "2호선",
      carSame: "{n}번",
      carRange: "{a}-{b}번",
      toiletTitle: "화장실",
      toiletInside: "개찰구 안",
      toiletOutside: "개찰구 밖",
      toiletBadge: "{name}역 기준",
      nearestInsideLine:
        "가장 가까운 개찰구 안 화장실: {nameHtml}역 (역번호 {num}, 약 {stops}역 거리)",
      moveLightningTitle: "빠른 하차 · 목적지 맞춤",
      moveLightningLine:
        "<strong>{name}역</strong>에서 출구·환승이 빠른 칸: <strong class=\"carriage-range\">{range}</strong>",
      moveLightningOnboard:
        "열차 안에서는 역마다 표시된 <strong>빠른 출구/환승 칸</strong>을 확인하세요.",
      moveRelaxedTitle: "앉아갈 확률 높은 칸 · 현재 역 기준",
      moveRelaxedLine:
        "<strong>{name}역</strong> 구간에서 사람이 많이 내리는 위치: <strong class=\"carriage-range\">{range}</strong>",
      carriageQuick: "빠른 출구 / 환승 칸",
      carriageComfort: "앉아갈 확률 높은 칸",
      modeTabStation: "역 직접 선택",
      modeTabLocation: "위치/주소",
      modeSegmentAria: "역 선택 방식",
      locationSectionOrigin: "출발",
      locationSectionDest: "목적지",
      useMyLocation: "내 현재 위치 사용",
      locationLoading: "위치 확인 중…",
      locationError: "현재 위치를 가져올 수 없습니다.",
      locationDenied: "위치 권한이 거부되었습니다.",
      addressLabel: "주소로 찾기",
      addressPlaceholder: "예: 서울 강남구 테헤란로 152",
      addressSearch: "주소 검색",
      mapPickBtn: "지도에서 선택",
      mapModalTitle: "지도에서 목적지",
      mapModalHint: "지도를 탭해 핀을 놓은 뒤 적용을 누르세요.",
      mapClose: "닫기",
      mapApply: "이 위치로 적용",
      mapLoading: "지도 불러오는 중…",
      mapError: "지도를 불러올 수 없습니다.",
      geocodeEmpty: "주소를 입력해 주세요.",
      geocodeNoResults: "검색 결과가 없습니다.",
      geocodeError: "검색에 실패했습니다. 잠시 후 다시 시도해 주세요.",
      matchedStation: "{num} · {name}",
      locationDataNote: "좌표는 데모용으로, 가장 가까운 역에 자동 연결됩니다.",
      themeToggleAria: "다크 모드 전환",
      themeDark: "다크 모드",
      themeLight: "라이트 모드",
      loopLineNote: "2호선 순환선 — 더 가까운 방향으로 계산합니다.",
    },
  },

  en: {
    htmlLang: "en",
    documentTitle: "MetroPick — Your-style subway guide (Line 2)",
    ui: {
      langSelectAria: "Choose display language",
      langLabel: "Language",
      styleBarAria: "Choose travel style",
      styleBarTitle: "What’s your style?",
      btnLightningAria: "Lightning mode — quick exit",
      btnLightningHtml: 'Lightning<br /><span class="style-btn-sub">(quick exit)</span>',
      btnRelaxedAria: "Relaxed mode — find a seat",
      btnRelaxedHtml: 'Relaxed<br /><span class="style-btn-sub">(better seat odds)</span>',
      brandTitle: "MetroPick",
      brandSub: "Seoul Subway Line 2",
      tagline: "Fast as a bolt? Comfy as a chair? Ride the metro your way.",
      summaryPlaceholder: "Pick your current stop and destination<br />to see how many stops remain.",
      summaryPlaceholderSame: "Current and destination are the same.<br />Please choose another station.",
      summaryLabel: "Stops remaining",
      summaryUnit: "stops",
      labelCurrent: "Current station",
      labelDest: "Destination",
      selectPlaceholder: "Select…",
      tipsTitle: "Tips for this segment",
      listTitle: "Stations",
      line2: "Line 2",
      carSame: "Car {n}",
      carRange: "Cars {a}–{b}",
      toiletTitle: "Restrooms",
      toiletInside: "Inside fare gates",
      toiletOutside: "Outside fare gates",
      toiletBadge: "Info for {name} Station",
      nearestInsideLine:
        "Nearest restrooms inside the gates: {nameHtml} (station no. {num}, about {stops} stops away)",
      moveLightningTitle: "Quick exit — tailored to destination",
      moveLightningLine:
        "<strong>{name}</strong> — best cars for exits & transfers: <strong class=\"carriage-range\">{range}</strong>",
      moveLightningOnboard:
        "On board, also check the <strong>quick exit / transfer car</strong> signs for each station.",
      moveRelaxedTitle: "Better seat odds — from your current station",
      moveRelaxedLine:
        "<strong>{name}</strong> — where more passengers tend to get off: <strong class=\"carriage-range\">{range}</strong>",
      carriageQuick: "Quick exit / transfer cars",
      carriageComfort: "Cars with better seat odds",
      modeTabStation: "Pick stations",
      modeTabLocation: "Location / address",
      modeSegmentAria: "How to choose stations",
      locationSectionOrigin: "From",
      locationSectionDest: "To",
      useMyLocation: "Use my current location",
      locationLoading: "Getting location…",
      locationError: "Could not get your location.",
      locationDenied: "Location permission was denied.",
      addressLabel: "Search by address",
      addressPlaceholder: "e.g. 152 Teheran-ro, Gangnam-gu, Seoul",
      addressSearch: "Search address",
      mapPickBtn: "Pick on map",
      mapModalTitle: "Choose destination on map",
      mapModalHint: "Tap the map to drop a pin, then tap Apply.",
      mapClose: "Close",
      mapApply: "Use this location",
      mapLoading: "Loading map…",
      mapError: "Could not load the map.",
      geocodeEmpty: "Please enter an address.",
      geocodeNoResults: "No results found.",
      geocodeError: "Search failed. Please try again later.",
      matchedStation: "{num} · {name}",
      locationDataNote: "Demo coordinates — we match the nearest station automatically.",
      themeToggleAria: "Toggle dark mode",
      themeDark: "Dark mode",
      themeLight: "Light mode",
      loopLineNote: "Line 2 loop — counted along the shorter circular route.",
    },
  },
};

/** 역별 상세 팁 (그 외 역은 기본 문구) */
const STATION_TIP_OVERRIDES = {
  ko: {
    jamsil: {
      quickExitNote: "잠실나루·롯데월드 방향 출구 안내에 맞춰 1번 칸 쪽을 확인해 보세요.",
      seatTip:
        "관광·환승이 몰리는 시간대에는 앞쪽 칸에서 하차하는 분이 많아 1~3번 칸 근처에서 빈자리를 노리기 좋습니다.",
    },
    sportscomplex: {
      quickExitNote: "경기장·체육시설 쪽 출구와 가깝게 연결되는 칸을 확인해 보세요.",
      seatTip:
        "행사일에는 특정 칸으로 몰리는 경우가 있어, 안내된 구간에서 하차 후 빈자리가 생기기 쉬운 편입니다.",
    },
    samseong: {
      quickExitNote: "코엑스·동문 방향 출구와 가깝습니다.",
      seatTip:
        "코엑스·환승 이용객이 많아 6~8번 칸 쪽에서 내리는 분이 많습니다. 이 구간에 서 있으면 빈자리를 노리기 좋습니다.",
    },
    seolleung: {
      quickExitNote: "분당선 환승 통로와 가장 가깝습니다.",
      seatTip:
        "분당선 환승이 몰리는 시간대에는 5~7번 칸 출입이 많습니다. 하차 후 빈자리가 생기기 쉬운 편입니다.",
    },
    yeoksam: {
      quickExitNote: "테헤란로·역삼역 대로측 출구에 가깝습니다.",
      seatTip:
        "직장인 하차가 중앙 칸에 몰리는 경우가 많습니다. 4~6번 칸 근처를 노려 보세요.",
    },
    gangnam: {
      quickExitNote: "신분당선·지하상가 연결 통로와 가깝습니다.",
      seatTip:
        "신분당선·지하상가 연결로 4~6번 칸 쪽 하차가 많습니다. 앉을 자리를 노리기에 유리한 구간입니다.",
    },
    gyodae: {
      quickExitNote: "3호선 환승 통로와 가깝습니다.",
      seatTip:
        "2·3호선 환승이 겹치는 시간대에는 중앙 칸 출입이 많습니다. 2번 칸 근처를 노려 보세요.",
    },
    seocho: {
      quickExitNote: "서초대로·법원·타워 방향 출구와 가깝습니다.",
      seatTip:
        "업무지구 하차가 특정 칸에 몰리는 경우가 있어, 안내된 구간에서 내리는 분이 많습니다. 빈자리를 노리기 좋습니다.",
    },
  },
  en: {
    jamsil: {
      quickExitNote: "Toward Jamsilnaru / Lotte World exits — check car 1 signage on the train.",
      seatTip:
        "Tourism and transfers crowd the front cars; cars 1–3 are a good bet if you’re hunting a seat.",
    },
    sportscomplex: {
      quickExitNote: "Cars toward the arena / sports facilities exits are usually marked on diagrams.",
      seatTip:
        "Event days can bunch people in certain cars; the suggested range often clears out after alighting.",
    },
    samseong: {
      quickExitNote: "Closest to COEX and east-gate exits.",
      seatTip:
        "COEX and interchange traffic often exits from cars 6–8 — stand there for a better shot at a seat.",
    },
    seolleung: {
      quickExitNote: "Closest to the Bundang Line transfer corridor.",
      seatTip:
        "Rush-hour Bundang transfers cluster around cars 5–7 — good area to catch a newly empty seat.",
    },
    yeoksam: {
      quickExitNote: "Toward Teheran-ro / main-street side exits.",
      seatTip:
        "Office workers often leave from mid-train cars; try the area around cars 4–6.",
    },
    gangnam: {
      quickExitNote: "Near Shinbundang Line and underground mall connectors.",
      seatTip:
        "Many passengers head for cars 4–6 for the mall / Shinbundang link — favorable for seat hunters.",
    },
    gyodae: {
      quickExitNote: "Closest to Line 3 transfer passages.",
      seatTip:
        "When Lines 2 and 3 overlap at rush hour, car 2 is often busy — still a practical anchor point.",
    },
    seocho: {
      quickExitNote: "Toward Seocho-daero, courthouse, and tower-side exits.",
      seatTip:
        "CBD traffic sometimes piles into specific cars; the suggested range often sees more people getting off.",
    },
  },
};

const DEFAULT_STATION_COPY = {
  ko: {
    quickExitNote: "역 안내에 맞춰 표시된 빠른 출구·환승 칸을 확인하세요.",
    seatTip: "이 구간에서는 안내된 칸 근처 하차가 많은 편입니다. 빈자리를 노려 보세요.",
  },
  en: {
    quickExitNote: "Check the quick exit / transfer car signs for this station.",
    seatTip: "More passengers tend to leave near the suggested cars — good for finding a seat.",
  },
};

const STATION_STRUCT_OVERRIDES = {
  jamsil: { toilet: "outside", quickExit: { from: 1, to: 1 }, comfortSeat: { from: 1, to: 3 } },
  sportscomplex: { toilet: "inside", quickExit: { from: 4, to: 1 }, comfortSeat: { from: 3, to: 1 } },
  samseong: { toilet: "inside", quickExit: { from: 6, to: 8 }, comfortSeat: { from: 6, to: 8 } },
  seolleung: { toilet: "outside", quickExit: { from: 4, to: 5 }, comfortSeat: { from: 5, to: 7 } },
  yeoksam: { toilet: "inside", quickExit: { from: 2, to: 4 }, comfortSeat: { from: 4, to: 6 } },
  gangnam: { toilet: "outside", quickExit: { from: 4, to: 6 }, comfortSeat: { from: 4, to: 6 } },
  gyodae: { toilet: "inside", quickExit: { from: 3, to: 4 }, comfortSeat: { from: 2, to: 2 } },
  seocho: { toilet: "outside", quickExit: { from: 8, to: 4 }, comfortSeat: { from: 7, to: 1 } },
};

function defaultCarRange(seed) {
  const from = ((seed % 8) + 1);
  const to = Math.min(10, from + 2);
  return { from: Math.min(from, to), to: Math.max(from, to) };
}

function buildStationDefs() {
  return LINE2_STATIONS.map((s, loopIndex) => {
    const ov = STATION_STRUCT_OVERRIDES[s.id];
    const cars = defaultCarRange(s.stationNumber);
    return {
      ...s,
      loopIndex,
      toilet: ov?.toilet ?? (loopIndex % 3 === 0 ? "outside" : "inside"),
      quickExit: ov?.quickExit ?? cars,
      comfortSeat: ov?.comfortSeat ?? defaultCarRange(s.stationNumber + 3),
    };
  });
}
/** 2호선 본선 43개 역 (순환 loopIndex 포함) */
const STATION_DEFS = buildStationDefs();
const STATION_BY_ID = Object.fromEntries(STATION_DEFS.map((s) => [s.id, s]));

const LANG_STORAGE_KEY = "metropick-lang";
const THEME_STORAGE_KEY = "metropick-theme";

/** @type {'light' | 'dark'} */
let themeMode = "light";

/** @type {'lightning' | 'relaxed'} */
let moveStyle = "relaxed";

/** @type {string} */
let currentLang = "ko";

const ROUTE_MODE_KEY = "metropick-route-mode";

/** @type {'station' | 'location'} */
let routeMode = "station";

let leafletMap = null;
let leafletMarker = null;

/** @type {{ lat: number, lng: number } | null} */
let pendingMapDest = null;

const EARTH_RADIUS_M = 6371000;

function toRad(deg) {
  return (deg * Math.PI) / 180;
}

function haversineM(lat1, lng1, lat2, lng2) {
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_M * c;
}

function nearestStationId(lat, lng) {
  let bestId = STATION_DEFS[0].id;
  let bestD = Infinity;
  for (const s of STATION_DEFS) {
    const d = haversineM(lat, lng, s.lat, s.lng);
    if (d < bestD) {
      bestD = d;
      bestId = s.id;
    }
  }
  return bestId;
}

function nominatimLang() {
  return currentLang === "ko" ? "ko-KR" : "en";
}

/** 순환선: 두 loopIndex 사이 최소 정거장 수 */
function circularStopsBetween(loopA, loopB) {
  if (loopA === loopB) return 0;
  const forward = (loopB - loopA + LINE2_LOOP_COUNT) % LINE2_LOOP_COUNT;
  const backward = (loopA - loopB + LINE2_LOOP_COUNT) % LINE2_LOOP_COUNT;
  return Math.min(forward, backward);
}

function circularStopsBetweenIds(fromId, toId) {
  const a = STATION_BY_ID[fromId];
  const b = STATION_BY_ID[toId];
  if (!a || !b) return null;
  return circularStopsBetween(a.loopIndex, b.loopIndex);
}

function setLocationStatus(text) {
  const el = byId("locationStatus");
  if (el) el.textContent = text;
}

function formatMatchedLine(stationId) {
  const st = getStation(stationId);
  if (!st) return "";
  return tUi("matchedStation")
    .replace("{num}", String(st.stationNumber))
    .replace("{name}", getStationName(stationId));
}

function destroyLeafletMap() {
  if (leafletMap) {
    try {
      leafletMap.off();
      leafletMap.remove();
    } catch (_) {
      /* ignore */
    }
    leafletMap = null;
    leafletMarker = null;
  }
  const host = byId("leafletMap");
  if (host) host.innerHTML = "";
}

function closeMapModal() {
  const modal = byId("mapModal");
  if (modal) {
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
  }
  document.body.classList.remove("map-modal-open");
  destroyLeafletMap();
  pendingMapDest = null;
}

function openMapModal() {
  const modal = byId("mapModal");
  if (!modal) return;
  pendingMapDest = null;
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("map-modal-open");

  const applyBtn = byId("mapModalApply");
  if (applyBtn) applyBtn.disabled = true;

  const host = byId("leafletMap");
  if (host) host.innerHTML = "";

  syncMapModalCopy();

  if (typeof L === "undefined") {
    setLocationStatus(tUi("mapError"));
    closeMapModal();
    return;
  }

  setTimeout(() => {
    try {
      destroyLeafletMap();
      if (!host) return;
      const center = [37.52, 126.98];
      leafletMap = L.map(host, { zoomControl: true, attributionControl: true }).setView(center, 11);
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const tileUrl = isDark
        ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
      const tileAttr = isDark
        ? '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>'
        : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
      L.tileLayer(tileUrl, { maxZoom: 19, attribution: tileAttr }).addTo(leafletMap);
      leafletMap.on("click", (e) => {
        pendingMapDest = { lat: e.latlng.lat, lng: e.latlng.lng };
        if (leafletMarker) leafletMarker.setLatLng(e.latlng);
        else leafletMarker = L.marker(e.latlng).addTo(leafletMap);
        if (applyBtn) applyBtn.disabled = false;
      });
      leafletMap.invalidateSize(true);
    } catch (_) {
      setLocationStatus(tUi("mapError"));
      closeMapModal();
    }
  }, 100);
}

function syncMapModalCopy() {
  const titleEl = byId("mapModalTitleEl");
  const hintEl = byId("mapModalHintEl");
  const applyBtn = byId("mapModalApply");
  const closeBtn = byId("mapModalClose");
  if (titleEl) titleEl.textContent = tUi("mapModalTitle");
  if (hintEl) hintEl.textContent = tUi("mapModalHint");
  if (applyBtn) applyBtn.textContent = tUi("mapApply");
  if (closeBtn) closeBtn.setAttribute("aria-label", tUi("mapClose"));
}

function applyPendingMapDestination() {
  if (!pendingMapDest) return;
  const id = nearestStationId(pendingMapDest.lat, pendingMapDest.lng);
  const destSel = byId("destSelect");
  if (destSel) {
    destSel.value = id;
    destSel.dispatchEvent(new Event("change", { bubbles: true }));
  }
  setLocationStatus(formatMatchedLine(id));
  closeMapModal();
}

function setRouteMode(mode) {
  routeMode = mode === "location" ? "location" : "station";
  try {
    localStorage.setItem(ROUTE_MODE_KEY, routeMode);
  } catch (_) {
    /* ignore */
  }

  const tabS = byId("tabStation");
  const tabL = byId("tabLocation");
  const panel = byId("panelLocation");
  if (tabS && tabL) {
    const isStation = routeMode === "station";
    tabS.setAttribute("aria-selected", isStation ? "true" : "false");
    tabL.setAttribute("aria-selected", isStation ? "false" : "true");
    tabS.classList.toggle("is-active", isStation);
    tabL.classList.toggle("is-active", !isStation);
  }
  if (panel) {
    const hide = routeMode === "station";
    panel.classList.toggle("hidden", hide);
    panel.hidden = hide;
  }
  const seg = byId("routeModeSegment");
  if (seg) seg.setAttribute("aria-label", tUi("modeSegmentAria"));
}

function refreshRouteModeTabsText() {
  const tabS = byId("tabStation");
  const tabL = byId("tabLocation");
  if (tabS) tabS.textContent = tUi("modeTabStation");
  if (tabL) tabL.textContent = tUi("modeTabLocation");
  const lo = byId("locOriginLabel");
  if (lo) lo.textContent = tUi("locationSectionOrigin");
  const lds = byId("locDestSectionLabel");
  if (lds) lds.textContent = tUi("locationSectionDest");
  const ld = byId("addrLabel");
  if (ld) ld.textContent = tUi("addressLabel");
  const btnLoc = byId("btnMyLocation");
  if (btnLoc) btnLoc.textContent = tUi("useMyLocation");
  const inp = byId("addressInput");
  if (inp) inp.placeholder = tUi("addressPlaceholder");
  const btnG = byId("btnGeocode");
  const btnM = byId("btnMapPick");
  if (btnG) btnG.textContent = tUi("addressSearch");
  if (btnM) btnM.textContent = tUi("mapPickBtn");
  const note = byId("locationDataNote");
  if (note) note.textContent = tUi("locationDataNote");
  syncMapModalCopy();
}

function useGeolocationForOrigin() {
  if (!navigator.geolocation) {
    setLocationStatus(tUi("locationError"));
    return;
  }
  setLocationStatus(tUi("locationLoading"));
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const id = nearestStationId(lat, lng);
      const curSel = byId("currentSelect");
      if (curSel) {
        curSel.value = id;
        curSel.dispatchEvent(new Event("change", { bubbles: true }));
      }
      setLocationStatus(formatMatchedLine(id));
    },
    (err) => {
      if (err && err.code === 1) setLocationStatus(tUi("locationDenied"));
      else setLocationStatus(tUi("locationError"));
    },
    { enableHighAccuracy: true, timeout: 18000, maximumAge: 60000 }
  );
}

async function geocodeAddressQuery(query) {
  const q = query.trim();
  if (!q) {
    setLocationStatus(tUi("geocodeEmpty"));
    return null;
  }
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
    q
  )}&limit=1&accept-language=${encodeURIComponent(nominatimLang())}`;
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      referrerPolicy: "no-referrer",
    });
    if (!res.ok) throw new Error("http");
    const data = await res.json();
    if (!data || !data.length) {
      setLocationStatus(tUi("geocodeNoResults"));
      return null;
    }
    const lat = parseFloat(data[0].lat);
    const lon = parseFloat(data[0].lon);
    if (Number.isNaN(lat) || Number.isNaN(lon)) {
      setLocationStatus(tUi("geocodeNoResults"));
      return null;
    }
    return { lat, lng: lon };
  } catch (_) {
    setLocationStatus(tUi("geocodeError"));
    return null;
  }
}

async function runGeocodeForDest() {
  const inp = byId("addressInput");
  const q = inp?.value ?? "";
  if (!q.trim()) {
    setLocationStatus(tUi("geocodeEmpty"));
    return;
  }
  setLocationStatus(tUi("locationLoading"));
  const coords = await geocodeAddressQuery(q);
  if (!coords) {
    update();
    return;
  }
  const id = nearestStationId(coords.lat, coords.lng);
  const destSel = byId("destSelect");
  if (destSel) {
    destSel.value = id;
    destSel.dispatchEvent(new Event("change", { bubbles: true }));
  }
  setLocationStatus(formatMatchedLine(id));
}

function applyTheme(mode) {
  const isDark = mode === "dark";
  themeMode = isDark ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", themeMode);
  const meta = byId("themeColorMeta");
  if (meta) meta.setAttribute("content", isDark ? "#0d0d0f" : "#f2f2f7");
  const btn = byId("btnTheme");
  if (btn) {
    btn.setAttribute("aria-pressed", isDark ? "true" : "false");
    btn.setAttribute("aria-label", tUi(isDark ? "themeLight" : "themeDark"));
    btn.querySelector(".theme-toggle-icon--sun")?.classList.toggle("hidden", isDark);
    btn.querySelector(".theme-toggle-icon--moon")?.classList.toggle("hidden", !isDark);
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, themeMode);
  } catch (_) {
    /* ignore */
  }
}

function initTheme() {
  let saved = "light";
  try {
    saved = localStorage.getItem(THEME_STORAGE_KEY) || "light";
  } catch (_) {
    /* ignore */
  }
  if (saved !== "dark" && saved !== "light") {
    saved = window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  applyTheme(saved);
  byId("btnTheme")?.addEventListener("click", () => {
    applyTheme(themeMode === "dark" ? "light" : "dark");
  });
}

function initRouteModeUI() {
  try {
    const m = localStorage.getItem(ROUTE_MODE_KEY);
    if (m === "location" || m === "station") routeMode = m;
  } catch (_) {
    /* ignore */
  }
  setRouteMode(routeMode);

  byId("tabStation")?.addEventListener("click", () => setRouteMode("station"));
  byId("tabLocation")?.addEventListener("click", () => setRouteMode("location"));

  byId("btnMyLocation")?.addEventListener("click", () => useGeolocationForOrigin());
  byId("btnGeocode")?.addEventListener("click", () => runGeocodeForDest());
  byId("btnMapPick")?.addEventListener("click", () => openMapModal());
  byId("addressInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runGeocodeForDest();
    }
  });
  byId("mapModalClose")?.addEventListener("click", () => closeMapModal());
  byId("mapModalApply")?.addEventListener("click", () => applyPendingMapDestination());

  const backdrop = byId("mapModal");
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) closeMapModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop && !backdrop.classList.contains("hidden")) closeMapModal();
  });

  refreshRouteModeTabsText();
  applyTheme(themeMode);
}

function byId(id) {
  return document.getElementById(id);
}

function tr() {
  return TRANSLATIONS[currentLang] || TRANSLATIONS.ko;
}

function tUi(key) {
  return tr().ui[key] ?? TRANSLATIONS.ko.ui[key] ?? key;
}

function stationT(id) {
  const base = STATION_BY_ID[id];
  if (!base) return DEFAULT_STATION_COPY.ko;
  const lang = currentLang === "en" ? "en" : "ko";
  const ov = STATION_TIP_OVERRIDES[lang]?.[id] || STATION_TIP_OVERRIDES.ko[id];
  const def = DEFAULT_STATION_COPY[lang] || DEFAULT_STATION_COPY.ko;
  return {
    name: lang === "en" ? base.nameEn : base.nameKo,
    quickExitNote: ov?.quickExitNote ?? def.quickExitNote,
    seatTip: ov?.seatTip ?? def.seatTip,
  };
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getStationName(id) {
  return stationT(id)?.name ?? id;
}

function getStation(id) {
  return STATION_BY_ID[id];
}

/** @returns {null | { id: string, stationNumber: number, toilet: string, quickExit: object, comfortSeat: object, name: string, line: string, seatTip: string }} */
function getStationDisplay(id) {
  const base = getStation(id);
  if (!base) return null;
  const st = stationT(id);
  return {
    ...base,
    name: st.name,
    line: tUi("line2"),
    quickExit: { ...base.quickExit, note: st.quickExitNote },
    seatTip: st.seatTip,
  };
}

function sortedByNumber() {
  return [...STATION_DEFS].sort((a, b) => a.stationNumber - b.stationNumber);
}

function formatCarRange(from, to) {
  if (from === to) return tUi("carSame").replace("{n}", String(from));
  return tUi("carRange").replace("{a}", String(from)).replace("{b}", String(to));
}

function fillSelect(selectEl, includeEmpty) {
  selectEl.innerHTML = "";
  if (includeEmpty) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = tUi("selectPlaceholder");
    selectEl.appendChild(opt);
  }
  sortedByNumber().forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s.id;
    opt.textContent = `${s.stationNumber} · ${getStationName(s.id)}`;
    selectEl.appendChild(opt);
  });
}

function stopsBetween(currentId, destId) {
  return circularStopsBetweenIds(currentId, destId);
}

function nearestInsideToiletStation(fromId) {
  const from = getStation(fromId);
  if (!from || from.toilet === "inside") return null;
  const inside = STATION_DEFS.filter((s) => s.toilet === "inside");
  if (inside.length === 0) return null;
  let best = inside[0];
  let bestDiff = circularStopsBetween(from.loopIndex, best.loopIndex);
  for (let i = 1; i < inside.length; i++) {
    const d = circularStopsBetween(from.loopIndex, inside[i].loopIndex);
    if (d < bestDiff) {
      bestDiff = d;
      best = inside[i];
    }
  }
  return { station: best, stops: bestDiff };
}

function toiletHtml(station) {
  const isInside = station.toilet === "inside";
  const label = isInside ? tUi("toiletInside") : tUi("toiletOutside");
  const cls = isInside ? "inside" : "outside";
  const badgeCls = isInside ? "badge-inside" : "badge-outside";
  let extra = "";
  if (!isInside) {
    const rec = nearestInsideToiletStation(station.id);
    if (rec) {
      const nameHtml = `<strong>${escapeHtml(getStationName(rec.station.id))}</strong>`;
      extra = `<div class="seat-hint">${tUi("nearestInsideLine")
        .replace("{nameHtml}", nameHtml)
        .replace("{num}", String(rec.station.stationNumber))
        .replace("{stops}", String(rec.stops))}</div>`;
    }
  }
  const badge = tUi("toiletBadge").replace("{name}", escapeHtml(station.name));
  return `
    <div class="tip-title">${tUi("toiletTitle")}</div>
    <span class="toilet-label ${cls}">${label}</span>
    <span class="badge ${badgeCls}">${badge}</span>
    ${extra}
  `;
}

function moveTipHtml(curId, destId) {
  const cur = getStationDisplay(curId);
  const dest = getStationDisplay(destId);
  if (!cur || !dest) return "";

  if (moveStyle === "lightning") {
    const q = dest.quickExit;
    const range = formatCarRange(q.from, q.to);
    const line = tUi("moveLightningLine")
      .replace("{name}", escapeHtml(dest.name))
      .replace("{range}", range);
    return `
      <div class="tip-title">${tUi("moveLightningTitle")}</div>
      <div>${line}</div>
      <div class="carriage-note">${q.note}</div>
      <div class="carriage-note" style="margin-top:10px">${tUi("moveLightningOnboard")}</div>
    `;
  }

  const c = cur.comfortSeat;
  const range = formatCarRange(c.from, c.to);
  const line = tUi("moveRelaxedLine")
    .replace("{name}", escapeHtml(cur.name))
    .replace("{range}", range);
  return `
    <div class="tip-title">${tUi("moveRelaxedTitle")}</div>
    <div>${line}</div>
    <div class="carriage-note">${cur.seatTip}</div>
  `;
}

function renderCarriageBlock(station) {
  if (moveStyle === "lightning") {
    const q = station.quickExit;
    const range = formatCarRange(q.from, q.to);
    return `
      <div class="carriage-block carriage-block--lightning">
        <span class="carriage-label">${tUi("carriageQuick")}</span>
        <span class="carriage-range">${range}</span>
        <span class="carriage-note">${q.note}</span>
      </div>
    `;
  }
  const c = station.comfortSeat;
  const range = formatCarRange(c.from, c.to);
  return `
    <div class="carriage-block carriage-block--relaxed">
      <span class="carriage-label">${tUi("carriageComfort")}</span>
      <span class="carriage-range">${range}</span>
      <span class="carriage-note">${station.seatTip}</span>
    </div>
  `;
}

function renderList(currentId, destId) {
  const ul = byId("stationList");
  ul.innerHTML = "";
  sortedByNumber().forEach((base) => {
    const s = getStationDisplay(base.id);
    if (!s) return;
    const li = document.createElement("li");
    li.className = "station-card";
    if (s.id === currentId) li.classList.add("current");
    if (s.id === destId) li.classList.add("dest");
    const toiletText = s.toilet === "inside" ? tUi("toiletInside") : tUi("toiletOutside");
    const toiletClass = s.toilet === "inside" ? "inside" : "outside";
    li.innerHTML = `
      <div class="station-number">${s.stationNumber}</div>
      <div class="station-name">${escapeHtml(s.name)}</div>
      <div class="station-meta">
        <span class="toilet-label ${toiletClass}">${toiletText}</span>
      </div>
      ${renderCarriageBlock(s)}
    `;
    ul.appendChild(li);
  });
}

function setMoveStyle(next) {
  moveStyle = next;
  const root = byId("appRoot");
  const btnL = byId("btnLightning");
  const btnR = byId("btnRelaxed");
  root.classList.remove("mode-lightning", "mode-relaxed");
  root.classList.add(next === "lightning" ? "mode-lightning" : "mode-relaxed");
  btnL.setAttribute("aria-pressed", next === "lightning" ? "true" : "false");
  btnR.setAttribute("aria-pressed", next === "relaxed" ? "true" : "false");
  update();
}

function update() {
  const curId = byId("currentSelect").value;
  const destId = byId("destSelect").value;
  const summaryPlaceholder = byId("summaryPlaceholder");
  const summaryResult = byId("summaryResult");
  const stopsEl = byId("stopsRemaining");
  const tipsPanel = byId("tipsPanel");
  const toiletTip = byId("toiletTip");
  const moveTip = byId("moveTip");

  renderList(curId, destId);

  const tipHighlightClass =
    moveStyle === "lightning" ? "tip-highlight--lightning" : "tip-highlight--relaxed";
  moveTip.className = `tip-card tip-highlight ${tipHighlightClass}`;

  if (!curId || !destId) {
    summaryPlaceholder.innerHTML = tUi("summaryPlaceholder");
    summaryPlaceholder.classList.remove("hidden");
    summaryResult.classList.add("hidden");
    tipsPanel.classList.add("hidden");
    return;
  }

  if (curId === destId) {
    summaryPlaceholder.innerHTML = tUi("summaryPlaceholderSame");
    summaryPlaceholder.classList.remove("hidden");
    summaryResult.classList.add("hidden");
    tipsPanel.classList.add("hidden");
    return;
  }

  summaryPlaceholder.classList.add("hidden");
  summaryResult.classList.remove("hidden");
  tipsPanel.classList.remove("hidden");

  const n = stopsBetween(curId, destId);
  stopsEl.textContent = String(n);

  const cur = getStationDisplay(curId);
  if (cur) toiletTip.innerHTML = toiletHtml(cur);
  moveTip.innerHTML = moveTipHtml(curId, destId);
}

function applyStaticTranslations() {
  const t = tr();
  document.documentElement.lang = t.htmlLang;
  document.title = t.documentTitle;

  const langSel = byId("langSelect");
  if (langSel) {
    langSel.setAttribute("aria-label", tUi("langSelectAria"));
  }
  const langLabel = byId("langLabel");
  if (langLabel) langLabel.textContent = tUi("langLabel");

  const styleBar = byId("styleBar");
  if (styleBar) styleBar.setAttribute("aria-label", tUi("styleBarAria"));

  const styleBarTitle = byId("styleBarTitle");
  if (styleBarTitle) styleBarTitle.textContent = tUi("styleBarTitle");

  const btnL = byId("btnLightning");
  const btnR = byId("btnRelaxed");
  if (btnL) {
    btnL.setAttribute("aria-label", tUi("btnLightningAria"));
    const el = byId("btnLightningText");
    if (el) el.innerHTML = tUi("btnLightningHtml");
  }
  if (btnR) {
    btnR.setAttribute("aria-label", tUi("btnRelaxedAria"));
    const el = byId("btnRelaxedText");
    if (el) el.innerHTML = tUi("btnRelaxedHtml");
  }

  const brandTitle = byId("brandTitle");
  const brandSub = byId("brandSub");
  const tagline = byId("headerTagline");
  if (brandTitle) brandTitle.textContent = tUi("brandTitle");
  if (brandSub) brandSub.textContent = tUi("brandSub");
  if (tagline) tagline.textContent = tUi("tagline");

  const summaryLabel = byId("summaryLabel");
  const summaryUnit = byId("summaryUnit");
  if (summaryLabel) summaryLabel.textContent = tUi("summaryLabel");
  if (summaryUnit) summaryUnit.textContent = tUi("summaryUnit");

  const labelCurrent = byId("labelCurrent");
  const labelDest = byId("labelDest");
  if (labelCurrent) labelCurrent.textContent = tUi("labelCurrent");
  if (labelDest) labelDest.textContent = tUi("labelDest");

  const tipsTitle = byId("tipsTitle");
  const listTitle = byId("listTitle");
  if (tipsTitle) tipsTitle.textContent = tUi("tipsTitle");
  if (listTitle) listTitle.textContent = tUi("listTitle");

  const curSel = byId("currentSelect");
  const destSel = byId("destSelect");
  const curVal = curSel?.value ?? "";
  const destVal = destSel?.value ?? "";
  if (curSel) curSel.setAttribute("aria-label", tUi("labelCurrent"));
  if (destSel) destSel.setAttribute("aria-label", tUi("labelDest"));
  if (curSel) {
    fillSelect(curSel, true);
    curSel.value = [...curSel.options].some((o) => o.value === curVal) ? curVal : "";
  }
  if (destSel) {
    fillSelect(destSel, true);
    destSel.value = [...destSel.options].some((o) => o.value === destVal) ? destVal : "";
  }

  refreshRouteModeTabsText();
  applyTheme(themeMode);
}

function setLanguage(code) {
  if (!TRANSLATIONS[code]) return;
  currentLang = code;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, code);
  } catch (_) {
    /* ignore */
  }
  applyStaticTranslations();
  update();
}

function initLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && TRANSLATIONS[saved]) currentLang = saved;
  } catch (_) {
    /* ignore */
  }
  const sel = byId("langSelect");
  if (sel) {
    sel.value = currentLang;
    sel.addEventListener("change", () => {
      setLanguage(sel.value);
    });
  }
}

function init() {
  const root = byId("appRoot");
  root.classList.add("mode-relaxed");

  initLanguage();
  initTheme();
  applyStaticTranslations();
  initRouteModeUI();

  byId("btnLightning").addEventListener("click", () => setMoveStyle("lightning"));
  byId("btnRelaxed").addEventListener("click", () => setMoveStyle("relaxed"));

  const currentSelect = byId("currentSelect");
  const destSelect = byId("destSelect");

  currentSelect.addEventListener("change", update);
  destSelect.addEventListener("change", update);

  update();
}

init();
