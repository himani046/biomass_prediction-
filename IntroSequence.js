/**
 * CarbonFusion AI — Fast Cinematic Space-to-Earth 3D Intro Sequence (0–9.5s)
 *
 * Reuses the exact shared Three.js Scene, Camera, Earth Globe, Atmosphere,
 * and Satellites from ThreeGlobe so Scene 5 flows continuously into the
 * homepage hero globe with zero cut.
 *
 * Scene Timeline (wall-clock driven, continuous motion, no pauses):
 *  1. Deep Space to Earth (0.0 – 1.9s) : Distant Earth, stars, fast inward approach to ISS/GEDI.
 *  2. GEDI Laser Signal (1.9 – 2.9s)   : Prominent green 1064nm pulses & returning canopy waveforms.
 *  3. Multi-Forest Fly-By (2.9 – 5.8s) : Rapid aerial/orbital flight across Amazon -> Congo ->
 *                                        Western Ghats -> Pacific NW linked by glowing emerald lines,
 *                                        GEDI points, and subtle Sentinel-2 spectral swath overlays.
 *  4. Complete Earth Reveal (5.8 – 7.7s): Fast pull-back revealing full 3D Earth, orbits, & network.
 *  5. Homepage Transition (7.7 – 9.5s) : Continuous glide to right hero slot while left UI reveals.
 */

const FOREST_WAYPOINTS = [
  { id: 'amazon', name: 'Amazon Basin', lat: -3.4653, lon: -62.2159, treeColorPalette: [0x10483b, 0x159875, 0x1b7a5e, 0x64cba5] },
  { id: 'congo', name: 'Congo Basin', lat: 0.3904, lon: 12.3557, treeColorPalette: [0x0f4438, 0x159875, 0x1f8266, 0x64cba5] },
  { id: 'western_ghats', name: 'Western Ghats', lat: 13.2500, lon: 75.2500, treeColorPalette: [0x10483b, 0x188c6c, 0x2ec299, 0x64cba5] },
  { id: 'pacific_nw', name: 'Pacific Northwest', lat: 44.2442, lon: -122.1557, treeColorPalette: [0x0b3a30, 0x10483b, 0x159875, 0x4db896] }
];

export class IntroSequence {
  constructor(globeInstance, overlay, options = {}) {
    this.globeApp = globeInstance;
    this.overlay = overlay;
    this.THREE = window.THREE;
    this.duration = 9.5;
    this.elapsed = 0;
    this.frameCount = 0;
    this.startTime = null;
    this.lastTimestamp = null;
    this.completed = false;
    this.skipping = false;
    this.homepageRevealed = false;

    this.onRevealHomepage = options.onRevealHomepage || (() => {});
    this.onComplete = options.onComplete || (() => {});

    this.introWorldGroup = new this.THREE.Group();
    this.globeSurfaceGroup = new this.THREE.Group();

    this.starMaterial = null;
    this.warpStreaks = [];
    this.warpGroup = new this.THREE.Group();
    this.aerialFillLight = null;

    this.gediLaserGroup = new this.THREE.Group();
    this.gediBeams = [];

    this.forestAnchors = [];
    this.forestMaterials = [];
    this.sentinelGrids = [];
    this.gediDots = [];
    this.networkArcs = [];
    this.arcTravelers = [];

    this.forestFlightCurve = null;
    this.prevCamPos = new this.THREE.Vector3(-12, 8, 56);

    this.initIntroAssets();
  }

  initIntroAssets() {
    const THREE = this.THREE;
    const scene = this.globeApp.scene;
    const globe = this.globeApp.globe;
    const globeRadius = this.globeApp.globeRadius || 5;

    scene.add(this.introWorldGroup);
    globe.add(this.globeSurfaceGroup);

    // Orient Earth so Amazon & Americas face forward cleanly at end of Scene 1 / Scene 2
    globe.rotation.set(0.06, -0.35, 0);

    // Soft aerial fill light during Scene 3 forest fly-by
    this.aerialFillLight = new THREE.PointLight(0xd1fae5, 0, 18, 1.5);
    this.introWorldGroup.add(this.aerialFillLight);

    this.buildStarfieldAndStreaks();
    this.buildGlobalForestNetwork(globeRadius);
    this.buildGediLaserPulses();
    this.buildFlightCurves();

    if (this.globeApp.gediSatellite) {
      this.globeApp.gediSatellite.angle = 0.72;
    }
    if (this.globeApp.sentinelSatellite) {
      this.globeApp.sentinelSatellite.angle = 0.45;
    }

    // Scene 1 start: distant view in deep space
    this.globeApp.camera.position.set(-12, 8, 56);
    this.globeApp.camera.lookAt(0, 0, 0);
    this.prevCamPos.copy(this.globeApp.camera.position);
  }

