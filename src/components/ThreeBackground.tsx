import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface ThreeBackgroundProps {
  mousePosition: { x: number; y: number };
}

const ThreeBackground: React.FC<ThreeBackgroundProps> = ({ mousePosition }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene>();
  const rendererRef = useRef<THREE.WebGLRenderer>();
  const cameraRef = useRef<THREE.PerspectiveCamera>();
  const neuronsRef = useRef<THREE.Group>();
  const particlesRef = useRef<THREE.Points>();

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);

    sceneRef.current = scene;
    rendererRef.current = renderer;
    cameraRef.current = camera;

    // Create neuron network
    const neuronsGroup = new THREE.Group();
    const neuronPositions: THREE.Vector3[] = [];
    
    // Create neurons (glowing spheres)
    for (let i = 0; i < 50; i++) {
      const geometry = new THREE.SphereGeometry(0.05, 16, 16);
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setHSL(0.6 + Math.random() * 0.2, 0.8, 0.6),
        transparent: true,
        opacity: 0.8
      });
      
      const neuron = new THREE.Mesh(geometry, material);
      const position = new THREE.Vector3(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10
      );
      
      neuron.position.copy(position);
      neuronPositions.push(position);
      neuronsGroup.add(neuron);

      // Add glow effect
      const glowGeometry = new THREE.SphereGeometry(0.15, 16, 16);
      const glowMaterial = new THREE.MeshBasicMaterial({
        color: material.color,
        transparent: true,
        opacity: 0.2
      });
      const glow = new THREE.Mesh(glowGeometry, glowMaterial);
      glow.position.copy(position);
      neuronsGroup.add(glow);
    }

    // Create synapses (connections)
    const synapseGeometry = new THREE.BufferGeometry();
    const synapsePositions: number[] = [];
    const synapseColors: number[] = [];

    for (let i = 0; i < neuronPositions.length; i++) {
      for (let j = i + 1; j < neuronPositions.length; j++) {
        const distance = neuronPositions[i].distanceTo(neuronPositions[j]);
        if (distance < 5 && Math.random() > 0.7) {
          synapsePositions.push(
            neuronPositions[i].x, neuronPositions[i].y, neuronPositions[i].z,
            neuronPositions[j].x, neuronPositions[j].y, neuronPositions[j].z
          );
          
          const color = new THREE.Color().setHSL(0.7, 0.8, 0.5);
          synapseColors.push(color.r, color.g, color.b, color.r, color.g, color.b);
        }
      }
    }

    synapseGeometry.setAttribute('position', new THREE.Float32BufferAttribute(synapsePositions, 3));
    synapseGeometry.setAttribute('color', new THREE.Float32BufferAttribute(synapseColors, 3));

    const synapseMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.6
    });

    const synapses = new THREE.LineSegments(synapseGeometry, synapseMaterial);
    neuronsGroup.add(synapses);

    scene.add(neuronsGroup);
    neuronsRef.current = neuronsGroup;

    // Create floating particles
    const particleCount = 1000;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 50;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 50;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 30;

      const color = new THREE.Color().setHSL(0.6 + Math.random() * 0.3, 0.7, 0.5);
      particleColors[i * 3] = color.r;
      particleColors[i * 3 + 1] = color.g;
      particleColors[i * 3 + 2] = color.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.8
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
    particlesRef.current = particles;

    camera.position.z = 10;

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      const time = Date.now() * 0.001;

      // Rotate neuron network
      if (neuronsRef.current) {
        neuronsRef.current.rotation.y = time * 0.1;
        neuronsRef.current.rotation.x = Math.sin(time * 0.05) * 0.1;
      }

      // Animate particles
      if (particlesRef.current) {
        particlesRef.current.rotation.y = time * 0.05;
        const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
        
        for (let i = 0; i < positions.length; i += 3) {
          positions[i + 1] += Math.sin(time + positions[i]) * 0.01;
        }
        
        particlesRef.current.geometry.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Mouse interaction
  useEffect(() => {
    if (cameraRef.current) {
      const targetX = (mousePosition.x - 0.5) * 2;
      const targetY = (mousePosition.y - 0.5) * 2;
      
      cameraRef.current.position.x += (targetX - cameraRef.current.position.x) * 0.05;
      cameraRef.current.position.y += (-targetY - cameraRef.current.position.y) * 0.05;
      cameraRef.current.lookAt(0, 0, 0);
    }
  }, [mousePosition]);

  return <div ref={mountRef} className="fixed inset-0 -z-10" />;
};

export default ThreeBackground;