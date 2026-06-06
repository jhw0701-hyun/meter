const form = document.getElementById('route-form');
const startInput = document.getElementById('start-input');
const endInput = document.getElementById('end-input');
const calculateButton = document.getElementById('calculate-button');
const resultCard = document.getElementById('result-card');
const startLabel = document.getElementById('start-label');
const endLabel = document.getElementById('end-label');
const distanceLabel = document.getElementById('distance-label');
const mapLink = document.getElementById('map-link');
const message = document.getElementById('message');

const NOMINATIM_BASE = 'https://nominatim.openstreetmap.org/search';

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const startQuery = startInput.value.trim();
  const endQuery = endInput.value.trim();

  if (!startQuery || !endQuery) {
    updateMessage('출발지와 도착지를 모두 입력해주세요.', true);
    return;
  }

  setLoading(true);
  updateMessage('검색 중입니다...');

  try {
    const [start, end] = await Promise.all([
      geocodePlace(startQuery),
      geocodePlace(endQuery),
    ]);

    if (!start) {
      throw new Error('출발지를 찾을 수 없습니다. 정확한 장소 이름을 입력해주세요.');
    }
    if (!end) {
      throw new Error('도착지를 찾을 수 없습니다. 정확한 장소 이름을 입력해주세요.');
    }

    displayResult(start, end);
    updateMessage('거리 계산이 완료되었습니다.');
  } catch (error) {
    updateMessage(error.message || '검색 중 오류가 발생했습니다.', true);
    resultCard.classList.add('hidden');
  } finally {
    setLoading(false);
  }
});

async function geocodePlace(query) {
  const url = new URL(NOMINATIM_BASE);
  url.searchParams.set('format', 'json');
  url.searchParams.set('limit', '1');
  url.searchParams.set('q', query);
  url.searchParams.set('addressdetails', '0');
  url.searchParams.set('accept-language', 'ko');

  const response = await fetch(url.toString(), {
    headers: {
      'Accept': 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error('지오코딩 서버에 연결할 수 없습니다.');
  }

  const data = await response.json();
  return data[0] || null;
}

function displayResult(start, end) {
  const startCoords = { lat: parseFloat(start.lat), lon: parseFloat(start.lon) };
  const endCoords = { lat: parseFloat(end.lat), lon: parseFloat(end.lon) };
  const distanceKm = computeDistanceKm(startCoords, endCoords);

  startLabel.textContent = start.display_name;
  endLabel.textContent = end.display_name;
  distanceLabel.textContent = `${distanceKm.toFixed(2)} km`;

  const osmRouteUrl = buildOsmRouteUrl(startCoords, endCoords);
  mapLink.href = osmRouteUrl;
  resultCard.classList.remove('hidden');
}

function computeDistanceKm(a, b) {
  const toRad = (value) => (value * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const sinLat = Math.sin(dLat / 2);
  const sinLon = Math.sin(dLon / 2);
  const aHarv = sinLat * sinLat + sinLon * sinLon * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(aHarv), Math.sqrt(1 - aHarv));
  return R * c;
}

function buildOsmRouteUrl(start, end) {
  return `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${start.lat}%2C${start.lon}%3B${end.lat}%2C${end.lon}`;
}

function updateMessage(text, isError = false) {
  message.textContent = text;
  message.style.color = isError ? '#b91c1c' : '#374151';
}

function setLoading(isLoading) {
  calculateButton.disabled = isLoading;
  startInput.disabled = isLoading;
  endInput.disabled = isLoading;
}
