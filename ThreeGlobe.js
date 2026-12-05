/**
 * CarbonFusion AI — Interactive 3D Earth with NASA GEDI & Sentinel-2 Satellites
 * Shared WebGL scene used seamlessly across both the Cinematic 3D Intro
 * and the interactive Homepage Hero Globe. Includes 2D Canvas fallback.
 */

import { BIOMES } from '../data/mockData.js';
import { IntroSequence } from './IntroSequence.js';

export class ThreeGlobe {
  constructor(containerId, options = {}) {
    this.heroContainerId = containerId;
    this.heroContainer = document.getElementById(containerId);
    if (!this.heroContainer) return;

    this.options = {
      autoRotate: true,
      rotationSpeed: 0.0012,
      onBiomeSelect: options.onBiomeSelect || null,
      introMode: false,
      introHostId: null,
      introOverlay: null,
      onRevealHomepage: null,
      onIntroComplete: null,
      onIntroFallback: null,
      ...options
    };

    // During introMode, render into the full-viewport host first, then reparent seamlessly into heroContainer
    this.activeContainer = (this.options.introMode && this.options.introHostId)
      ? document.getElementById(this.options.introHostId) || this.heroContainer
      : this.heroContainer;

    this.globeRadius = 5;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.globe = null;
    this.atmosphere = null;
    this.clouds = null;
    this.satellites = [];
    this.gediSatellite = null;
    this.sentinelSatellite = null;
    this.markers = [];
    this.animFrameId = null;
    this.isDragging = false;
    this.previousMousePosition = { x: 0, y: 0 };
    this.raycaster = null;
    this.mouse = null;
    this.hoveredMarker = null;
    this.introActive = Boolean(this.options.introMode);
    this.introSequence = null;

    this.init();
  }

  init() {
    if (window.THREE && this.isWebGLAvailable()) {
      try {
        this.initThree();
        return;
      } catch (err) {
        console.warn('WebGL initialization failed, switching to 2D fallback:', err);
      }
    }

    // Lightweight 2D Fallback for devices without WebGL
    if (this.introActive && this.options.onIntroFallback) {
      this.introActive = false;
      this.activeContainer = this.heroContainer;
      this.options.onIntroFallback();
    }
    this.initCanvasFallback();
  }

