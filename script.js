function createAnimation(containerId, canvasId, folderPath, frameCount) {
  const container = document.getElementById(containerId);
  const canvas = document.getElementById(canvasId);
  const context = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const currentFrame = (index) =>
    `${folderPath}/ezgif-frame-${index.toString().padStart(3, "0")}.jpg`;

  const images = [];
  const imageSeq = { frame: 1 };

  // Preload images
  for (let i = 1; i <= frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    images.push(img);
  }

  let currentFrameIndex = 1;
  let targetFrameIndex = 1;
  let lastRenderedFrame = 0;

  function render() {
    const frameToRender = imageSeq.frame;
    if (frameToRender === lastRenderedFrame) return;

    const img = images[frameToRender - 1];
    // Wait until image has actually loaded to draw it
    if (!img || !img.complete || img.naturalWidth === 0) return;

    context.clearRect(0, 0, canvas.width, canvas.height);

    // Calculate aspect ratios for cover logic
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio);

    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;

    context.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShift_x,
      centerShift_y,
      img.width * ratio,
      img.height * ratio,
    );

    lastRenderedFrame = frameToRender;
  }

  window.addEventListener("scroll", () => {
    // Calculate scroll progress relative to this specific container
    const rect = container.getBoundingClientRect();
    const maxScroll = Math.max(0, container.scrollHeight - window.innerHeight);

    let scrollFraction = 0;
    if (rect.top <= 0) {
      scrollFraction = Math.min(1, Math.max(0, -rect.top / maxScroll));
    }

    // Calculate the target frame precisely
    const calculatedFrame = Math.floor(scrollFraction * (frameCount - 1)) + 1;
    targetFrameIndex = Math.min(frameCount, Math.max(1, calculatedFrame));
  });

  function animate() {
    // Smooth easing towards the target frame
    const ease = 0.08;
    currentFrameIndex += (targetFrameIndex - currentFrameIndex) * ease;

    // Update image
    const roundedFrame = Math.round(currentFrameIndex);

    if (roundedFrame >= 1 && roundedFrame <= frameCount) {
      imageSeq.frame = roundedFrame;
      render();
    }

    requestAnimationFrame(animate);
  }

  // Start animation loop immediately
  requestAnimationFrame(animate);

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    lastRenderedFrame = 0; // Force re-render on resize
    render();
  });
}

// Initialize both animations
createAnimation("container1", "canvas1", "frames", 115);
createAnimation("container2", "canvas2", "frames2", 151);

// Initialize Lucide icons
if (typeof lucide !== "undefined") {
  lucide.createIcons();
}
