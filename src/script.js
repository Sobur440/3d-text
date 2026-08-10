import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { FontLoader } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";

//canvas
const canvas = document.querySelector("canvas.webgl");

//Scene
const scene = new THREE.Scene();

//Lights
const ambientLight = new THREE.AmbientLight("white", 0.3);
const directionalLight = new THREE.DirectionalLight("#FFC857", 3);
scene.add(ambientLight, directionalLight);
directionalLight.position.set(7, 5, 3);

//Sizes
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};

//Resize Handler
window.addEventListener("resize", () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();
  renderer.setSize(sizes.width, sizes.height);
});

//Camera
const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  1000,
);
scene.add(camera);
camera.position.z = 5;

//Controls
const control = new OrbitControls(camera, canvas);
control.enableDamping = true;

//Text
const textGroup = new THREE.Group();
const fontLoader = new FontLoader();
fontLoader.load("/fonts/helvetiker_regular.typeface.json", (font) => {
  const textGeometry = new TextGeometry("WebGL is a dope s#%t", {
    font: font,
    size: 0.5,
    depth: 0.2,
    curveSegments: 12,
  });
  const textMaterial = new THREE.MeshNormalMaterial();
  const text = new THREE.Mesh(textGeometry, textMaterial);
  textGeometry.center();
  textGroup.add(text);
});
scene.add(textGroup);

//boxes(Stars)
const starsCount = 1000;
const starsGeometry = new THREE.BoxGeometry(0.2, 0.2, 0.1);
const starsMaterial = new THREE.MeshStandardMaterial();
const starsArr = [];
const starsPosX = [];
const starsDirectionX = [];
const starsAmplitude = [];
const starsOffset = [];
for (let i = 0; i < starsCount; i++) {
  const stars = new THREE.Mesh(starsGeometry, starsMaterial);
  stars.position.x = (Math.random() - 0.5) * 100;
  stars.position.y = (Math.random() - 0.5) * 50;
  stars.position.z = (Math.random() - 0.5) * 50;
  starsArr[i] = stars;
  starsPosX[i] = stars.position.x;
  starsDirectionX[i] = Math.random() < 0.5 ? -1 : 1;
  starsAmplitude[i] = Math.random() * 3;
  starsOffset[i] = Math.random() * 5;
}
starsArr.forEach((star) => scene.add(star));

//Renderer
const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(sizes.width, sizes.height);

//Clock
const clock = new THREE.Clock();

//Animation Function
const tick = () => {
  //Elapsed Time
  const elapsedTime = clock.getElapsedTime();

  //animate 3d text
  textGroup.position.y = Math.sin(elapsedTime * 0.7) * 0.3;

  //Animate stars
  starsArr.forEach((star, index) => {
    star.rotation.z = elapsedTime;
    star.position.x =
      starsPosX[index] +
      Math.sin((elapsedTime + starsOffset[index]) * 0.5) *
        starsDirectionX[index] *
        starsAmplitude[index];
  });

  //Update control
  control.update();

  //Render
  renderer.render(scene, camera);

  requestAnimationFrame(tick);
};
tick();
