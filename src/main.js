const map = L.map('map', { zoomControl: true, preferCanvas: true }).setView([-2.5, -60], 4);
const imagery = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: 'Imagery © Esri, Maxar, Earthstar Geographics' }).addTo(map);
const street = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap contributors' });
let marker = null, selected = null;
const $ = id => document.getElementById(id);
function setLocation(latlng) {
  selected = latlng;
  if (marker) marker.remove();
  marker = L.marker(latlng).addTo(map).bindPopup('Selected coordinate').openPopup();
  $('lat').textContent = latlng.lat.toFixed(5);
  $('lon').textContent = latlng.lng.toFixed(5);
  $('place-title').textContent = 'Selected forest location';
  $('search-scenes').disabled = false;
  $('scene-status').textContent = 'Ready to query the live Sentinel-2 L2A catalogue for this location.';
  $('scene-results').innerHTML = '';
}
map.on('click', e => setLocation(e.latlng));
$('satellite-btn').addEventListener('click', () => { map.removeLayer(street); imagery.addTo(map); $('satellite-btn').classList.add('active'); $('street-btn').classList.remove('active'); });
$('street-btn').addEventListener('click', () => { map.removeLayer(imagery); street.addTo(map); $('street-btn').classList.add('active'); $('satellite-btn').classList.remove('active'); });
$('locate-btn').addEventListener('click', () => {
  if (!navigator.geolocation) return alert('Geolocation is not available in this browser.');
  navigator.geolocation.getCurrentPosition(pos => { const ll = L.latLng(pos.coords.latitude, pos.coords.longitude); map.setView(ll, 11); setLocation(ll); }, () => alert('Location permission was not granted.'));
});
$('search-scenes').addEventListener('click', searchSentinelScenes);
async function searchSentinelScenes() {
  if (!selected) return;
  const btn = $('search-scenes'); btn.disabled = true; btn.textContent = 'Searching catalogue…';
  $('scene-status').textContent = 'Querying Element 84 Earth Search STAC for real Sentinel-2 L2A acquisitions inside a small coordinate bounding box and the last 90 days.';
  $('scene-results').innerHTML = '';
  const d = 0.045, bbox = [selected.lng-d, selected.lat-d, selected.lng+d, selected.lat+d];
  const body = { collections: ['sentinel-2-l2a'], bbox, datetime: new Date(Date.now()-90*86400000).toISOString()+'/'+new Date().toISOString(), limit: 8, sortby: [{ field: 'properties.datetime', direction: 'desc' }] };
  try {
    const response = await fetch('https://earth-search.aws.element84.com/v1/search', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
    if (!response.ok) throw new Error('STAC request failed: HTTP '+response.status);
    const data = await response.json();
    const items = data.features || [];
    $('scene-status').textContent = items.length ? items.length+' real Sentinel-2 catalogue item(s) found. Cloud cover is shown when supplied by the provider.' : 'No Sentinel-2 L2A items were returned for this location and time window. Try another location or expand the date range.';
    $('scene-results').innerHTML = items.map(item => {
      const p = item.properties || {}, date = p.datetime ? new Date(p.datetime).toLocaleString() : 'Date unavailable';
      const cloud = Number.isFinite(p['eo:cloud_cover']) ? Math.round(p['eo:cloud_cover'])+'% cloud' : 'Cloud cover not supplied';
      const assets = item.assets || {}, href = (assets.visual && assets.visual.href) || (assets.thumbnail && assets.thumbnail.href) || item.links?.find(x=>x.rel==='self')?.href || '#';
      return '<article class="scene-card"><b>'+escapeHtml(date)+'</b><small>'+escapeHtml(cloud)+' · '+escapeHtml(item.id || 'Sentinel-2 item')+'</small><br><a href="'+escapeAttr(href)+'" target="_blank" rel="noreferrer">Open scene asset / record ↗</a></article>';
    }).join('');
  } catch (err) {
    $('scene-status').textContent = 'Live catalogue request failed: '+err.message+'. Check the connection and try again.';
  } finally { btn.disabled = false; btn.textContent = 'Find Sentinel-2 scenes ↗'; }
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function escapeAttr(value) { return escapeHtml(value); }
