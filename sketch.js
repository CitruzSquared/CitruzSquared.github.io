const icosphere_obj = `
v 0.000000000 0.000000000 1.000000000
v 0.894427191 0.000000000 0.447213595
v 0.276393202 0.850650808 0.447213595
v -0.723606798 0.525731112 0.447213595
v -0.723606798 -0.525731112 0.447213595
v 0.276393202 -0.850650808 0.447213595
v 0.723606798 0.525731112 -0.447213595
v -0.276393202 0.850650808 -0.447213595
v -0.894427191 0.000000000 -0.447213595
v -0.276393202 -0.850650808 -0.447213595
v 0.723606798 -0.525731112 -0.447213595
v 0.000000000 0.000000000 -1.000000000
v 0.525731112 0.000000000 0.850650808
v 0.688190960 0.500000000 0.525731112
v 0.162459848 0.500000000 0.850650808
v 0.951056516 0.309016994 0.000000000
v 0.587785252 0.809016994 0.000000000
v 0.262865556 0.809016994 -0.525731112
v 0.000000000 1.000000000 0.000000000
v -0.162459848 0.500000000 -0.850650808
v 0.425325404 0.309016994 -0.850650808
v -0.262865556 0.809016994 0.525731112
v -0.425325404 0.309016994 0.850650808
v -0.587785252 0.809016994 0.000000000
v -0.688190960 0.500000000 -0.525731112
v -0.951056516 0.309016994 0.000000000
v -0.525731112 0.000000000 -0.850650808
v -0.850650808 0.000000000 0.525731112
v -0.425325404 -0.309016994 0.850650808
v -0.951056516 -0.309016994 0.000000000
v -0.688190960 -0.500000000 -0.525731112
v -0.587785252 -0.809016994 0.000000000
v -0.162459848 -0.500000000 -0.850650808
v -0.262865556 -0.809016994 0.525731112
v 0.162459848 -0.500000000 0.850650808
v 0.000000000 -1.000000000 0.000000000
v 0.262865556 -0.809016994 -0.525731112
v 0.587785252 -0.809016994 0.000000000
v 0.425325404 -0.309016994 -0.850650808
v 0.688190960 -0.500000000 0.525731112
v 0.951056516 -0.309016994 0.000000000
v 0.850650808 0.000000000 -0.525731112

f 1 13 15
f 2 14 13
f 3 15 14
f 13 14 15
f 2 16 14
f 7 17 16
f 3 14 17
f 16 17 14
f 7 18 17
f 8 19 18
f 3 17 19
f 18 19 17
f 12 20 21
f 8 18 20
f 7 21 18
f 20 18 21
f 1 15 23
f 3 22 15
f 4 23 22
f 15 22 23
f 3 19 22
f 8 24 19
f 4 22 24
f 19 24 22
f 8 25 24
f 9 26 25
f 4 24 26
f 25 26 24
f 12 27 20
f 9 25 27
f 8 20 25
f 27 25 20
f 1 23 29
f 4 28 23
f 5 29 28
f 23 28 29
f 4 26 28
f 9 30 26
f 5 28 30
f 26 30 28
f 9 31 30
f 10 32 31
f 5 30 32
f 31 32 30
f 12 33 27
f 10 31 33
f 9 27 31
f 33 31 27
f 1 29 35
f 5 34 29
f 6 35 34
f 29 34 35
f 5 32 34
f 10 36 32
f 6 34 36
f 32 36 34
f 10 37 36
f 11 38 37
f 6 36 38
f 37 38 36
f 12 39 33
f 11 37 39
f 10 33 37
f 39 37 33
f 1 35 13
f 6 40 35
f 2 13 40
f 35 40 13
f 6 38 40
f 11 41 38
f 2 40 41
f 38 41 40
f 11 42 41
f 7 16 42
f 2 41 16
f 42 16 41
f 12 21 39
f 7 42 21
f 11 39 42
f 21 42 39
`;

const icosahedron_obj = `
v 0.000000000 0.000000000 1.000000000
v 0.894427191 0.000000000 0.447213595
v 0.276393202 0.850650808 0.447213595
v -0.723606798 0.525731112 0.447213595
v -0.723606798 -0.525731112 0.447213595
v 0.276393202 -0.850650808 0.447213595
v 0.723606798 0.525731112 -0.447213595
v -0.276393202 0.850650808 -0.447213595
v -0.894427191 0.000000000 -0.447213595
v -0.276393202 -0.850650808 -0.447213595
v 0.723606798 -0.525731112 -0.447213595
v 0.000000000 0.000000000 -1.000000000

f 1 2 3
f 2 7 3
f 7 8 3
f 12 8 7
f 1 3 4
f 3 8 4
f 8 9 4
f 12 9 8
f 1 4 5
f 4 9 5
f 9 10 5
f 12 10 9
f 1 5 6
f 5 10 6
f 10 11 6
f 12 11 10
f 1 6 2
f 6 11 2
f 11 7 2
f 12 7 11
`;

