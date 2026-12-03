
import './style.css';
import * as THREE from 'three';

// ==========================================
// GAME COLOR PALETTE
// ==========================================

const colors = {
    wall: 0x382214,
    Table: 0x472613,
    
    wood: 0xB96A43,
    woodDark: 0x56372F,

    board: 0x238B70,
    boardDark: 0x14564B,

    brass: 0xF2C14E,
    gold: 0xFFD166,

    darkgrey: 0x4D4D4D,
    lightgrey: 0xB0B0B0,

    cream: 0xF4E6C8,
    dark: 0x25324A,

    metal: 0xA8B7B0,
    black: 0x303746,

    mat: 0x29455B,
    
};

// ==========================================
// WORLD
// ==========================================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xa1a1a1);

// Load city background image
const textureLoader = new THREE.TextureLoader();
const cityTexture = textureLoader.load('/city-background.jpg');
cityTexture.magFilter = THREE.NearestFilter;
cityTexture.minFilter = THREE.NearestFilter;

// Floor
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(35, 20),
    new THREE.MeshStandardMaterial({ color: 0x7A5D4C })
);

floor.rotation.x = -Math.PI / 2;
floor.position.y = -7 ;
scene.add(floor);

// Right Side Wall [Window Wall]
createBox(30, 7, 0.1, colors.wall, 0, -3.5, -5.5);
createBox(5, 10, 0.1, colors.wall, 5.5, 5, -5.5);
createBox(5, 10, 0.1, colors.wall, -7.5, 5, -5.5);

// Left Side Wall [TV Wall]
createBox(0.1, 10, 30, colors.wall, -7.5, 5, 9.5);

// City background behind window
const cityGeometry = new THREE.PlaneGeometry(11.5, 7.25);

const cityMaterial = new THREE.MeshBasicMaterial({
    map: cityTexture
});

const cityWindow = new THREE.Mesh(
    cityGeometry,
    cityMaterial
);

cityWindow.position.set(-1.25, 3, -6);
scene.add(cityWindow);

// ==========================================
// ISOMETRIC CAMERA
// ==========================================

const camera = new THREE.OrthographicCamera(
    -7, 7, 6, -6, 0.2, 100);


camera.position.set(7, 7, 7);
camera.lookAt(1, 2, 3);

// ==========================================
// RENDERER
// ==========================================

const renderer = new THREE.WebGLRenderer({
    antialias: false
});

const pixelScale = 2;

function resizeGame() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const aspect = width / height;

    camera.left = -7 * aspect;
    camera.right = 7 * aspect;
    camera.top = 6;
    camera.bottom = -6;
    camera.updateProjectionMatrix();

    renderer.setSize(
        Math.max(1, Math.floor(width / pixelScale)),
        Math.max(1, Math.floor(height / pixelScale)),
        false
    );
}

renderer.domElement.id = 'game-screen';

document.querySelector('#app').appendChild(renderer.domElement);

resizeGame();

window.addEventListener('resize', resizeGame);

// ==========================================
// HELPER FOR 3D BOXES
// ==========================================

function createBox(width, height, depth, color, x, y, z) {

    const geometry = new THREE.BoxGeometry(
        width,
        height,
        depth
    );

    const material = new THREE.MeshStandardMaterial({
        color: color
    });

    const object = new THREE.Mesh(geometry, material);

    object.position.set(x, y, z);

    scene.add(object);

    return object;
}

// ==========================================
// WORKSTATION
// ==========================================

// Workbench platform
createBox(14, 0.4, 7.8, colors.Table, 0, 0.05, 0);

// Workbench legs
createBox(0.6, 7, 0.6, colors.Table, -6.35, -3.4, -2.75);
createBox(0.6, 7, 0.6, colors.Table, 6.35, -3.4, -2.75);
createBox(0.6, 7, 0.6, colors.Table, -6.35, -3.4, 2.75);
createBox(0.6, 7, 0.6, colors.Table, 6.35, -3.4, 2.75);