  buildStarfieldAndStreaks() {
    const THREE = this.THREE;

    const count = 650;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const r = 42 + Math.random() * 88;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const isTeal = Math.random() > 0.75;
      if (isTeal) {
        colors[i * 3] = 0.40;
        colors[i * 3 + 1] = 0.88;
        colors[i * 3 + 2] = 0.75;
      } else {
        const b = 0.7 + Math.random() * 0.3;
        colors[i * 3] = b;
        colors[i * 3 + 1] = b;
        colors[i * 3 + 2] = Math.min(1, b + 0.08);
      }
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    this.starMaterial = new THREE.PointsMaterial({
      size: 0.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false
    });

    const stars = new THREE.Points(geo, this.starMaterial);
    this.introWorldGroup.add(stars);

    // Subtle radial velocity streaks around camera
    this.introWorldGroup.add(this.warpGroup);
    const streakCount = 28;
    for (let i = 0; i < streakCount; i++) {
      const angle = (i / streakCount) * Math.PI * 2 + Math.random() * 0.2;
      const radius = 1.6 + Math.random() * 3.6;
      const sx = Math.cos(angle) * radius;
      const sy = Math.sin(angle) * radius;
      const sz = -2 - Math.random() * 7;

      const sGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(sx, sy, sz),
        new THREE.Vector3(sx, sy, sz - 1.6)
      ]);
      const sMat = new THREE.LineBasicMaterial({
        color: i % 3 === 0 ? 0x64cba5 : 0xb5f0d7,
        transparent: true,
        opacity: 0
      });
      const line = new THREE.Line(sGeo, sMat);
      this.warpGroup.add(line);
      this.warpStreaks.push(line);
    }
  }

  buildGlobalForestNetwork(globeRadius) {
    const THREE = this.THREE;
    const up = new THREE.Vector3(0, 1, 0);

    FOREST_WAYPOINTS.forEach((wp, wpIdx) => {
      const surfacePos = this.globeApp.latLonToVector3(wp.lat, wp.lon, globeRadius);
      const normal = surfacePos.clone().normalize();

      const anchor = new THREE.Object3D();
      anchor.position.copy(surfacePos);
      anchor.quaternion.setFromUnitVectors(up, normal);
      this.globeSurfaceGroup.add(anchor);
      this.forestAnchors.push({ anchor, surfacePos, normal, wp });

      const baseGeo = new THREE.CircleGeometry(0.68, 20);
      baseGeo.rotateX(-Math.PI / 2);
      const baseMat = new THREE.MeshLambertMaterial({
        color: 0x0a382e,
        transparent: true,
        opacity: 0
      });
      const basePad = new THREE.Mesh(baseGeo, baseMat);
      basePad.position.y = 0.008;
      anchor.add(basePad);
      this.forestMaterials.push(baseMat);

      // Optimized instanced 3D forest canopy crowns (45 per biome = 180 total)
      const treeCount = 45;
      const crownGeo = new THREE.ConeGeometry(0.036, 0.09, 5);
      const crownMat = new THREE.MeshLambertMaterial({
        color: 0x159875,
        emissive: new THREE.Color(0x093027),
        emissiveIntensity: 0.45,
        transparent: true,
        opacity: 0
      });
      this.forestMaterials.push(crownMat);

      const instanced = new THREE.InstancedMesh(crownGeo, crownMat, treeCount);
      const dummy = new THREE.Object3D();
      const color = new THREE.Color();

      for (let i = 0; i < treeCount; i++) {
        const angle = (i + wpIdx * 11) * 2.39996;
        const rad = 0.05 + Math.sqrt(i / treeCount) * 0.56;
        const tx = Math.cos(angle) * rad;
        const tz = Math.sin(angle) * rad;
        const scale = 0.7 + ((i * 13) % 9) * 0.07;

        dummy.position.set(tx, 0.032 * scale + 0.01, tz);
        dummy.scale.set(scale, scale * (0.9 + (i % 3) * 0.2), scale);
        dummy.rotation.y = (i * 0.8) % Math.PI;
        dummy.updateMatrix();
        instanced.setMatrixAt(i, dummy.matrix);

        color.setHex(wp.treeColorPalette[i % wp.treeColorPalette.length]);
        instanced.setColorAt(i, color);
      }
      instanced.instanceMatrix.needsUpdate = true;
      if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true;
      anchor.add(instanced);

      const spotOffsets = [
        [-0.22, -0.10],
        [-0.06, 0.11],
        [0.10, -0.05],
        [0.24, 0.14],
        [-0.14, 0.22]
      ];
      spotOffsets.forEach(([sx, sz], sIdx) => {
        const ringGeo = new THREE.RingGeometry(0.028, 0.044, 16);
        ringGeo.rotateX(-Math.PI / 2);
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0x64cba5,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.set(sx, 0.024, sz);
        anchor.add(ring);

        const dotGeo = new THREE.SphereGeometry(0.016, 8, 8);
        const dotMat = new THREE.MeshBasicMaterial({
          color: 0xb5f0d7,
          transparent: true,
          opacity: 0
        });
        const dot = new THREE.Mesh(dotGeo, dotMat);
        dot.position.set(sx, 0.09 + (sIdx % 3) * 0.03, sz);
        anchor.add(dot);

        this.gediDots.push({ ring, ringMat, dot, dotMat, phase: sIdx * 0.5 + wpIdx });
      });

      const gridGeo = new THREE.PlaneGeometry(0.95, 0.95, 4, 4);
      gridGeo.rotateX(-Math.PI / 2);
      const gridMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0
      });
      const grid = new THREE.Mesh(gridGeo, gridMat);
      grid.position.y = 0.02;
      anchor.add(grid);
      this.sentinelGrids.push({ mesh: grid, mat: gridMat, wpIdx });
    });

    const connectionPairs = [
      [0, 1, 0.25],
      [1, 2, 0.28],
      [2, 3, 0.45],
      [3, 0, 0.25]
    ];

    connectionPairs.forEach(([idxA, idxB, arcLift], pIdx) => {
      const pA = this.forestAnchors[idxA].surfacePos.clone().multiplyScalar(1.008);
      const pB = this.forestAnchors[idxB].surfacePos.clone().multiplyScalar(1.008);

      const segCount = 52;
      const pts = [];
      for (let i = 0; i <= segCount; i++) {
        const s = i / segCount;
        const dir = new THREE.Vector3().lerpVectors(pA, pB, s).normalize();
        const elev = Math.sin(s * Math.PI) * globeRadius * arcLift;
        pts.push(dir.multiplyScalar(globeRadius * 1.008 + elev));
      }

      const curve = new THREE.CatmullRomCurve3(pts);
      const arcPoints = curve.getPoints(64);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints);
      const arcMat = new THREE.LineBasicMaterial({
        color: 0x64cba5,
        transparent: true,
        opacity: 0
      });
      const arcLine = new THREE.Line(arcGeo, arcMat);
      arcGeo.setDrawRange(0, 0);
      this.globeSurfaceGroup.add(arcLine);
      this.networkArcs.push({ line: arcLine, mat: arcMat, totalPoints: arcPoints.length, idx: pIdx });

      const travGeo = new THREE.SphereGeometry(0.055, 8, 8);
      const travMat = new THREE.MeshBasicMaterial({
        color: 0xb5f0d7,
        transparent: true,
        opacity: 0
      });
      const traveler = new THREE.Mesh(travGeo, travMat);
      this.globeSurfaceGroup.add(traveler);
      this.arcTravelers.push({ mesh: traveler, mat: travMat, curve, phase: pIdx * 0.25 });
    });
  }

  buildGediLaserPulses() {
    const THREE = this.THREE;
    this.introWorldGroup.add(this.gediLaserGroup);

    const offsets = [-0.30, -0.10, 0.10, 0.30];
    offsets.forEach((ox, idx) => {
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(),
        new THREE.Vector3()
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x64cba5,
        transparent: true,
        opacity: 0
      });
      const line = new THREE.Line(lineGeo, lineMat);
      this.gediLaserGroup.add(line);

      const downGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.36, 6);
      const downMat = new THREE.MeshBasicMaterial({
        color: 0xb5f0d7,
        transparent: true,
        opacity: 0
      });
      const downPulse = new THREE.Mesh(downGeo, downMat);
      this.gediLaserGroup.add(downPulse);

      const upGeo = new THREE.CylinderGeometry(0.024, 0.01, 0.28, 6);
      const upMat = new THREE.MeshBasicMaterial({
        color: 0x159875,
        transparent: true,
        opacity: 0
      });
      const upPulse = new THREE.Mesh(upGeo, upMat);
      this.gediLaserGroup.add(upPulse);

      this.gediBeams.push({
        line,
        lineMat,
        downPulse,
        downMat,
        upPulse,
        upMat,
        offsetX: ox,
        offsetZ: idx % 2 === 0 ? 0.08 : -0.08,
        phase: idx * 0.22
      });
    });
  }

  buildFlightCurves() {
    const THREE = this.THREE;

    const ptFromLatLon = (lat, lon, r) =>
      this.globeApp.latLonToVector3(lat, lon, 1).normalize().multiplyScalar(r);

    const fPts = [
      ptFromLatLon(-3.4653, -62.2159, 6.08),
      ptFromLatLon(-1.5, -25.0, 6.85),
      ptFromLatLon(0.3904, 12.3557, 6.05),
      ptFromLatLon(7.0, 44.0, 6.85),
      ptFromLatLon(13.2500, 75.2500, 6.05),
      ptFromLatLon(30.0, 118.0, 7.15),
      ptFromLatLon(48.0, 174.0, 7.25),
      ptFromLatLon(44.2442, -122.1557, 6.12)
    ];
    this.forestFlightCurve = new THREE.CatmullRomCurve3(fPts, false, 'catmullrom', 0.45);
  }

  easeInOutCubic(t) {
    const x = Math.max(0, Math.min(1, t));
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  easeOutCubic(t) {
    const x = Math.max(0, Math.min(1, t));
    return 1 - Math.pow(1 - x, 3);
  }

  update(timestamp) {
    if (this.completed) return;

    const now = typeof timestamp === 'number' ? timestamp : performance.now();
    this.frameCount += 1;

    const prevElapsed = this.elapsed;
    // Frame 1 compiles WebGL shaders at t=0; lock startTime on Frame 2 so shader compilation never eats intro time
    if (this.frameCount === 1) {
      this.lastTimestamp = now;
      this.elapsed = 0;
    } else if (this.startTime === null) {
      this.startTime = now;
      this.lastTimestamp = now;
      this.elapsed = 0.016;
    } else {
      const rawDt = (now - this.lastTimestamp) / 1000;
      this.lastTimestamp = now;
      if (this.skipping) {
        this.elapsed = Math.min(this.duration, this.elapsed + Math.max(0.02, Math.min(0.15, rawDt)) * 6.0);
      } else {
        const wallElapsed = Math.max(0, (now - this.startTime) / 1000);
        // Track real wall clock while capping huge shader stalls cleanly
        this.elapsed = Math.min(this.duration, Math.min(this.elapsed + 0.42, Math.max(this.elapsed, wallElapsed)));
      }
    }

    const dt = Math.max(0.016, this.elapsed - prevElapsed);

    const t = this.elapsed;
    const THREE = this.THREE;
    const globe = this.globeApp.globe;
    const camera = this.globeApp.camera;

    globe.rotation.y += dt * 0.068;
    if (this.globeApp.clouds) {
      this.globeApp.clouds.rotation.y += dt * 0.09;
    }
    globe.updateMatrixWorld(true);

    const amazonWorld = this.forestAnchors[0].anchor.getWorldPosition(new THREE.Vector3());
    const amazonNormal = amazonWorld.clone().normalize();

    this.updateIntroSatellites(t, amazonWorld, amazonNormal);
    this.updateCameraChoreography(t, amazonWorld, amazonNormal);

    const camSpeed = dt > 0 ? camera.position.distanceTo(this.prevCamPos) / dt : 0;
    this.prevCamPos.copy(camera.position);
    const speedFactor = t >= 7.7 ? 0 : Math.min(1, camSpeed / 32);

    this.updateSceneEffects(t, amazonWorld, speedFactor);

    if (this.overlay) {
      this.overlay.update(t, this.duration, speedFactor);
    }

    if (t >= 7.7 && !this.homepageRevealed) {
      this.homepageRevealed = true;
      this.onRevealHomepage();
    }

    if (t >= this.duration && !this.completed) {
      this.completed = true;
      this.cleanupIntroObjects();
      this.onComplete();
    }
  }

  updateIntroSatellites(t, amazonWorld, amazonNormal) {
    const THREE = this.THREE;
    const gediSat = this.globeApp.gediSatellite;
    const s2Sat = this.globeApp.sentinelSatellite;

    if (gediSat) {
      if (t < 5.8) {
        const arc = (t - 2.2) * 0.22;
        const pos = amazonNormal.clone()
          .multiplyScalar(7.7)
          .add(new THREE.Vector3(arc * 1.1 - 0.55, 0.88 + Math.sin(arc) * 0.35, 0.28));
        gediSat.group.position.copy(pos);
        gediSat.group.lookAt(amazonWorld);
      } else {
        const blend = this.easeInOutCubic((t - 5.8) / 2.8);
        gediSat.angle += 0.008;
        const r = gediSat.orbitRadius;
        const regPos = new THREE.Vector3(
          Math.cos(gediSat.angle) * r,
          Math.sin(gediSat.angle) * r * 0.45,
          Math.sin(gediSat.angle) * r * 0.85
        );
        gediSat.group.position.lerp(regPos, Math.max(0.08, blend * 0.22));
        gediSat.group.lookAt(0, 0, 0);
      }
    }

    if (s2Sat) {
      s2Sat.angle += 0.0055;
      const r = s2Sat.orbitRadius;
      s2Sat.group.position.set(
        Math.sin(s2Sat.angle) * r * 0.2,
        Math.sin(s2Sat.angle) * r,
        Math.cos(s2Sat.angle) * r
      );
      s2Sat.group.lookAt(0, 0, 0);
    }
  }

  updateCameraChoreography(t, amazonWorld, amazonNormal) {
    const THREE = this.THREE;
    const camera = this.globeApp.camera;
    const globe = this.globeApp.globe;

    const toWorld = (localPt) => localPt.clone().applyMatrix4(globe.matrixWorld);

    const deepSpaceStart = new THREE.Vector3(-12.0, 8.0, 56.0);
    // Keep camera slightly outside GEDI orbit (r=7.3) at end of Scene 1 so Scene 2 frames ISS + GEDI + laser beams clearly
    const gediApproachEnd = amazonNormal.clone().multiplyScalar(9.6).add(new THREE.Vector3(1.55, 1.35, 1.15));
    const laserFollowEnd = toWorld(this.forestFlightCurve.getPointAt(0));
    const pacificEndWorld = toWorld(this.forestFlightCurve.getPointAt(1));
    const fullEarthTarget = new THREE.Vector3(0, 1.4, 15.0);

    if (t < 1.9) {
      const u = this.easeInOutCubic(t / 1.9);
      camera.position.lerpVectors(deepSpaceStart, gediApproachEnd, u);
      const look = new THREE.Vector3().lerpVectors(new THREE.Vector3(0, 0, 0), amazonWorld.clone().multiplyScalar(0.55), u);
      camera.lookAt(look);
      camera.clearViewOffset();
    } else if (t < 2.9) {
      // Scene 2: Orbit past ISS/GEDI while lasers strike Amazon canopy, then dive down the laser path
      const localU = (t - 1.9) / 1.0;
      const gediHoldPos = amazonNormal.clone().multiplyScalar(8.75).add(new THREE.Vector3(0.95, 1.05, 0.75));
      if (localU < 0.55) {
        const u1 = this.easeInOutCubic(localU / 0.55);
        camera.position.lerpVectors(gediApproachEnd, gediHoldPos, u1);
        camera.lookAt(amazonWorld.clone().multiplyScalar(0.85));
      } else {
        const u2 = this.easeInOutCubic((localU - 0.55) / 0.45);
        camera.position.lerpVectors(gediHoldPos, laserFollowEnd, u2);
        const ahead = toWorld(this.forestFlightCurve.getPointAt(0.05));
        const lookTarget = new THREE.Vector3().lerpVectors(amazonWorld.clone().multiplyScalar(0.85), ahead.clone().multiplyScalar(0.86), u2);
        camera.lookAt(lookTarget);
      }
    } else if (t < 5.8) {
      const u = (t - 2.9) / 2.9;
      const localCam = this.forestFlightCurve.getPointAt(Math.min(1, u));
      const worldCam = toWorld(localCam);
      camera.position.copy(worldCam);

      const lookU = Math.min(1, u + 0.085);
      const localAhead = this.forestFlightCurve.getPointAt(lookU);
      const worldAhead = toWorld(localAhead).normalize().multiplyScalar(5.05);
      camera.lookAt(worldAhead);
    } else if (t < 7.7) {
      const u = this.easeOutCubic((t - 5.8) / 1.9);
      const pullMid = pacificEndWorld.clone().normalize().multiplyScalar(11.8).add(new THREE.Vector3(-1.5, 2.2, 4.5));
      const pA = pacificEndWorld.clone().lerp(pullMid, Math.min(1, u * 1.4));
      camera.position.lerpVectors(pA, fullEarthTarget, u);

      const startLook = pacificEndWorld.clone().normalize().multiplyScalar(5.0);
      const lookTarget = new THREE.Vector3().lerpVectors(startLook, new THREE.Vector3(0, 0, 0), u);
      camera.lookAt(lookTarget);
      camera.clearViewOffset();
    } else {
      camera.position.copy(fullEarthTarget);
      camera.lookAt(0, 0, 0);

      const targetEl = document.getElementById('hero-globe-canvas');
      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        const winW = window.innerWidth;
        const winH = window.innerHeight;
        if (rect.width > 0 && rect.height > 0) {
          const viewEase = this.easeInOutCubic((t - 7.75) / 1.65);
          const curFullW = THREE.MathUtils.lerp(winW, rect.width, viewEase);
          const curFullH = THREE.MathUtils.lerp(winH, rect.height, viewEase);
          const curOffX = THREE.MathUtils.lerp(0, -rect.left, viewEase);
          const curOffY = THREE.MathUtils.lerp(0, -rect.top, viewEase);
          camera.setViewOffset(curFullW, curFullH, curOffX, curOffY, winW, winH);
        }
      }
    }
  }

  updateSceneEffects(t, amazonWorld, speedFactor) {
    const THREE = this.THREE;
    const camera = this.globeApp.camera;

    if (this.starMaterial) {
      this.starMaterial.opacity = t < 7.7 ? 0.92 : Math.max(0, 0.92 * (1 - (t - 7.7) / 1.4));
    }

    this.warpGroup.position.copy(camera.position);
    this.warpGroup.quaternion.copy(camera.quaternion);
    const streakOpacity = t >= 7.5 ? 0 : Math.max(0, (speedFactor - 0.25) * 0.38);
    this.warpStreaks.forEach(line => {
      line.material.opacity = streakOpacity;
    });

    if (this.aerialFillLight) {
      let fillIntensity = 0;
      if (t >= 2.4 && t <= 6.5) {
        if (t < 2.9) fillIntensity = ((t - 2.4) / 0.5) * 1.45;
        else if (t > 5.5) fillIntensity = Math.max(0, (1 - (t - 5.5) / 1.0) * 1.45);
        else fillIntensity = 1.45;
      }
      this.aerialFillLight.intensity = fillIntensity;
      this.aerialFillLight.position.copy(camera.position).multiplyScalar(1.05);
    }

    let laserStrength = 0;
    if (t >= 1.65 && t <= 3.9) {
      if (t < 2.05) laserStrength = (t - 1.65) / 0.4;
      else if (t > 3.0) laserStrength = Math.max(0, 1 - (t - 3.0) / 0.9);
      else laserStrength = 1.0;
    }

    const gediSat = this.globeApp.gediSatellite;
    if (gediSat && laserStrength > 0.01) {
      const gediPos = gediSat.group.position;
      this.gediBeams.forEach(b => {
        const hitPos = amazonWorld.clone().add(new THREE.Vector3(b.offsetX, 0, b.offsetZ));
        const dir = hitPos.clone().sub(gediPos).normalize();

        const attr = b.line.geometry.attributes.position;
        attr.setXYZ(0, gediPos.x, gediPos.y, gediPos.z);
        attr.setXYZ(1, hitPos.x, hitPos.y, hitPos.z);
        attr.needsUpdate = true;
        b.lineMat.opacity = laserStrength * 0.45;

        const pDown = (t * 2.2 + b.phase) % 1.0;
        b.downPulse.position.lerpVectors(gediPos, hitPos, pDown);
        b.downPulse.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        b.downMat.opacity = laserStrength * Math.sin(pDown * Math.PI) * 0.95;

        const pUp = (t * 2.2 + b.phase + 0.5) % 1.0;
        b.upPulse.position.lerpVectors(hitPos, gediPos, pUp);
        b.upPulse.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().negate());
        b.upMat.opacity = laserStrength * (1 - pUp) * 0.85;
      });
    } else {
      this.gediBeams.forEach(b => {
        b.lineMat.opacity = 0;
        b.downMat.opacity = 0;
        b.upMat.opacity = 0;
      });
    }

    let forestOpacity = 0;
    if (t >= 2.0 && t <= 8.3) {
      if (t < 2.7) forestOpacity = (t - 2.0) / 0.7;
      else if (t > 7.1) forestOpacity = Math.max(0, 1 - (t - 7.1) / 1.2);
      else forestOpacity = 1.0;
    }

    this.forestMaterials.forEach(m => { m.opacity = forestOpacity * 0.95; });
    this.gediDots.forEach(d => {
      const pulse = 1 + Math.sin(t * 6 + d.phase) * 0.16;
      d.ring.scale.setScalar(pulse);
      d.ringMat.opacity = forestOpacity * 0.9;
      d.dotMat.opacity = forestOpacity * 0.95;
    });

    let s2Opacity = 0;
    if (t >= 3.0 && t <= 7.4) {
      if (t < 3.5) s2Opacity = (t - 3.0) / 0.5;
      else if (t > 6.5) s2Opacity = Math.max(0, 1 - (t - 6.5) / 0.9);
      else s2Opacity = 1.0;
    }
    this.sentinelGrids.forEach(g => {
      g.mat.opacity = s2Opacity * 0.34;
    });

    const drawProgress = t < 2.75 ? 0 : Math.min(1, (t - 2.75) / 3.0);
    const arcAlpha = t < 2.75 ? 0 : (t > 7.9 ? Math.max(0, 1 - (t - 7.9) / 1.3) : 1.0);

    this.networkArcs.forEach((arcObj, idx) => {
      const segStart = idx * 0.23;
      const segFrac = Math.max(0, Math.min(1, (drawProgress - segStart) / 0.3));
      const count = Math.floor(segFrac * arcObj.totalPoints);
      arcObj.line.geometry.setDrawRange(0, count);
      arcObj.mat.opacity = arcAlpha * 0.85;

      const trav = this.arcTravelers[idx];
      if (trav && segFrac > 0.15) {
        const u = (t * 0.85 + trav.phase) % 1.0;
        trav.mesh.position.copy(trav.curve.getPointAt(u));
        trav.mat.opacity = arcAlpha * 0.95;
      } else if (trav) {
        trav.mat.opacity = 0;
      }
    });
  }

  skip() {
    if (this.completed || this.skipping) return;
    this.skipping = true;
    this.elapsed = Math.max(this.elapsed, 7.7);
  }

  cleanupIntroObjects() {
    if (this.introWorldGroup && this.introWorldGroup.parent) {
      this.introWorldGroup.parent.remove(this.introWorldGroup);
    }
    if (this.globeSurfaceGroup && this.globeSurfaceGroup.parent) {
      this.globeSurfaceGroup.parent.remove(this.globeSurfaceGroup);
    }
  }
}
