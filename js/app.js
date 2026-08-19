const container = document.querySelector('.soft-aurora-container');

const setupAboutAnimations = () => {
  const aboutSection = document.querySelector('#about');
  if (!aboutSection) return;

  const aboutAnimatedElements = aboutSection.querySelectorAll('[data-animate]');
  if (!aboutAnimatedElements.length) return;

  const aboutObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const element = entry.target;
        const animationClasses = element.dataset.animate;
        if (animationClasses) {
          element.classList.add(...animationClasses.split(' '));
        }

        aboutObserver.unobserve(element);
      });
    },
    {
      threshold: 0.25,
    },
  );

  aboutAnimatedElements.forEach(element => aboutObserver.observe(element));
};

setupAboutAnimations();

if (container) {
  const vertexSource = `#version 300 es
    in vec2 position;
    void main() { gl_Position = vec4(position, 0.0, 1.0); }
  `;

  const fragmentSource = `#version 300 es
    precision highp float;
    uniform vec3 resolution;
    uniform float time;
    uniform float speed;
    uniform float scale;
    uniform float brightness;
    uniform vec3 color1;
    uniform vec3 color2;
    uniform float noiseFrequency;
    uniform float noiseAmplitude;
    uniform float bandHeight;
    uniform float bandSpread;
    uniform float octaveDecay;
    uniform float layerOffset;
    uniform float colorSpeed;
    uniform vec2 mouse;
    uniform float mouseInfluence;
    uniform float enableMouse;
    out vec4 fragmentColor;

    #define TAU 6.28318530718

    vec3 gradientHash(vec3 point) {
      point = vec3(dot(point, vec3(127.1, 311.7, 234.6)), dot(point, vec3(269.5, 183.3, 198.3)), dot(point, vec3(169.5, 283.3, 156.9)));
      vec3 hash = fract(sin(point) * 43758.5453123);
      float phi = acos(2.0 * hash.x - 1.0);
      float theta = TAU * hash.y;
      return vec3(cos(theta) * sin(phi), sin(theta) * cos(phi), cos(phi));
    }

    float quinticSmooth(float value) {
      float value2 = value * value;
      float value3 = value * value2;
      return 6.0 * value3 * value2 - 15.0 * value2 * value2 + 10.0 * value3;
    }

    float perlin3d(float amplitude, float frequency, vec3 point) {
      vec3 scaledPoint = vec3(point.xy * frequency, point.z);
      vec3 cell = floor(scaledPoint);
      vec3 local = scaledPoint - cell;
      vec3 nextCell = cell + 1.0;
      float d000 = dot(gradientHash(cell), local);
      float d100 = dot(gradientHash(vec3(nextCell.x, cell.y, cell.z)), local - vec3(1.0, 0.0, 0.0));
      float d010 = dot(gradientHash(vec3(cell.x, nextCell.y, cell.z)), local - vec3(0.0, 1.0, 0.0));
      float d110 = dot(gradientHash(vec3(nextCell.x, nextCell.y, cell.z)), local - vec3(1.0, 1.0, 0.0));
      float d001 = dot(gradientHash(vec3(cell.x, cell.y, nextCell.z)), local - vec3(0.0, 0.0, 1.0));
      float d101 = dot(gradientHash(vec3(nextCell.x, cell.y, nextCell.z)), local - vec3(1.0, 0.0, 1.0));
      float d011 = dot(gradientHash(vec3(cell.x, nextCell.y, nextCell.z)), local - vec3(0.0, 1.0, 1.0));
      float d111 = dot(gradientHash(nextCell), local - vec3(1.0));
      vec3 smoothWeights = vec3(quinticSmooth(local.x), quinticSmooth(local.y), quinticSmooth(local.z));
      float lower = mix(mix(d000, d100, smoothWeights.x), mix(d010, d110, smoothWeights.x), smoothWeights.y);
      float upper = mix(mix(d001, d101, smoothWeights.x), mix(d011, d111, smoothWeights.x), smoothWeights.y);
      return amplitude * mix(lower, upper, smoothWeights.z);
    }

    vec3 cosineGradient(float value, vec3 frequency, vec3 offset) {
      return vec3(0.5) + vec3(0.5) * cos(TAU * (frequency * value + offset));
    }

    float auroraGlow(float layerTime, vec2 shift) {
      vec2 uv = gl_FragCoord.xy / resolution.y + shift;
      float noiseValue = 0.0;
      float frequency = noiseFrequency;
      float amplitude = noiseAmplitude;
      vec3 samplePoint = vec3(uv * scale, layerTime);
      for (int octave = 0; octave < 3; octave++) {
        noiseValue += perlin3d(amplitude, frequency, samplePoint);
        amplitude *= octaveDecay;
        frequency *= 2.0;
      }
      float band = uv.y * 10.0 - bandHeight * 10.0;
      return 0.3 * exp(bandSpread * (1.0 - 1.1 * abs(noiseValue + band)));
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / resolution.xy;
      float animationTime = speed * 0.4 * time;
      vec2 shift = enableMouse > 0.5 ? (mouse - 0.5) * mouseInfluence : vec2(0.0);
      vec3 outputColor = vec3(0.0);
      outputColor += 0.99 * auroraGlow(animationTime, shift) * cosineGradient(uv.x + time * speed * 0.2 * colorSpeed, vec3(1.0), vec3(0.3, 0.2, 0.2)) * color1;
      outputColor += 0.99 * auroraGlow(animationTime + layerOffset, shift) * cosineGradient(uv.x + time * speed * 0.1 * colorSpeed, vec3(2.0, 1.0, 0.0), vec3(0.5, 0.2, 0.25)) * color2;
      outputColor *= brightness;
      fragmentColor = vec4(outputColor, clamp(length(outputColor), 0.0, 1.0));
    }
  `;

  const hexToRgb = hex => {
    const value = hex.replace('#', '');
    return [parseInt(value.slice(0, 2), 16) / 255, parseInt(value.slice(2, 4), 16) / 255, parseInt(value.slice(4, 6), 16) / 255];
  };
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: false });

  if (gl) {
    const compileShader = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('SoftAurora shader error:', gl.getShaderInfoLog(shader));
      }
      return shader;
    };
    const program = gl.createProgram();
    gl.attachShader(program, compileShader(gl.VERTEX_SHADER, vertexSource));
    gl.attachShader(program, compileShader(gl.FRAGMENT_SHADER, fragmentSource));
    gl.bindAttribLocation(program, 0, 'position');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('SoftAurora program error:', gl.getProgramInfoLog(program));
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const getUniform = name => gl.getUniformLocation(program, name);
    const uniforms = Object.fromEntries(['resolution', 'time', 'speed', 'scale', 'brightness', 'color1', 'color2', 'noiseFrequency', 'noiseAmplitude', 'bandHeight', 'bandSpread', 'octaveDecay', 'layerOffset', 'colorSpeed', 'mouse', 'mouseInfluence', 'enableMouse'].map(name => [name, getUniform(name)]));
    const setFloat = (name, value) => gl.uniform1f(uniforms[name], value);

    setFloat('speed', 0.6);
    setFloat('scale', 1.5);
    setFloat('brightness', 1.0);
    gl.uniform3fv(uniforms.color1, hexToRgb('#f7f7f7'));
    gl.uniform3fv(uniforms.color2, hexToRgb('#e100ff'));
    setFloat('noiseFrequency', 2.5);
    setFloat('noiseAmplitude', 1.0);
    setFloat('bandHeight', 0.5);
    setFloat('bandSpread', 1.0);
    setFloat('octaveDecay', 0.1);
    setFloat('layerOffset', 0.0);
    setFloat('colorSpeed', 1.0);
    setFloat('mouseInfluence', 0.25);
    setFloat('enableMouse', 1.0);

    const currentMouse = [0.5, 0.5];
    const targetMouse = [0.5, 0.5];
    let animationFrameId = 0;
    let isVisible = true;
    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(container.clientWidth * pixelRatio));
      const height = Math.max(1, Math.floor(container.clientHeight * pixelRatio));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      gl.uniform3f(uniforms.resolution, width, height, width / height);
    };
    const handleMouseMove = event => {
      const bounds = canvas.getBoundingClientRect();
      targetMouse[0] = (event.clientX - bounds.left) / bounds.width;
      targetMouse[1] = 1 - (event.clientY - bounds.top) / bounds.height;
    };
    const render = now => {
      currentMouse[0] += (targetMouse[0] - currentMouse[0]) * 0.05;
      currentMouse[1] += (targetMouse[1] - currentMouse[1]) * 0.05;
      gl.uniform1f(uniforms.time, now * 0.001);
      gl.uniform2f(uniforms.mouse, currentMouse[0], currentMouse[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      animationFrameId = isVisible ? requestAnimationFrame(render) : 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !animationFrameId) animationFrameId = requestAnimationFrame(render);
      if (!isVisible && animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    });

    container.appendChild(canvas);
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', () => {
      targetMouse[0] = 0.5;
      targetMouse[1] = 0.5;
    });
    window.addEventListener('resize', resize);
    observer.observe(container);
    resize();
    animationFrameId = requestAnimationFrame(render);
  }
}