  isWebGLAvailable() {
    try {
      const testCanvas = document.createElement('canvas');
      return Boolean(
        window.WebGLRenderingContext &&
        (testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl'))
      );
    } catch {
      return false;
    }
  }

  initThree() {
    const THREE = window.THREE;
    const width = this.activeContainer.clientWidth || window.innerWidth || 600;
    const height = this.activeContainer.clientHeight || window.innerHeight || 600;

    // 1. Scene & Camera (steady-state framing: (0, 1.4, 15) looking at origin)
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    this.camera.position.set(0, 1.4, 15);
    this.camera.lookAt(0, 0, 0);

    // 2. Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.activeContainer.innerHTML = '';
    this.activeContainer.appendChild(this.renderer.domElement);

    // 3. Cinematic Planetary Lighting
    const ambientLight = new THREE.AmbientLight(0x0b2a29, 1.65);
    this.scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xe6fff5, 2.35);
    sunLight.position.set(14, 9, 11);
    this.scene.add(sunLight);

    const tealFill = new THREE.DirectionalLight(0x159875, 0.75);
    tealFill.position.set(-10, -4, 6);
    this.scene.add(tealFill);

    const cyanRim = new THREE.DirectionalLight(0x38bdf8, 1.05);
    cyanRim.position.set(-12, -5, -10);
    this.scene.add(cyanRim);

    // 4. Earth Globe Mesh with Geographic Forest Biome Texture
    const globeRadius = this.globeRadius;
    const globeGeometry = new THREE.SphereGeometry(globeRadius, 48, 48);

    const earthTexture = this.createProceduralEarthTexture();
    const globeMaterial = new THREE.MeshPhongMaterial({
      map: earthTexture,
      shininess: 12,
      specular: new THREE.Color(0x0b3832),
      emissive: new THREE.Color(0x061b1c),
      emissiveIntensity: 0.25
    });

    this.globe = new THREE.Mesh(globeGeometry, globeMaterial);
    this.scene.add(this.globe);

    // 5. Emerald Atmosphere Glow Shell (Fresnel rim shader)
    const atmosGeometry = new THREE.SphereGeometry(globeRadius * 1.14, 48, 48);
    const atmosMaterial = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.9);
          gl_FragColor = vec4(0.082, 0.596, 0.459, 1.0) * intensity * 1.65;
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false
    });

    this.atmosphere = new THREE.Mesh(atmosGeometry, atmosMaterial);
    this.scene.add(this.atmosphere);

    // 6. Subtle Atmospheric Grid / Aerosol Layer
    const cloudGeometry = new THREE.SphereGeometry(globeRadius * 1.014, 32, 32);
    const cloudMaterial = new THREE.MeshBasicMaterial({
      color: 0x64cba5,
      transparent: true,
      opacity: 0.08,
      wireframe: true
    });
    this.clouds = new THREE.Mesh(cloudGeometry, cloudMaterial);
    this.scene.add(this.clouds);

    // 7. Biome Markers & LiDAR Height Indicators
    this.addBiomeMarkers(globeRadius);

    // 8. Satellites (ISS + NASA GEDI & Copernicus Sentinel-2 MSI)
    this.addSatellites(globeRadius);

    // 9. Geospatial Connection Arcs between Global Forest Hubs
    this.addConnectionArcs(globeRadius);

    // 10. Floating Data Particles
    this.addFloatingParticles();

    // 11. Interaction & Resize Handlers
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.setupEventListeners();

    // 12. Start Cinematic Intro Sequence if introMode is active
    if (this.introActive) {
      this.introSequence = new IntroSequence(this, this.options.introOverlay, {
        onRevealHomepage: () => {
          if (this.options.onRevealHomepage) this.options.onRevealHomepage();
        },
        onComplete: () => {
          this.finishIntroTransition();
        }
      });
    }

    // 13. Start Render Loop via requestAnimationFrame (avoids negative timestamp delta on frame 1)
    this.animFrameId = requestAnimationFrame((ts) => this.animate(ts));
  }

  finishIntroTransition() {
    if (!this.introActive) return;
    this.introActive = false;

    // Reparent the exact same WebGL canvas seamlessly into #hero-globe-canvas
    const heroEl = document.getElementById(this.heroContainerId);
    if (heroEl && this.renderer && this.renderer.domElement) {
      this.activeContainer = heroEl;
      heroEl.innerHTML = '';
      heroEl.appendChild(this.renderer.domElement);

      const w = heroEl.clientWidth || 420;
      const h = heroEl.clientHeight || 420;
      this.camera.clearViewOffset();
      this.camera.aspect = w / h;
      this.camera.position.set(0, 1.4, 15);
      this.camera.lookAt(0, 0, 0);
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    } else {
      // Non-home route active when intro ends: tear down intro WebGL cleanly
      this.introSequence = null;
      this.destroy();
      if (this.options.onIntroComplete) {
        this.options.onIntroComplete();
      }
      return;
    }

    this.introSequence = null;

    if (this.options.onIntroComplete) {
      this.options.onIntroComplete();
    }
  }

  skipIntro() {
    if (this.introSequence && this.introActive) {
      this.introSequence.skip();
    }
  }

  /**
   * Highlights active satellite orbit on the 3D globe ('all' | 'gedi' | 'sentinel').
   */
  setMissionFocus(mode = 'all') {
    if (this.gediOrbitLine && this.gediOrbitLine.material) {
      this.gediOrbitLine.material.opacity = mode === 'sentinel' ? 0.08 : (mode === 'gedi' ? 0.85 : 0.35);
    }
    if (this.s2OrbitLine && this.s2OrbitLine.material) {
      this.s2OrbitLine.material.opacity = mode === 'gedi' ? 0.08 : (mode === 'sentinel' ? 0.85 : 0.28);
    }
    if (this.gediSatellite && this.gediSatellite.group) {
      this.gediSatellite.group.scale.setScalar(mode === 'gedi' ? 1.45 : 1.0);
    }
    if (this.sentinelSatellite && this.sentinelSatellite.group) {
      this.sentinelSatellite.group.scale.setScalar(mode === 'sentinel' ? 1.45 : 1.0);
    }
  }

  startIntro(options = {}) {
    if (!this.renderer || !this.scene || !this.camera) return false;

    const hostEl = options.introHostId ? document.getElementById(options.introHostId) : null;
    if (!hostEl) return false;

    if (this.introSequence) {
      this.introSequence.cleanupIntroObjects();
    }
    this.options = { ...this.options, ...options };
    this.activeContainer = hostEl;
    this.introActive = true;
    this.isDragging = false;
    this.hoveredMarker = null;
    document.body.style.cursor = 'default';

    // Reparent the same WebGL canvas back into the full-viewport host
    hostEl.innerHTML = '';
    hostEl.appendChild(this.renderer.domElement);

    const w = window.innerWidth || hostEl.clientWidth || 1280;
    const h = window.innerHeight || hostEl.clientHeight || 800;
    this.camera.clearViewOffset();
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);

    this.introSequence = new IntroSequence(this, this.options.introOverlay, {
      onRevealHomepage: () => {
        if (this.options.onRevealHomepage) this.options.onRevealHomepage();
      },
      onComplete: () => {
        this.finishIntroTransition();
      }
    });

    return true;
  }

  /**
   * High-detail procedural Earth texture aligned accurately to equirectangular (lat, lon) coordinates.
   */
  createProceduralEarthTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const toXY = (lat, lon) => [
      ((lon + 180) / 360) * W,
      ((90 - lat) / 180) * H
    ];

    // Deep Dark-Teal Ocean Gradient (#071F20 base)
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, H);
    oceanGrad.addColorStop(0, '#041213');
    oceanGrad.addColorStop(0.5, '#071F20');
    oceanGrad.addColorStop(1, '#041213');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle geospatial graticule
    ctx.strokeStyle = 'rgba(21, 152, 117, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    const drawContinent = (coords, fillStyle) => {
      ctx.save();
      ctx.beginPath();
      coords.forEach(([lat, lon], idx) => {
        const [x, y] = toXY(lat, lon);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();
      ctx.strokeStyle = 'rgba(100, 203, 165, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    };

    const drawForestGlow = (lat, lon, rx, ry, color = '#159875') => {
      const [cx, cy] = toXY(lat, lon);
      ctx.save();
      const grad = ctx.createRadialGradient(cx, cy, rx * 0.15, cx, cy, Math.max(rx, ry));
      grad.addColorStop(0, 'rgba(100, 203, 165, 0.72)');
      grad.addColorStop(0.45, 'rgba(21, 152, 117, 0.55)');
      grad.addColorStop(1, 'rgba(16, 72, 59, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    // North America
    drawContinent([
      [70, -165], [71, -135], [68, -95], [60, -64], [47, -53], [42, -70],
      [30, -81], [25, -80], [29, -95], [19, -96], [15, -84], [8, -78],
      [14, -92], [22, -106], [32, -117], [48, -125], [58, -138], [62, -165]
    ], '#0b342b');

    // Greenland
    drawContinent([[82, -35], [76, -18], [60, -44], [68, -55], [78, -68]], '#0d3b31');

    // South America (aligned accurately with Amazon -3.46, -62.21)
    drawContinent([
      [11, -74], [10, -62], [5, -52], [0, -49], [-6, -35], [-15, -39],
      [-23, -43], [-34, -53], [-46, -66], [-54, -68], [-52, -74], [-40, -73],
      [-18, -71], [-5, -81], [4, -77]
    ], '#0b382e');

    // Africa (aligned accurately with Congo 0.39, 12.35)
    drawContinent([
      [35, -6], [37, 10], [31, 32], [12, 44], [11, 51], [-1, 41],
      [-15, 40], [-26, 33], [-34, 20], [-22, 14], [-6, 12], [4, 9],
      [5, -8], [15, -17], [28, -13]
    ], '#0b382e');

    // Eurasia
    drawContinent([
      [36, -9], [44, -9], [48, -4], [54, 8], [60, 5], [70, 26],
      [69, 60], [73, 105], [70, 145], [66, 178], [55, 162], [42, 141],
      [35, 129], [23, 117], [10, 105], [1, 104], [14, 98], [22, 91],
      [8, 77], [22, 68], [26, 56], [13, 44], [30, 34], [37, 27], [40, 16]
    ], '#0a3129');

    // Maritime SE Asia / Borneo / Sumatra
    drawContinent([[6, 116], [1, 118], [-3, 115], [-3, 109], [2, 110]], '#10483B');
    drawContinent([[5, 95], [0, 104], [-6, 106], [-1, 98]], '#10483B');

    // Australia
    drawContinent([
      [-12, 131], [-12, 142], [-25, 153], [-38, 147], [-34, 115], [-21, 114]
    ], '#092c24');

    // Rich Forest Biome Chlorophyll Cores (Amazon, Congo, Boreal Taiga, Pacific NW, Western Ghats, SE Asia)
    drawForestGlow(-3.5, -62.2, 64, 44, '#159875');   // Amazon
    drawForestGlow(0.4, 15.5, 46, 36, '#159875');     // Congo Basin
    drawForestGlow(45.5, -121.0, 28, 24, '#159875');  // Pacific Northwest
    drawForestGlow(61.0, -120.0, 70, 24, '#10483B'); // North American Boreal
    drawForestGlow(61.0, 95.0, 120, 28, '#10483B');   // Siberian Boreal Taiga
    drawForestGlow(13.2, 75.5, 16, 22, '#159875');    // Western Ghats
    drawForestGlow(1.0, 112.0, 34, 24, '#159875');    // Borneo & SE Asia

    const texture = new window.THREE.CanvasTexture(canvas);
    texture.anisotropy = 4;
    return texture;
  }

  addBiomeMarkers(globeRadius) {
    const THREE = window.THREE;

    BIOMES.forEach(biome => {
      const [lat, lon] = biome.coordinates;
      const pos = this.latLonToVector3(lat, lon, globeRadius * 1.012);

      // Outer Pulsing Ring
      const ringGeo = new THREE.RingGeometry(0.11, 0.17, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x64cba5,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.78
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pos);
      ring.lookAt(new THREE.Vector3(0, 0, 0));
      this.globe.add(ring);

      // Core Marker Sphere
      const sphereGeo = new THREE.SphereGeometry(0.09, 16, 16);
      const sphereMat = new THREE.MeshBasicMaterial({ color: 0xb5f0d7 });
      const marker = new THREE.Mesh(sphereGeo, sphereMat);
      marker.position.copy(pos);
      marker.userData = { biome };
      this.globe.add(marker);
      this.markers.push(marker);

      // Vertical Canopy Height Indicator
      const spikeHeight = 0.72;
      const spikeGeo = new THREE.CylinderGeometry(0.012, 0.035, spikeHeight, 8);
      const spikeMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.65
      });
      const spike = new THREE.Mesh(spikeGeo, spikeMat);

      const spikePos = this.latLonToVector3(lat, lon, globeRadius + spikeHeight / 2);
      spike.position.copy(spikePos);
      spike.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pos.clone().normalize());
      this.globe.add(spike);
    });
  }

  addSatellites(globeRadius) {
    const THREE = window.THREE;

    // 1. ISS + NASA GEDI Instrument (51.6° inclination orbit)
    const gediOrbitRadius = globeRadius * 1.45;
    const gediOrbitGeo = new THREE.BufferGeometry();
    const gediPoints = [];
    for (let i = 0; i <= 72; i++) {
      const angle = (i / 72) * Math.PI * 2;
      gediPoints.push(
        new THREE.Vector3(
          Math.cos(angle) * gediOrbitRadius,
          Math.sin(angle) * gediOrbitRadius * 0.45,
          Math.sin(angle) * gediOrbitRadius * 0.85
        )
      );
    }
    gediOrbitGeo.setFromPoints(gediPoints);
    const gediOrbitLine = new THREE.Line(
      gediOrbitGeo,
      new THREE.LineBasicMaterial({ color: 0x159875, transparent: true, opacity: 0.35 })
    );
    this.gediOrbitLine = gediOrbitLine;
    this.scene.add(gediOrbitLine);

    // ISS + GEDI Detailed Model
    const gediGroup = new THREE.Group();

    // Integrated Truss Backbone
    const truss = new THREE.Mesh(
      new THREE.BoxGeometry(0.85, 0.04, 0.04),
      new THREE.MeshLambertMaterial({ color: 0xcbd5e1 })
    );
    // Pressurized Core Modules
    const moduleBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.42, 10),
      new THREE.MeshLambertMaterial({ color: 0xf1f5f9 })
    );
    moduleBody.rotation.x = Math.PI / 2;

    // GEDI Instrument Box (nadir-facing optical bench)
    const gediOptics = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.09, 0.14),
      new THREE.MeshLambertMaterial({ color: 0x159875, emissive: 0x10483b })
    );
    gediOptics.position.set(0.08, -0.05, 0.12);

    // 4 Pairs of Solar Array Wings
    const solarMat = new THREE.MeshLambertMaterial({ color: 0x1d4ed8 });
    [-0.36, -0.24, 0.24, 0.36].forEach(xPos => {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.01, 0.52), solarMat);
      wing.position.set(xPos, 0, 0);
      gediGroup.add(wing);
    });

    gediGroup.add(truss, moduleBody, gediOptics);
    this.scene.add(gediGroup);

    this.gediSatellite = {
      group: gediGroup,
      orbitRadius: gediOrbitRadius,
      speed: 0.008,
      angle: 0,
      orbitType: 'inclined',
      name: 'NASA GEDI (ISS)'
    };
    this.satellites.push(this.gediSatellite);

    // 2. Copernicus Sentinel-2 MSI (Sun-Synchronous Polar Orbit — Passive Optical)
    const s2OrbitRadius = globeRadius * 1.6;
    const s2OrbitGeo = new THREE.BufferGeometry();
    const s2Points = [];
    for (let i = 0; i <= 72; i++) {
      const angle = (i / 72) * Math.PI * 2;
      s2Points.push(
        new THREE.Vector3(
          Math.sin(angle) * s2OrbitRadius * 0.2,
          Math.sin(angle) * s2OrbitRadius,
          Math.cos(angle) * s2OrbitRadius
        )
      );
    }
    s2OrbitGeo.setFromPoints(s2Points);
    const s2OrbitLine = new THREE.Line(
      s2OrbitGeo,
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.28 })
    );
    this.s2OrbitLine = s2OrbitLine;
    this.scene.add(s2OrbitLine);

    const s2Group = new THREE.Group();
    const s2Body = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.2, 0.28),
      new THREE.MeshLambertMaterial({ color: 0xf1f5f9 })
    );
    const s2Aperture = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.065, 0.06, 12),
      new THREE.MeshLambertMaterial({ color: 0x38bdf8 })
    );
    s2Aperture.rotation.x = Math.PI / 2;
    s2Aperture.position.z = 0.15;

    const s2Solar = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.015, 0.22),
      new THREE.MeshLambertMaterial({ color: 0x0284c7 })
    );
    s2Solar.position.x = 0.46;
    s2Group.add(s2Body, s2Aperture, s2Solar);
    this.scene.add(s2Group);

    this.sentinelSatellite = {
      group: s2Group,
      orbitRadius: s2OrbitRadius,
      speed: 0.005,
      angle: Math.PI / 2,
      orbitType: 'polar',
      name: 'Sentinel-2 MSI'
    };
    this.satellites.push(this.sentinelSatellite);
  }

  addConnectionArcs(globeRadius) {
    const THREE = window.THREE;
    const pairs = [
      [BIOMES[0].coordinates, BIOMES[1].coordinates],
      [BIOMES[1].coordinates, BIOMES[3].coordinates],
      [BIOMES[0].coordinates, BIOMES[2].coordinates]
    ];

    pairs.forEach(([coordA, coordB]) => {
      const vA = this.latLonToVector3(coordA[0], coordA[1], globeRadius);
      const vB = this.latLonToVector3(coordB[0], coordB[1], globeRadius);

      const mid = vA.clone().add(vB).multiplyScalar(0.5);
      const distance = vA.distanceTo(vB);
      mid.normalize().multiplyScalar(globeRadius + distance * 0.25);

      const curve = new THREE.QuadraticBezierCurve3(vA, mid, vB);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(40));
      const arcMat = new THREE.LineBasicMaterial({
        color: 0x64cba5,
        transparent: true,
        opacity: 0.42
      });
      const arc = new THREE.Line(arcGeo, arcMat);
      this.globe.add(arc);
    });
  }

  addFloatingParticles() {
    const THREE = window.THREE;
    const particleCount = 180;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      const r = 7 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i] = r * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i + 2] = r * Math.cos(phi);

      colors[i] = 0.08 + Math.random() * 0.3;
      colors[i + 1] = 0.6 + Math.random() * 0.4;
      colors[i + 2] = 0.4 + Math.random() * 0.5;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.65
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);
  }

  latLonToVector3(lat, lon, radius) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);

    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);

    return new window.THREE.Vector3(x, y, z);
  }

  setupEventListeners() {
    const canvas = this.renderer.domElement;

    canvas.addEventListener('mousedown', (e) => {
      if (this.introActive) return;
      this.isDragging = true;
      this.previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('mousemove', (e) => {
      if (this.introActive || !this.activeContainer) return;
      const rect = canvas.getBoundingClientRect();
      this.mouse.x = ((e.clientX - rect.left) / canvas.clientWidth) * 2 - 1;
      this.mouse.y = -((e.clientY - rect.top) / canvas.clientHeight) * 2 + 1;

      if (this.isDragging && this.globe) {
        const deltaX = e.clientX - this.previousMousePosition.x;
        const deltaY = e.clientY - this.previousMousePosition.y;

        this.globe.rotation.y += deltaX * 0.005;
        this.globe.rotation.x += deltaY * 0.005;

        this.previousMousePosition = { x: e.clientX, y: e.clientY };
      }

      this.checkIntersection();
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    canvas.addEventListener('touchstart', (e) => {
      if (this.introActive) return;
      if (e.touches.length === 1) {
        this.isDragging = true;
        this.previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    }, { passive: true });

    canvas.addEventListener('touchmove', (e) => {
      if (this.introActive) return;
      if (this.isDragging && e.touches.length === 1 && this.globe) {
        const deltaX = e.touches[0].clientX - this.previousMousePosition.x;
        const deltaY = e.touches[0].clientY - this.previousMousePosition.y;

        this.globe.rotation.y += deltaX * 0.006;
        this.globe.rotation.x += deltaY * 0.006;

        this.previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    }, { passive: true });

    canvas.addEventListener('touchend', () => {
      this.isDragging = false;
    });

    window.addEventListener('resize', () => {
      if (!this.activeContainer || !this.renderer || !this.camera) return;
      const w = this.activeContainer.clientWidth || window.innerWidth;
      const h = this.activeContainer.clientHeight || window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });
  }

  checkIntersection() {
    if (this.introActive || !this.raycaster || !this.camera || !this.markers.length) return;
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObjects(this.markers);

    if (intersects.length > 0) {
      const hit = intersects[0].object;
      if (this.hoveredMarker !== hit) {
        this.hoveredMarker = hit;
        document.body.style.cursor = 'pointer';
        if (this.options.onBiomeSelect) {
          this.options.onBiomeSelect(hit.userData.biome);
        }
      }
    } else if (this.hoveredMarker) {
      this.hoveredMarker = null;
      document.body.style.cursor = 'default';
    }
  }

  animate(timestamp = performance.now()) {
    this.animFrameId = requestAnimationFrame((ts) => this.animate(ts));

    if (this.introActive && this.introSequence) {
      this.introSequence.update(timestamp);
    } else {
      // Steady-state Homepage Interactive Globe
      if (this.options.autoRotate && !this.isDragging && this.globe) {
        this.globe.rotation.y += this.options.rotationSpeed;
      }

      if (this.clouds) {
        this.clouds.rotation.y += this.options.rotationSpeed * 1.25;
        this.clouds.rotation.x += this.options.rotationSpeed * 0.2;
      }

      this.satellites.forEach(sat => {
        sat.angle += sat.speed;
        const r = sat.orbitRadius;

        if (sat.orbitType === 'inclined') {
          sat.group.position.set(
            Math.cos(sat.angle) * r,
            Math.sin(sat.angle) * r * 0.45,
            Math.sin(sat.angle) * r * 0.85
          );
        } else {
          sat.group.position.set(
            Math.sin(sat.angle) * r * 0.2,
            Math.sin(sat.angle) * r,
            Math.cos(sat.angle) * r
          );
        }
        sat.group.lookAt(new window.THREE.Vector3(0, 0, 0));
      });
    }

    if (this.particles) {
      this.particles.rotation.y += 0.0004;
    }

    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  // Lightweight 2D Canvas Fallback
  initCanvasFallback() {
    const targetEl = this.heroContainer;
    if (!targetEl) return;

    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 600;
    canvas.className = 'w-full h-full object-contain';
    targetEl.innerHTML = '';
    targetEl.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let angle = 0;
    const render2D = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const radius = 220;

      const grad = ctx.createRadialGradient(cx, cy, radius * 0.8, cx, cy, radius * 1.25);
      grad.addColorStop(0, 'rgba(21, 152, 117, 0.3)');
      grad.addColorStop(0.7, 'rgba(100, 203, 165, 0.15)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      const earthGrad = ctx.createRadialGradient(cx - 50, cy - 50, 20, cx, cy, radius);
      earthGrad.addColorStop(0, '#0a382e');
      earthGrad.addColorStop(0.6, '#071F20');
      earthGrad.addColorStop(1, '#04100e');
      ctx.fillStyle = earthGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#159875';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.strokeStyle = 'rgba(100, 203, 165, 0.2)';
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.ellipse(cx, cy + i * 45, Math.cos((i * 45) / radius) * radius, 25, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      angle += 0.015;
      BIOMES.forEach((b, idx) => {
        const offset = (idx / BIOMES.length) * Math.PI * 2;
        const x = cx + Math.cos(angle + offset) * (radius * 0.85);
        const y = cy + Math.sin((angle + offset) * 0.8) * (radius * 0.6);

        ctx.fillStyle = '#64cba5';
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#b5f0d7';
        ctx.beginPath();
        ctx.arc(x, y, 12, 0, Math.PI * 2);
        ctx.stroke();
      });

      this.animFrameId = requestAnimationFrame(render2D);
    };

    render2D();
  }

  destroy() {
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
    if (this.renderer && this.renderer.domElement) {
      this.renderer.domElement.remove();
      if (typeof this.renderer.dispose === 'function') {
        this.renderer.dispose();
      }
    }
  }
}