// Electronics work mat
createBox(7.8, 0.08, 5.2, colors.mat, 0, 0.25, 0);
    //Thick Outline on the mat
        createBox(0.1, 0.08, 4.7, colors.lightgrey, -3.67, 0.26, 0);
        createBox(7.5, 0.08, 0.1, colors.lightgrey, 0, 0.28, -2.38);
        createBox(7.5, 0.04, 0.1, colors.lightgrey, 0, 0.28, 2.38);
        createBox(0.1, 0.08, 4.7, colors.lightgrey, 3.67, 0.28, 0);


// ==========================================
// COMPUTER CASE
// ==========================================

createBox(0.2, 4.5, 5, colors.darkgrey, -6.35, 2.25, 0);
createBox(1.5, 0.2, 4.75, colors.darkgrey, -5.55, 0.2, 0);
createBox(1.5, 4.5, 0.2, colors.darkgrey, -5.55, 2.25, -2.35);
createBox(1.5, 4.5, 0.2, colors.darkgrey, -5.55, 2.25, 2.4);
createBox(1.5, 0.2, 4.75, colors.darkgrey, -5.55, 4.4, 0);

// ==========================================
// MOTHERBOARD
// ==========================================

const motherboard = new THREE.Group();

scene.add(motherboard);

const board = new THREE.Mesh(
    new THREE.BoxGeometry(4, 0.18, 2.8),
    new THREE.MeshStandardMaterial({ color: 0x397b70 })
);

board.position.y = 0.35;
motherboard.add(board);

// Chipset
const motherboardDetail = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.05, 1.0),
    new THREE.MeshStandardMaterial({ color: 0x285c58 })
);

motherboardDetail.position.set(1.1, 0.46, -0.7);
motherboard.add(motherboardDetail);

// Motherboard ports
createBox(1.5, 0.3, 0.75, 0x285c58, -1.25, 0.45, 1.05);

// ==========================================
// CPU SOCKET
// ==========================================

createBox(1, 0.12, 1, 0x4d4d4d, -0.7, 0.5, 0);

// CPU
const cpu = createBox(
    0.75, 0.125, 0.75,
    0xababab,
    -0.7, 0.75, 0
);

//===========================================
// RAM
//===========================================

// Ports
createBox(1.5, 0.1, 0.10, 0x6b6b6b, -0.65, 0.46, -1);
createBox(1.5, 0.1, 0.10, 0x6b6b6b, -0.65, 0.46, -0.9);
createBox(1.5, 0.1, 0.10, 0x6b6b6b, -0.65, 0.46, -0.8);
createBox(1.5, 0.1, 0.10, 0x6b6b6b, -0.65, 0.46, -0.7);

// Ram Stickz
createBox(1.45, 0.46, 0.05, 0xababab, -0.65, 0.46, -1);
createBox(1.45, 0.46, 0.05, 0xababab, -0.65, 0.46, -0.8);

// ==========================================
// GRAPHICS CARD
// ==========================================

const gpu = createBox(
    2.1, 0.25, 0.7,
    0x34394f,
    5.35, 0.7, 0.95
);

// GPU fan details
function createFan(x, z) {

    const fan = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.05, 8),
        new THREE.MeshStandardMaterial({ color: 0xababab })
    );

    fan.position.set(x, 0.82, z);

    scene.add(fan);
}

createFan(5.35, 0.95);
createFan(4.65, 0.95);
createFan(6.05, 0.95);

// GPU Port
createBox(0.15, 0.3, 1.3, 0x285c58, 0.25, 0.35, 0.55);

// ==========================================
// LIGHTING
// ==========================================

const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.5
);

scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(
    0xffffff,
    2
);

directionalLight.position.set(5, 10, 5);
scene.add(directionalLight);

// ==========================================
// ANIMATE THE CPU
// ==========================================

const clock = new THREE.Clock();

function animate() {

    const elapsedTime = clock.getElapsedTime();

    // Give the CPU a playful floating motion
    cpu.position.y = 0.75 + Math.sin(elapsedTime * 3) * 0.08;

    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);
