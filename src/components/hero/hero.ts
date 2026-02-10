import { createTimeline, stagger, cubicBezier } from "animejs";

const heroAnimations = () => {
    const letters = document.querySelectorAll(".letters");
    const centerName = document.getElementsByClassName("centerName");
    const images = document.querySelectorAll(".me, .penguin");
    if (!letters.length) return;
    if (!centerName.length) return;

    const tl = createTimeline({ autoplay: true });
    const viewportWidth = window.innerWidth;

    const initialRects = Array.from(letters).map((el) =>
        el.getBoundingClientRect(),
    );

    tl.add(letters, {
        translateY: ["100%", "0%"],
        opacity: [0, 1],
        duration: 800,
        ease: cubicBezier(0.1, 0.7, 0.5, 1),
        delay: stagger(200),
    })
        .add(letters, {
            translateY: (_target: any, i: number) => {
                const rect = initialRects[i];
                const values: string[] = [
                    `-${rect.y}px`,
                    `-${rect.y}px`,
                    `-${rect.y}px`,
                    `${rect.y}px`,
                    `${rect.y}px`,
                ];
                return values[i % values.length];
            },
            ease: "inOutSine",
            duration: (_target: any, i: number) => {
                const durations = [800, 700, 850, 750, 900];
                return durations[i % durations.length];
            },
            delay: (_target: any, i: number) => {
                const delays = [0, 80, 200, 120, 60];
                return delays[i % delays.length];
            },
        })
        .add(centerName, {
            opacity: [0, 1],
            duration: 10,
        })
        .add(letters, {
            translateX: (_target: any, i: number) => {
                const rect = initialRects[i];
                const iRect = initialRects[0];

                // Calculate where "I" will end up (at left: 0)
                // "A" should go next to it with some gap
                const gap = 10;
                const aTargetX = iRect.width + gap - rect.left;
                const distanceToRight = viewportWidth - rect.right;

                // Offset for penguin image (approx same width as letter)
                const penguinOffset = rect.width;
                const nDistanceToRight = distanceToRight - penguinOffset;

                const values: string[] = [
                    `-${rect.left}px`,
                    `${aTargetX}px`,
                    `${distanceToRight}px`,
                    `-${rect.left}px`,
                    `${nDistanceToRight}px`, // N stops earlier to leave room for penguin
                ];

                return values[i % values.length];
            },
            ease: "inOutSine",
            duration: (_target: any, i: number) => {
                const durations = [700, 650, 800, 720, 780];
                return durations[i % durations.length];
            },
            delay: (_target: any, i: number) => {
                const delays = [0, 100, 50, 150, 75];
                return delays[i % delays.length];
            },
        })
        .add(images, {
            clipPath: ["inset(100% 0 0 0)", "inset(0% 0 0 0)"],
            duration: 800,
            ease: cubicBezier(0.4, 0, 0.2, 1),
        });
};

export { heroAnimations };
