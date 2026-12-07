const { PI, hypot, pow } = Math;

type TargetOptions = {
    rings: number;
    deadzone: number;
};

type Cord = { x: number; y: number };

interface UseTargetPainterOptions {
    canvas: ShallowRef<HTMLCanvasElement | null>;
    targetOptions?: TargetOptions;
}
export function useTargetPainter(
    { canvas, targetOptions = { rings: 4, deadzone: 100 } }:
        UseTargetPainterOptions,
) {
    const { width, height } = useWindowSize();
    const { deadzone, rings } = targetOptions;
    const targetPosition = ref<Cord>({ x: 0, y: 0 });
    const targetSize = 80;

    function pickPosition() {
        targetPosition.value = {
            x: randomInt(width.value - deadzone) + deadzone / 2,
            y: randomInt(height.value - deadzone) + deadzone / 2,
        };
    }

    function hitTest(e: PointerEvent) {
        if (
            hypot(
                targetPosition.value.x - e.x,
                targetPosition.value.y - e.y,
            ) < targetSize
        ) {
            paintTarget();
            return true;
        }
        return false;
    }

    let timeStarted = 0;
    function paintTarget() {
        const ctx = canvas.value!.getContext("2d")!;
        timeStarted = performance.now();
        pickPosition();
        const { x, y } = targetPosition.value;
        paintTargetSpriteAnimationLoop(0, x, y, rings, targetSize, ctx);
    }

    function paintTargetSpriteAnimationLoop(
        timeStamp = 1,
        x: number,
        y: number,
        rings: number,
        size: number,
        ctx: CanvasRenderingContext2D,
    ) {
        const delta = performance.now() - timeStarted;

        const spriteSize = targetSize * pow((pow(-delta, 2) / 50) / 800, 1.7);
        ctx.clearRect(0, 0, width.value, height.value);
        paintTargetSprite(x, y, rings, size, ctx);
        if (delta > 200) return;
        requestAnimationFrame((timeStamp) =>
            paintTargetSpriteAnimationLoop(
                timeStamp,
                x,
                y,
                rings,
                spriteSize,
                ctx,
            )
        );
    }

    function paintTargetSprite(
        x: number,
        y: number,
        rings: number,
        size: number,
        ctx: CanvasRenderingContext2D,
    ) {
        const ringSize = size / rings;
        for (let i = 0; i < rings; i++) {
            ctx.beginPath();
            ctx.fillStyle = i % 2 === 0 ? "red" : "white";
            ctx.arc(x, y, size - (i * ringSize), 0, PI * 2);
            ctx.fill();
        }
    }

    return { paintTarget, hitTest };
}
