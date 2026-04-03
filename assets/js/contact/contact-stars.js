document.addEventListener('DOMContentLoaded', function () {
  const canvas = document.getElementById('star-canvas');
  const section = document.querySelector('.contact-section');
  if (!canvas || !section || typeof THREE === 'undefined') return;

  function setRendererSize(renderer, camera) {
    const width = section.clientWidth;
    const height = section.clientHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 1, 1000);
  camera.position.z = 5;

  setRendererSize(renderer, camera);

  window.addEventListener('resize', function () {
    setRendererSize(renderer, camera);
  });

  const starGeometry = new THREE.BufferGeometry();
  const starCount = 10000;
  const positions = new Float32Array(starCount * 3);

  for (let i = 0; i < positions.length; i += 1) {
    positions[i] = (Math.random() - 0.5) * 1000;
  }

  starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const starMaterial = new THREE.PointsMaterial({ color: 0x888888, size: 0.7 });
  const stars = new THREE.Points(starGeometry, starMaterial);
  scene.add(stars);

  function animate() {
    window.requestAnimationFrame(animate);
    stars.rotation.y += 0.0002;
    renderer.render(scene, camera);
  }

  animate();
});
