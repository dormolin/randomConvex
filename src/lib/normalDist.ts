const pi2 = Math.PI * 2;

/**
 * Generate 2 individual random numbers according to normal distribution.
 * This method is using Box-Muller's method.
 * @param xmin 
 * @param xmax 
 * @param ymin
 * @param ymax
 */
export const normalDist = (xmin: number, xmax: number, ymin: number, ymax: number) => {
    const x = Math.random();
    const y = Math.random();
    const w = Math.abs(xmax - xmin);
    const h = Math.abs(ymax - ymin);

    const cx = w / 2.0;
    const cy = h / 2.0;

    const zx = Math.sqrt(-2 * Math.log(x)) * Math.cos(pi2 * y);
    const zy = Math.sqrt(-2 * Math.log(x)) * Math.sin(pi2 * y);

    return [zx * w / 6 + cx, zy * h / 6 + cy];
}
