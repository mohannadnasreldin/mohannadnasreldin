import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Hero backdrop: a sparse 3D network — nodes joined to their nearest
 * neighbours, drifting slowly. It reads as "systems", which is the work
 * (airline ops, fintech flows) rather than the usual torus-knot decoration,
 * and it stays airy so the portrait and headline keep their edges.
 *
 * Two draw calls, no lights, no textures. DPR capped at 1, paused off-screen
 * and on hidden tabs, theme colours read from the CSS custom properties.
 */

const NODE_COUNT = 44;
const LINK_DISTANCE = 1.18;
const MAX_LINKS = 132;

const readVar = (name, fallback) => {
  if (typeof window === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  return value || fallback;
};

/** Fibonacci shell keeps the spread even and stable between reloads. */
const buildNodes = () => {
  const nodes = [];
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < NODE_COUNT; i += 1) {
    const y = 1 - (i / (NODE_COUNT - 1)) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const shell = 1.2 + (((i * 37) % 97) / 97) * 1.05;

    nodes.push(
      new THREE.Vector3(
        Math.cos(theta) * ring * shell * 1.08,
        y * shell * 0.82,
        Math.sin(theta) * ring * shell * 0.72
      )
    );
  }

  return nodes;
};

/** Soft round sprite so points read as lights, not untextured squares. */
const makeDotTexture = () => {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  const gradient = context.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.4, "rgba(255,255,255,0.9)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
};

