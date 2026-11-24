"use client";
import { useEffect, useRef, type ReactNode } from "react";
import styles from "./workWithMe.module.css";

// CSS can't size a width from a sibling's content height, so this keeps the
// tile a square exactly as tall as the How it works box (via --side, which the
// stylesheet only applies on wide screens).
export default function HowItWorks({
    children,
    tile,
}: {
    children: ReactNode;
    tile: ReactNode;
}) {
    const box = useRef<HTMLDivElement>(null);
    const square = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Resizing the tile resizes the box too, so step halfway each time:
        // jumping straight to the box height can bounce between two sizes.
        const observer = new ResizeObserver(() => {
            const height = box.current!.offsetHeight;
            const side = square.current!.offsetWidth;
            if (Math.abs(height - side) > 1)
                square.current!.style.setProperty(
                    "--side",
                    `${(height + side) / 2}px`
                );
        });
        observer.observe(box.current!);
        return () => observer.disconnect();
    }, []);

    return (
        <div className={styles.how}>
            <div ref={box} className={styles.box}>
                <div className={styles.steps}>{children}</div>
            </div>
            <div ref={square} className={styles.square}>
                {tile}
            </div>
        </div>
    );
}
