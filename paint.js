class SmoothCorner {

  static get inputProperties() { return ['--smooth-level']; }

  paint(ctx, size, properties) {
    ctx.fillStyle = 'black';
    const level = properties.get('--smooth-level').toString();

    const width = size.width;
    const height = size.height;

    const radius = Math.min(width, height) * 0.2;

    const controlOffset = radius * 0.3;
    
    ctx.beginPath();

    ctx.moveTo(radius, 0);
    ctx.lineTo(width - radius, 0);

    ctx.quadraticCurveTo(width, 0, width, radius);

    ctx.lineTo(width, height - radius);

    ctx.quadraticCurveTo(width, height, width - radius, height);

    ctx.lineTo(radius, height);

    ctx.quadraticCurveTo(0, height, 0, height - radius);

    ctx.lineTo(0, radius);

    ctx.quadraticCurveTo(0, 0, radius, 0);
    
    ctx.closePath();
    ctx.fill();
  }
}

registerPaint('smooth-corners', SmoothCorner);