const vert = `
precision highp float;

attribute vec3 aPosition;
attribute vec2 aTexCoord;

uniform mat4 uModelViewMatrix;
uniform mat4 uProjectionMatrix;

varying vec2 vTexCoord;

void main() {
    vTexCoord = aTexCoord;

    gl_Position = uProjectionMatrix
                * uModelViewMatrix
                * vec4(aPosition, 1.0);
}
`;

const half_frag = `
precision highp float;
varying vec2 vTexCoord;
uniform sampler2D litTexture;
uniform sampler2D unlitTexture;
uniform vec2 resolution;
uniform float gridSize;
uniform float bigGridSize;
uniform float transition;

float random(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 uv = vTexCoord;
  vec2 pixelPos = uv * resolution;
  vec2 cellCenter = (floor(pixelPos / gridSize) + 0.5) * gridSize;

  vec2 bigCell = floor(pixelPos / bigGridSize / gridSize);
  float threshold = random(bigCell);
  if (threshold >= transition) {
    gl_FragColor = texture2D(litTexture, uv);
    return;
  }
  
  vec2 sampleUV = cellCenter / resolution;
  vec3 lit = texture2D(litTexture, sampleUV).rgb;
  vec3 unlit = texture2D(unlitTexture, sampleUV).rgb;

  float brightness = max (max (lit.x, lit.y), lit.z) * 0.7;

  float radius = max(brightness * gridSize, gridSize * 0.15);

  float dist = length(pixelPos - cellCenter);

  float mask = 1.0 - smoothstep(radius - 0.5, radius + 0.5, dist);

  gl_FragColor = vec4(unlit * mask, 1.0);
}
`;

const ascii_frag = `
precision highp float;

uniform sampler2D litTexture;
uniform sampler2D unlitTexture;
uniform sampler2D fontAtlas;

uniform vec2 resolution;
uniform vec2 cellSize;
uniform vec2 glyphSize;
uniform float numChars;

uniform float bigGridSize;
uniform float transition;
varying vec2 vTexCoord;

float random(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
    vec2 pixelPos = vTexCoord * resolution;
    vec2 cell = floor(pixelPos / cellSize);

    vec2 localUV = fract(pixelPos / cellSize);

    vec2 bigCell = floor(pixelPos / bigGridSize / glyphSize.x);
    float threshold = random(bigCell);
    if (threshold >= transition) {
      gl_FragColor = texture2D(litTexture, vTexCoord);
      return;
    }

    vec2 cellCenter = (cell + 0.5) * cellSize;
    cellCenter = min(cellCenter, resolution - 0.5);

    vec2 sampleUV = cellCenter / resolution;

    vec3 lit = texture2D(litTexture, sampleUV).rgb;
    vec3 unlit = texture2D(unlitTexture, sampleUV).rgb;

    float brightness = max (max (lit.x, lit.y), lit.z) * 1.4;

    brightness = max(brightness, 0.05);

    float charIndex = min( floor(brightness * numChars), numChars - 1.0);

    vec2 glyphPixel = floor(localUV * glyphSize);

    vec2 atlasPixel = vec2(charIndex * glyphSize.x + glyphPixel.x, glyphPixel.y);

    vec2 atlasSize = vec2(numChars * glyphSize.x, glyphSize.y);

    vec2 atlasUV = (atlasPixel + 0.5) / atlasSize;

    float mask = texture2D(fontAtlas, atlasUV).r;

    gl_FragColor = vec4(unlit * mask, 1.0);
}
`;

let canvas;
let canvasVisible = true;

function updateLoopState() {
    const shouldRun = canvasVisible && !document.hidden;

    if (shouldRun && !isLooping()) {
        loop();
    } else if (!shouldRun && isLooping()) {
        noLoop();
    }
}

const glyphWidth = 8;
const glyphHeight = 16;
let fontAtlas;

let fb_lit, fb_unlit;
let halftoneShader;
let s, old_s;

let COL1, COL2, COL3, BG1, BG2;

let cam_lit, cam_unlit;

