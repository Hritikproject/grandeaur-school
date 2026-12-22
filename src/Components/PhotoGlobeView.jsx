import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Import local assets
import campus from '../assets/campus.webp';
import students from '../assets/students.webp';
import sports from '../assets/sports.webp';
import lab from '../assets/lab.webp';
import principal from '../assets/principal.webp';
import preprimary from '../assets/preprimary.webp';
import middle from '../assets/middle.webp';
import senior from '../assets/senior.webp';
import stem from '../assets/stem.webp';
import community from '../assets/community.webp';

const defaultImages = [
  campus, students, sports, lab, principal,
  preprimary, middle, senior, stem, community
];

export function PhotoGlobeView({
  images = defaultImages,
  columns = 8,
  rows = 5,
  rotationDuration = 24,
  rotationDirection = 'left',
  axisTilt = 12,
  autoRotate = true,
  draggable = true,
  touchEnabled = true,
  inertia = true,
  pauseOnHover = false,
  gridColor = '#FFFFFF',
  gridWidth = 8,
  orbitArrow = false,
  orbitColor = '#E60012',
  orbitTilt = 20,
  floating = true,
  shadow = true
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let scene, camera, renderer, globeMesh, orbitGroup, shadowMesh;
    let animationFrameId;
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let rotationVelocity = { x: 0, y: rotationDirection === 'left' ? 0.005 : -0.005 };
    let targetVelocityY = rotationDirection === 'left' ? 0.005 : -0.005;
    let isHovered = false;

    const width = container.clientWidth || 450;
    const height = container.clientHeight || 450;

    // 1. Scene setup
    scene = new THREE.Scene();

    // 2. Camera setup
    camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 1000);
    camera.position.set(0, 0, 9);

    // 3. Renderer setup
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(5, 5, 7);
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0xffe6e6, 0.6);
    fillLight.position.set(-5, -3, -5);
    scene.add(fillLight);

    // 5. Generate Equirectangular Photo Collage Texture (Ultra high resolution 8K for extreme clarity)
    const canvas = document.createElement('canvas');
    const texWidth = 8192;
    const texHeight = 4096;
    canvas.width = texWidth;
    canvas.height = texHeight;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const totalCells = columns * rows;
    const cellWidth = texWidth / columns;
    const cellHeight = texHeight / rows;

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.generateMipmaps = true;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    if (renderer) {
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    }

    // Load images and draw collage
    let loadedCount = 0;
    const imgElements = images.map(src => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        loadedCount++;
        if (loadedCount === images.length || loadedCount >= 1) {
          drawCollage();
        }
      };
      img.onerror = () => {
        loadedCount++;
        drawCollage();
      };
      img.src = src;
      return img;
    });

    function drawCollage() {
      ctx.fillStyle = '#f8f5f0';
      ctx.fillRect(0, 0, texWidth, texHeight);

      for (let i = 0; i < totalCells; i++) {
        const col = i % columns;
        const row = Math.floor(i / columns);
        const x = col * cellWidth;
        const y = row * cellHeight;

        const imgIndex = i % imgElements.length;
        const img = imgElements[imgIndex];

        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, cellWidth, cellHeight);
        ctx.clip();

        if (img && img.complete && img.naturalWidth > 0) {
          const imgAspect = img.naturalWidth / img.naturalHeight;
          const cellAspect = cellWidth / cellHeight;
          let drawW = cellWidth;
          let drawH = cellHeight;
          let drawX = x;
          let drawY = y;

          if (imgAspect > cellAspect) {
            drawW = cellHeight * imgAspect;
            drawX = x - (drawW - cellWidth) / 2;
          } else {
            drawH = cellWidth / imgAspect;
            drawY = y - (drawH - cellHeight) / 2;
          }
          ctx.drawImage(img, drawX, drawY, drawW, drawH);
        } else {
          ctx.fillStyle = '#eae3d9';
          ctx.fillRect(x, y, cellWidth, cellHeight);
        }

        ctx.restore();

        // White grid borders (clean & crisp)
        ctx.strokeStyle = gridColor;
        ctx.lineWidth = gridWidth * 2; // scaled for 8K texture
        ctx.strokeRect(x, y, cellWidth, cellHeight);
      }

      texture.needsUpdate = true;
    }

    drawCollage();

    // 6. Globe Mesh
    const sphereRadius = 2.2;
    const geometry = new THREE.SphereGeometry(sphereRadius, 128, 96);
    const material = new THREE.MeshStandardMaterial({
      map: texture,
      metalness: 0.02,
      roughness: 0.75,
    });

    const globeGroup = new THREE.Group();
    globeMesh = new THREE.Mesh(geometry, material);
    globeMesh.rotation.z = THREE.MathUtils.degToRad(axisTilt);
    globeGroup.add(globeMesh);
    scene.add(globeGroup);

    // 7. Red Orbital Arrow (Matching reference image exact ring tilt & shape)
    if (orbitArrow) {
      orbitGroup = new THREE.Group();
      const orbitRadius = sphereRadius * 1.32;
      const tubeRadius = 0.03;
      const torusGeo = new THREE.TorusGeometry(orbitRadius, tubeRadius, 48, 250);
      const orbitMat = new THREE.MeshStandardMaterial({
        color: orbitColor,
        emissive: 0x990000,
        emissiveIntensity: 0.6,
        roughness: 0.25,
        metalness: 0.7,
      });

      const torusMesh = new THREE.Mesh(torusGeo, orbitMat);
      orbitGroup.add(torusMesh);

      // Arrowhead cone at the right/front edge of orbit matching reference image
      const coneGeo = new THREE.ConeGeometry(0.14, 0.35, 16);
      const coneMat = new THREE.MeshStandardMaterial({
        color: orbitColor,
        emissive: 0xff2222,
        emissiveIntensity: 0.9,
      });
      const arrowhead = new THREE.Mesh(coneGeo, coneMat);
      arrowhead.position.set(orbitRadius * 0.95, 0.1, 0.2);
      arrowhead.rotation.z = -Math.PI / 1.8;
      arrowhead.rotation.x = Math.PI / 4;
      orbitGroup.add(arrowhead);

      // Exact tilt angles matching reference image 197.png
      orbitGroup.rotation.x = THREE.MathUtils.degToRad(32);
      orbitGroup.rotation.y = THREE.MathUtils.degToRad(-28);
      orbitGroup.rotation.z = THREE.MathUtils.degToRad(18);
      scene.add(orbitGroup);
    }

    // 8. Floating Shadow (Refined elliptical soft shadow matching reference)
    if (shadow) {
      const shadowCanvas = document.createElement('canvas');
      shadowCanvas.width = 512;
      shadowCanvas.height = 256;
      const sCtx = shadowCanvas.getContext('2d');
      const gradient = sCtx.createRadialGradient(256, 128, 5, 256, 128, 220);
      gradient.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
      gradient.addColorStop(0.4, 'rgba(0, 0, 0, 0.25)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      sCtx.fillStyle = gradient;
      sCtx.fillRect(0, 0, 512, 256);

      const shadowTex = new THREE.CanvasTexture(shadowCanvas);
      const planeGeo = new THREE.PlaneGeometry(4.2, 1.8);
      const planeMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      });
      shadowMesh = new THREE.Mesh(planeGeo, planeMat);
      shadowMesh.rotation.x = -Math.PI / 2;
      shadowMesh.position.set(0, -2.35, 0);
      scene.add(shadowMesh);
    }

    // 9. Interaction Handlers
    let clock = new THREE.Clock();

    const onMouseDown = (e) => {
      if (!draggable) return;
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      globeMesh.rotation.y += deltaX * 0.005;
      globeMesh.rotation.x += deltaY * 0.005;

      rotationVelocity.y = deltaX * 0.005;
      rotationVelocity.x = deltaY * 0.005;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onTouchStart = (e) => {
      if (!touchEnabled || e.touches.length === 0) return;
      isDragging = true;
      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const onTouchMove = (e) => {
      if (!isDragging || !touchEnabled || e.touches.length === 0) return;
      const deltaX = e.touches[0].clientX - previousMousePosition.x;
      const deltaY = e.touches[0].clientY - previousMousePosition.y;

      globeMesh.rotation.y += deltaX * 0.005;
      globeMesh.rotation.x += deltaY * 0.005;

      rotationVelocity.y = deltaX * 0.005;
      rotationVelocity.x = deltaY * 0.005;

      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const onTouchEnd = () => {
      isDragging = false;
    };

    const domElem = renderer.domElement;
    domElem.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    domElem.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    if (pauseOnHover) {
      domElem.addEventListener('mouseenter', () => { isHovered = true; });
      domElem.addEventListener('mouseleave', () => { isHovered = false; });
    }

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 450;
      const h = container.clientHeight || 450;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 10. Animation Loop
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      if (autoRotate && !isDragging && (!pauseOnHover || !isHovered)) {
        const baseSpeed = rotationDirection === 'left' ? 0.004 : -0.004;
        globeMesh.rotation.y += baseSpeed;
      } else if (inertia && !isDragging) {
        globeMesh.rotation.y += rotationVelocity.y;
        globeMesh.rotation.x += rotationVelocity.x;
        rotationVelocity.y *= 0.95;
        rotationVelocity.x *= 0.95;
      }

      // Optional floating oscillation
      if (floating && shadowMesh) {
        globeGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.06;
        shadowMesh.scale.setScalar(1 + Math.sin(elapsedTime * 1.5) * 0.04);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      domElem.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      domElem.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      texture.dispose();
    };
  }, []);

  return (
    <div className="relative w-full max-w-[500px] aspect-square mx-auto flex items-center justify-center">
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
    </div>
  );
}
