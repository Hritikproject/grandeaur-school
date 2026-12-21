import React, { useEffect, useRef } from "react";
import campus from "../assets/campus.webp";
import students from "../assets/students.webp";
import sports from "../assets/sports.webp";
import lab from "../assets/lab.webp";
import primary from "../assets/primary.webp";
import stem from "../assets/stem.webp";
import music from "../assets/music.webp";

export function PhotoGlobe3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animationFrameId;
    let isDragging = false;
    let startX = 0;
    let rotationY = 0;
    let autoSpinSpeed = 0.005;

    // Load images
    const imageUrls = [campus, students, sports, lab, primary, stem, music, campus, students, sports];
    const images = imageUrls.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });

    // Generate spherical tile grid
    const latSteps = 4; // number of latitude bands
    const lonSteps = 6; // number of longitude columns per band
    const radius = 180;
    const tiles = [];

    for (let latIdx = 0; latIdx < latSteps; latIdx++) {
      const phi1 = (latIdx / latSteps) * Math.PI - Math.PI / 2;
      const phi2 = ((latIdx + 1) / latSteps) * Math.PI - Math.PI / 2;

      for (let lonIdx = 0; lonIdx < lonSteps; lonIdx++) {
        const theta1 = (lonIdx / lonSteps) * Math.PI * 2;
        const theta2 = ((lonIdx + 1) / lonSteps) * Math.PI * 2;

        const imgIndex = (latIdx * lonSteps + lonIdx) % images.length;

        tiles.push({
          phi1,
          phi2,
          theta1,
          theta2,
          img: images[imgIndex],
        });
      }
    }

    const handleMouseDown = (e) => {
      isDragging = true;
      startX = e.clientX;
    };

    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - startX;
      rotationY += deltaX * 0.008;
      startX = e.clientX;
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const handleTouchStart = (e) => {
      isDragging = true;
      startX = e.touches[0].clientX;
    };

    const handleTouchMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.touches[0].clientX - startX;
      rotationY += deltaX * 0.008;
      startX = e.touches[0].clientX;
    };

    const handleTouchEnd = () => {
      isDragging = false;
    };

    canvas.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    canvas.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchmove", handleTouchMove);
    window.addEventListener("touchend", handleTouchEnd);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!isDragging) {
        rotationY += autoSpinSpeed;
      }

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Sort tiles by average Z depth (painter's algorithm)
      const projectedTiles = tiles.map((tile) => {
        // Sample center of tile in spherical coords
        const midPhi = (tile.phi1 + tile.phi2) / 2;
        const midTheta = (tile.theta1 + tile.theta2) / 2 + rotationY;

        const x = radius * Math.cos(midPhi) * Math.sin(midTheta);
        const y = radius * Math.sin(midPhi);
        const z = radius * Math.cos(midPhi) * Math.cos(midTheta);

        return { ...tile, avgZ: z, x, y };
      });

      projectedTiles.sort((a, b) => a.avgZ - b.avgZ);

      // Draw shadow underneath globe
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(centerX, centerY + radius + 15, radius * 0.75, 20, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
      ctx.filter = "blur(12px)";
      ctx.fill();
      ctx.restore();

      // Render tiles
      projectedTiles.forEach((tile) => {
        const subSteps = 4;
        const dPhi = (tile.phi2 - tile.phi1) / subSteps;
        const dTheta = (tile.theta2 - tile.theta1) / subSteps;

        ctx.save();
        ctx.beginPath();

        // Build path for tile
        let first = true;
        const pts = [];

        for (let i = 0; i <= subSteps; i++) {
          const phi = tile.phi1 + i * dPhi;
          const theta = tile.theta1 + 0 * dTheta + rotationY;
          const px = centerX + radius * Math.cos(phi) * Math.sin(theta);
          const py = centerY + radius * Math.sin(phi);
          const pz = radius * Math.cos(phi) * Math.cos(theta);
          pts.push({ px, py, pz });
        }
        for (let j = 1; j <= subSteps; j++) {
          const phi = tile.phi2;
          const theta = tile.theta1 + j * dTheta + rotationY;
          const px = centerX + radius * Math.cos(phi) * Math.sin(theta);
          const py = centerY + radius * Math.sin(phi);
          const pz = radius * Math.cos(phi) * Math.cos(theta);
          pts.push({ px, py, pz });
        }
        for (let i = subSteps - 1; i >= 0; i--) {
          const phi = tile.phi1 + i * dPhi;
          const theta = tile.theta2 + rotationY;
          const px = centerX + radius * Math.cos(phi) * Math.sin(theta);
          const py = centerY + radius * Math.sin(phi);
          const pz = radius * Math.cos(phi) * Math.cos(theta);
          pts.push({ px, py, pz });
        }

        // Only draw if facing forward (approximate based on avgZ or normal)
        if (tile.avgZ > -radius * 0.3) {
          ctx.beginPath();
          pts.forEach((pt, idx) => {
            if (idx === 0) ctx.moveTo(pt.px, pt.py);
            else ctx.lineTo(pt.px, pt.py);
          });
          ctx.closePath();

          ctx.clip();

          if (tile.img && tile.img.complete && tile.img.naturalWidth > 0) {
            // Compute bounding box for image mapping
            const minX = Math.min(...pts.map((p) => p.px));
            const maxX = Math.max(...pts.map((p) => p.px));
            const minY = Math.min(...pts.map((p) => p.py));
            const maxY = Math.max(...pts.map((p) => p.py));

            ctx.drawImage(tile.img, minX, minY, Math.max(10, maxX - minX), Math.max(10, maxY - minY));
          } else {
            ctx.fillStyle = "#074B36";
            ctx.fill();
          }

          // Lighting / depth shading
          const shade = Math.max(0.15, (tile.avgZ + radius) / (2 * radius));
          ctx.fillStyle = `rgba(0, 0, 0, ${1 - shade * 0.85})`;
          ctx.fill();

          // White separation grid lines
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
          ctx.stroke();
        }

        ctx.restore();
      });

      // Draw Red Orbital Ring wrapping around the globe
      ctx.save();
      ctx.beginPath();
      const ringRX = radius * 1.35;
      const ringRY = radius * 0.35;
      ctx.ellipse(centerX, centerY + 20, ringRX, ringRY, -0.15, 0, Math.PI * 2);
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#C8102E";
      ctx.shadowColor = "#C8102E";
      ctx.shadowBlur = 10;
      ctx.stroke();

      // Arrow on orbital ring
      const arrowX = centerX + ringRX * 0.92;
      const arrowY = centerY + 20 - ringRY * 0.55;
      ctx.beginPath();
      ctx.arc(arrowX, arrowY, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#C8102E";
      ctx.fill();

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      canvas.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  return (
    <div className="relative w-full flex items-center justify-center py-6">
      <canvas
        ref={canvasRef}
        width={500}
        height={500}
        className="w-full max-w-[480px] sm:max-w-[540px] h-auto cursor-grab active:cursor-grabbing select-none"
      />
    </div>
  );
}