async function setup() {
    canvas = createCanvas(windowWidth, windowHeight, WEBGL);

    const observer = new IntersectionObserver(([entry]) => {
        canvasVisible = entry.isIntersecting;
        updateLoopState();
    });

    observer.observe(canvas.elt);

    // Also pause when switching browser tabs.
    document.addEventListener("visibilitychange", updateLoopState);

    fb_lit = createFramebuffer();
    fb_unlit = createFramebuffer();

    icosphere = createModel(icosphere_obj, '.obj');
    icosphere.computeNormals(SEGMENTED);

    icosahedron = createModel(icosahedron_obj, '.obj');
    icosahedron.computeNormals(SEGMENTED);

    halftoneShader = createShader(vert, half_frag);
    asciiShader = createShader(vert, ascii_frag);

    old_s = millis() / 1000;
    s = millis() / 1000;

    COL1 = color('#ff1919');
    COL2 = color('#1f79ff');
    COL3 = color('#ffd519');
    BG1 = color('#0a0a0a');
    BG2 = color('#312a2a');

    fontAtlas = await loadImage('assets/bizcat.png');

    fb_lit.begin()
    cam_lit = createCamera();
    fb_lit.end();

    fb_unlit.begin()
    cam_unlit = createCamera();
    fb_unlit.end();
}

const radius = 6;
let angle = -1.5;
let bigscale = 160;

function render(fb, lit) {
    let active_cam = lit ? cam_lit : cam_unlit;

    fb.begin();

    var mx = (mouseX - width / 2);
    var my = (mouseY - height / 2);

    active_cam.setPosition(0, 0, 800);
    active_cam.lookAt(-mx / 50, my / 50, 0);
    setCamera(active_cam);

    push();
    if (lit) {
        background(BG1);
        ambientLight(BG2);

        pointLight(255, 255, 255, mx, -my, 600);
    }
    else {
        background(BG2);
    }

    noStroke();
    rotateX(-PI / 2);

    push();
    scale(bigscale);
    rotateZ(angle);

    fill(COL1);

    model(icosphere);
    pop();

    push();
    scale(bigscale / 13 * 5);
    rotateY(PI / 2.5);

    translate(0, radius * cos(angle), -radius * sin(angle));

    rotateZ(angle);

    fill(COL2);

    model(icosahedron);
    pop();

    push();
    scale(bigscale / 13 * 3);
    rotateY(PI / 2.5);

    translate(0, radius * 5 / 3 * cos(PI + angle), -radius * 5 / 3 * sin(PI + angle));

    rotateZ(angle);

    fill(COL3);

    model(icosahedron);
    pop();

    pop();
    fb.end();
}

let transition = 0;
let transitionTarget = 1;
let transitionShader = 0;

const transitionDuration = 1.5; // seconds
const periodicSeconds = 6;

function draw() {
    angle += 0.01;

    render(fb_lit, true);
    render(fb_unlit, false);

    gridSize = 8;
    background(0);
    noStroke();

    let s = millis() / 1000;

    if (s - old_s > periodicSeconds) {
        if (transition == 0) {
            transitionShader = 1 - transitionShader;
        }
        transitionTarget = 1 - transitionTarget;
        old_s = s;
    }

    let st = deltaTime / (1000 * transitionDuration);

    if (transition < transitionTarget) {
        transition = min(transition + st, transitionTarget);
    } else {
        transition = max(transition - st, transitionTarget);
    }

    if (transitionShader == 0) {
        shader(halftoneShader);

        halftoneShader.setUniform("litTexture", fb_lit.color);
        halftoneShader.setUniform("unlitTexture", fb_unlit.color);
        halftoneShader.setUniform("resolution", [width, height]);
        halftoneShader.setUniform("gridSize", 8.0);
        halftoneShader.setUniform("bigGridSize", 10);
        halftoneShader.setUniform("transition", transition);
        plane(width, height);

        resetShader();
    }
    else {
        shader(asciiShader);

        asciiShader.setUniform("litTexture", fb_lit.color);
        asciiShader.setUniform("unlitTexture", fb_unlit.color);

        asciiShader.setUniform("fontAtlas", fontAtlas);
        asciiShader.setUniform("numChars", fontAtlas.width / 8);

        asciiShader.setUniform("resolution", [width, height]);
        asciiShader.setUniform("cellSize", [glyphWidth, glyphHeight]);
        asciiShader.setUniform("bigGridSize", 10);
        asciiShader.setUniform("glyphSize", [glyphWidth, glyphHeight]);
        asciiShader.setUniform("transition", transition);

        noStroke();
        plane(width, height);

        resetShader();
    }

    updateLoopState();
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}