const HeroScene3D = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: "high-performance",
      stencil: false,
      depth: false,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1));
    renderer.setSize(mount.clientWidth, mount.clientHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      mount.clientWidth / Math.max(mount.clientHeight, 1),
      0.1,
      40
    );
    camera.position.set(0, 0.1, 5);
    camera.lookAt(0.55, 0, 0);

    const group = new THREE.Group();
    group.position.set(1.35, 0.05, 0);
    group.scale.set(0.82, 0.76, 0.8);
    scene.add(group);

    const dotTexture = makeDotTexture();

    const nodes = buildNodes();

    // Nodes: brighter the closer they sit, so the form has depth without fog.
    const nodePositions = new Float32Array(nodes.length * 3);
    const nodeColours = new Float32Array(nodes.length * 3);
    nodes.forEach((node, index) => {
      nodePositions[index * 3] = node.x;
      nodePositions[index * 3 + 1] = node.y;
      nodePositions[index * 3 + 2] = node.z;
      const depth = THREE.MathUtils.clamp((node.z + 2.4) / 4.8, 0, 1);
      const brightness = 0.3 + depth * 0.7;
      nodeColours[index * 3] = brightness;
      nodeColours[index * 3 + 1] = brightness;
      nodeColours[index * 3 + 2] = brightness;
    });

    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(nodePositions, 3)
    );
    nodeGeometry.setAttribute("color", new THREE.BufferAttribute(nodeColours, 3));

    const nodeMaterial = new THREE.PointsMaterial({
      color: readVar("--color-accent-soft", "#7dd8f7"),
      size: 0.075,
      map: dotTexture,
      alphaTest: 0.02,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.95,
      vertexColors: true,
      depthWrite: false,
    });
    const points = new THREE.Points(nodeGeometry, nodeMaterial);
    group.add(points);

    // A handful of hubs give the mesh focal points instead of uniform noise.
    const hubGeometry = new THREE.BufferGeometry();
    const hubPositions = new Float32Array(
      Math.ceil(nodes.length / 6) * 3
    );
    let hubIndex = 0;
    for (let i = 0; i < nodes.length; i += 6) {
      hubPositions.set([nodes[i].x, nodes[i].y, nodes[i].z], hubIndex * 3);
      hubIndex += 1;
    }
    hubGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(hubPositions, 3)
    );
    const hubMaterial = new THREE.PointsMaterial({
      color: readVar("--color-accent", "#4fc3f0"),
      size: 0.14,
      map: dotTexture,
      alphaTest: 0.02,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });
    const hubs = new THREE.Points(hubGeometry, hubMaterial);
    group.add(hubs);

    // Links: shortest pairs only, so the mesh stays readable and cheap.
    const pairs = [];
    for (let a = 0; a < nodes.length; a += 1) {
      for (let b = a + 1; b < nodes.length; b += 1) {
        const distance = nodes[a].distanceTo(nodes[b]);
        if (distance < LINK_DISTANCE) pairs.push({ distance, a, b });
      }
    }
    pairs.sort((left, right) => left.distance - right.distance);
    const links = pairs.slice(0, MAX_LINKS);

    const linkPositions = new Float32Array(links.length * 6);
    links.forEach((link, index) => {
      const from = nodes[link.a];
      const to = nodes[link.b];
      linkPositions.set([from.x, from.y, from.z], index * 6);
      linkPositions.set([to.x, to.y, to.z], index * 6 + 3);
    });

    const linkGeometry = new THREE.BufferGeometry();
    linkGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(linkPositions, 3)
    );

    const linkMaterial = new THREE.LineBasicMaterial({
      color: readVar("--color-accent", "#4fc3f0"),
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    const lines = new THREE.LineSegments(linkGeometry, linkMaterial);
    group.add(lines);

    // Theme + direction swaps: the renderer survives toggling both.
    const applyTheme = () => {
      nodeMaterial.color.set(readVar("--color-accent-soft", "#7dd8f7"));
      hubMaterial.color.set(readVar("--color-accent", "#4fc3f0"));
      linkMaterial.color.set(readVar("--color-accent", "#4fc3f0"));
      linkMaterial.opacity = document.documentElement.classList.contains("light")
        ? 0.34
        : 0.28;
      nodeMaterial.needsUpdate = true;
      hubMaterial.needsUpdate = true;
    };

    // The copy column and portrait swap sides in RTL; the mesh follows them.
    const applyDirection = () => {
      const rtl = document.documentElement.dir === "rtl";
      group.position.x = rtl ? -1.35 : 1.35;
      camera.lookAt(rtl ? -0.55 : 0.55, 0, 0);
    };

    applyTheme();
    applyDirection();

    const documentObserver =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(() => {
            applyTheme();
            applyDirection();
          })
        : null;
    documentObserver?.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "dir"],
    });

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    const onPointer = (event) => {
      target.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    if (!reduce) {
      window.addEventListener("pointermove", onPointer, { passive: true });
    }

    let raf = 0;
    let visible = true;
    const clock = new THREE.Clock();

    const render = () => {
      if (!visible || document.hidden) {
        raf = 0;
        return;
      }

      if (!reduce) {
        const time = clock.getElapsedTime();
        current.x += (target.x - current.x) * 0.045;
        current.y += (target.y - current.y) * 0.045;

        group.rotation.y = time * 0.05 + current.x * 0.22;
        group.rotation.x = Math.sin(time * 0.16) * 0.07 + current.y * 0.12;
        group.position.y = 0.05 + Math.sin(time * 0.35) * 0.05;
      }

      renderer.render(scene, camera);
      raf = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (document.hidden || !visible || raf) return;
      clock.getDelta();
      raf = requestAnimationFrame(render);
    };

    const stopLoop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    startLoop();

    const onResize = () => {
      const width = mount.clientWidth;
      const height = Math.max(mount.clientHeight, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              visible = Boolean(entry?.isIntersecting);
              if (visible) startLoop();
              else stopLoop();
            },
            { threshold: 0.08 }
          )
        : null;
    io?.observe(mount);

    return () => {
      stopLoop();
      io?.disconnect();
      documentObserver?.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      hubGeometry.dispose();
      hubMaterial.dispose();
      linkGeometry.dispose();
      linkMaterial.dispose();
      dotTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 z-0" aria-hidden="true" />;
};

export default HeroScene3D;
