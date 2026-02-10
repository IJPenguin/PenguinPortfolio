const ALPHABETS: string = "abcdefghijklmnopqrstuvwxyz";
const ANI_LENGTH: number = 1;

const randomLetterGen = (): string =>
    ALPHABETS[Math.floor(Math.random() * 26)].toUpperCase();

const shouldRevealLetter = (
    index: number,
    iterations: number,
    targetChar: string,
): boolean => {
    if (targetChar === " " || targetChar === "+") return true;
    return index < iterations;
};

const shouldPreserveChar = (char: string): boolean => {
    return char === " " || char === "+";
};

const morphText = (
    element: HTMLElement,
    targetWord: string,
    onComplete?: () => void,
): ReturnType<typeof setInterval> => {
    let iterations: number = 0;
    const interval = setInterval(() => {
        const currentLength: number = element.textContent?.length || 0;

        if (targetWord.length < currentLength) {
            // Shrink text
            const result = (element.textContent || "")
                .split("")
                .slice(0, -1)
                .map((_, index) => {
                    if (
                        shouldRevealLetter(
                            index,
                            iterations,
                            targetWord[index] || "",
                        )
                    )
                        return targetWord[index].toUpperCase();
                    else return randomLetterGen();
                })
                .join("");
            element.textContent = result;
        } else if (targetWord.length > currentLength) {
            // Grow text
            const result =
                (element.textContent || "")
                    .split("")
                    .map((_, index) => {
                        if (
                            shouldRevealLetter(
                                index,
                                iterations,
                                targetWord[index],
                            )
                        )
                            return targetWord[index].toUpperCase();
                        else return randomLetterGen();
                    })
                    .join("") + randomLetterGen();
            element.textContent = result;
        } else {
            // Same length - reveal letters progressively
            iterations += ANI_LENGTH;
            const result = targetWord
                .split("")
                .map((char, index) => {
                    if (shouldRevealLetter(index, iterations, char)) {
                        return char.toUpperCase();
                    } else {
                        return randomLetterGen();
                    }
                })
                .join("");
            element.textContent = result;
        }

        if (iterations >= targetWord.length) {
            clearInterval(interval);
            element.textContent = targetWord.toUpperCase();
            if (onComplete) onComplete();
        }
    }, 100);

    return interval;
};

const initTextMorph = (): void => {
    const textMorphElements =
        document.querySelectorAll<HTMLElement>(".text-morph");

    textMorphElements.forEach((element) => {
        const childSpans = element.querySelectorAll<HTMLElement>("span");

        if (childSpans.length > 0) {
            // Handle elements with child spans separately
            childSpans.forEach((span) => {
                const originalText: string = span.textContent?.trim() || "";
                let isAnimating: boolean = false;

                span.textContent = "";
                setTimeout(() => {
                    morphText(span, originalText);
                }, 100);

                element.addEventListener("mouseenter", () => {
                    if (isAnimating) return;
                    isAnimating = true;

                    const scrambleInterval = setInterval(() => {
                        span.textContent = originalText
                            .split("")
                            .map((char) =>
                                shouldPreserveChar(char)
                                    ? char
                                    : randomLetterGen(),
                            )
                            .join("");
                    }, 100);

                    setTimeout(() => {
                        clearInterval(scrambleInterval);
                        morphText(span, originalText, () => {
                            isAnimating = false;
                        });
                    }, 500);
                });
            });
        } else {
            // Original behavior for elements without child spans
            const originalText: string = element.textContent?.trim() || "";
            let isAnimating: boolean = false;

            element.textContent = "";
            setTimeout(() => {
                morphText(element, originalText);
            }, 100);

            element.addEventListener("mouseenter", () => {
                if (isAnimating) return;
                isAnimating = true;

                const scrambleInterval = setInterval(() => {
                    element.textContent = originalText
                        .split("")
                        .map((char) =>
                            shouldPreserveChar(char) ? char : randomLetterGen(),
                        )
                        .join("");
                }, 100);

                setTimeout(() => {
                    clearInterval(scrambleInterval);
                    morphText(element, originalText, () => {
                        isAnimating = false;
                    });
                }, 500);
            });
        }
    });
};

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTextMorph);
} else {
    initTextMorph();
}
