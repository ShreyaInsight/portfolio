document.addEventListener('DOMContentLoaded', function() {
  const canvas = document.getElementById('star-canvas');
  const section = document.querySelector('.contact-section');
  if (!canvas || !section) return;

  function setRendererSize(renderer, camera) {
    const width = section.clientWidth;
    const height = section.clientHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  setRendererSize(renderer, { aspect: 1, updateProjectionMatrix: () => {} });

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 1, 1000);
  camera.position.z = 5;

  setRendererSize(renderer, camera);

  window.addEventListener('resize', () => {
    setRendererSize(renderer, camera);
  });

  // Create stars
  const starGeo = new THREE.BufferGeometry();
  const starCount = 10000;
  const posArray = new Float32Array(starCount * 3);

  for (let i = 0; i < starCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 1000;
  }

  starGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

  const starMaterial = new THREE.PointsMaterial({ color: 0x888888, size: 0.7 });
  const stars = new THREE.Points(starGeo, starMaterial);
  scene.add(stars);

  // Animation loop
  function animate() {
    requestAnimationFrame(animate);
    stars.rotation.y += 0.0002; // Slow rotation
    renderer.render(scene, camera);
  }

  animate();
});
