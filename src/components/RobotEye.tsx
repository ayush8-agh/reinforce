import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface RobotEyeProps {
  isAwake: boolean;
  className?: string;
}

export default function RobotEye({ isAwake, className = '' }: RobotEyeProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene>();
  const rendererRef = useRef<THREE.WebGLRenderer>();
  const eyeRef = useRef<THREE.Mesh>();
  const pupilRef = useRef<THREE.Mesh>();
  const animationRef = useRef<number>();

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(200, 200);
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Eye geometry
    const eyeGeometry = new THREE.SphereGeometry(1.5, 32, 32);
    const eyeMaterial = new THREE.MeshBasicMaterial({
      color: 0x1a1a2e,
      transparent: true,
      opacity: 0.9,
    });
    const eye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    scene.add(eye);
    eyeRef.current = eye;

    // Pupil
    const pupilGeometry = new THREE.SphereGeometry(0.3, 16, 16);
    const pupilMaterial = new THREE.MeshBasicMaterial({
      color: 0x00d9ff,
      emissive: 0x00d9ff,
      emissiveIntensity: 0.5,
    });
    const pupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
    pupil.position.z = 1.4;
    scene.add(pupil);
    pupilRef.current = pupil;

    // Iris ring
    const irisGeometry = new THREE.RingGeometry(0.4, 0.8, 32);
    const irisMaterial = new THREE.MeshBasicMaterial({
      color: 0x00d9ff,
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide,
    });
    const iris = new THREE.Mesh(irisGeometry, irisMaterial);
    iris.position.z = 1.3;
    scene.add(iris);

    // Animation loop
    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);

      if (isAwake && pupilRef.current) {
        // Make pupil glow pulse
        const time = Date.now() * 0.003;
        pupilRef.current.material.emissiveIntensity = 0.3 + Math.sin(time) * 0.2;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Mouse tracking
    const handleMouseMove = (event: MouseEvent) => {
      if (!pupilRef.current || !isAwake) return;

      const rect = mountRef.current!.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) / 100;
      const y = -(event.clientY - rect.top - rect.height / 2) / 100;

      pupilRef.current.position.x = Math.max(-0.5, Math.min(0.5, x));
      pupilRef.current.position.y = Math.max(-0.5, Math.min(0.5, y));
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('mousemove', handleMouseMove);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [isAwake]);

  return (
    <div className={`${className} flex items-center justify-center`}>
      <div ref={mountRef} className="w-[200px] h-[200px]" />
    </div>
  );
}