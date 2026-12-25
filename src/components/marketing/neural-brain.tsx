"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function NeuralBrain() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Generate Fibonacci sphere nodes shaped slightly like two brain hemispheres
    const nodeCount = 140;
    const positions: number[] = [];
    const points: THREE.Vector3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;

      let x = Math.cos(theta) * radiusAtY * 1.45;
      const z = Math.sin(theta) * radiusAtY * 1.65;
      const yScaled = y * 1.25;

      // Subtle cortical split along X = 0
      x += x >= 0 ? 0.12 : -0.12;

      positions.push(x, yScaled, z);
      points.push(new THREE.Vector3(x, yScaled, z));
    }

    const pointGeo = new THREE.BufferGeometry();
    pointGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    const pointMat = new THREE.PointsMaterial({
      color: 0xa78bfa,
      size: 0.095,
      transparent: true,
      opacity: 0.92,
    });
    group.add(new THREE.Points(pointGeo, pointMat));

    // Synaptic connections between nearby nodes
    const linePositions: number[] = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        if (points[i].distanceTo(points[j]) < 0.88) {
          linePositions.push(
            points[i].x, points[i].y, points[i].z,
            points[j].x, points[j].y, points[j].z,
          );
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x7c3aed,
      transparent: true,
      opacity: 0.28,
    });
    group.add(new THREE.LineSegments(lineGeo, lineMat));

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.45;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.35;
    };

    const onResize = () => {
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("resize", onResize);

    const animate = () => {
      if (!prefersReduced) {
        group.rotation.y += 0.0028;
        group.rotation.x += (targetY - group.rotation.x) * 0.04;
        group.rotation.z += (targetX * 0.25 - group.rotation.z) * 0.04;
      }
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      pointGeo.dispose();
      pointMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="h-[340px] w-full sm:h-[420px]"
    />
  );
}