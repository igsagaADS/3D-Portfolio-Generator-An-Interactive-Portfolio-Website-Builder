import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Scene({ accent = '#a78bfa' }) {
  const host = useRef(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 6;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);
    const geometry = new THREE.IcosahedronGeometry(1.35, 2);
    const material = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(accent), metalness: 0.55, roughness: 0.22, transmission: 0.18, thickness: 1.2, transparent: true, opacity: 0.9, wireframe: false });
    const orb = new THREE.Mesh(geometry, material);
    group.add(orb);
    const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.52, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(accent), wireframe: true, transparent: true, opacity: 0.2 }));
    group.add(wire);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.012, 8, 120), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.38 }));
    ring.rotation.x = 1.12; ring.rotation.y = 0.3; group.add(ring);
    scene.add(new THREE.AmbientLight(0xffffff, 1.5));
    const light = new THREE.PointLight(new THREE.Color(accent), 22); light.position.set(3, 3, 4); scene.add(light);
    const starGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(450 * 3);
    for (let i = 0; i < positions.length; i += 3) { positions[i] = (Math.random() - .5) * 13; positions[i+1] = (Math.random() - .5) * 9; positions[i+2] = (Math.random() - .5) * 5 - 2; }
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.018, transparent: true, opacity: .65 })); scene.add(stars);
    let frame;
    const resize = () => { const w = el.clientWidth, h = el.clientHeight; camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h); };
    const observer = new ResizeObserver(resize); observer.observe(el);
    const animate = () => { frame = requestAnimationFrame(animate); group.rotation.y += 0.0025; group.rotation.x = Math.sin(Date.now() * 0.00035) * 0.12; ring.rotation.z += 0.0018; stars.rotation.y -= 0.00015; renderer.render(scene, camera); };
    animate();
    return () => { cancelAnimationFrame(frame); observer.disconnect(); geometry.dispose(); material.dispose(); renderer.dispose(); if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement); };
  }, [accent]);
  return <div className="scene" ref={host} aria-label="Animated 3D abstract orb" />;
}
