
import { useEffect, useRef } from "react";
import "./InteractiveBackground.css";

const blobs = [
    { className: "blob blob-one", x: "15%", y: "20%" },
    { className: "blob blob-two", x: "75%", y: "15%" },
    { className: "blob blob-three", x: "50%", y: "65%" },
    { className: "blob blob-four", x: "85%", y: "75%" },
    { className: "blob blob-five", x: "10%", y: "80%" },
];

export default function InteractiveBackground() {
    const backgroundRef = useRef(null);
    const mouseRef = useRef({ x: -1000, y: -1000 });
    const animationRef = useRef(null);

    useEffect(() => {
        const background = backgroundRef.current;
        if (!background) return;

        const blobElements = Array.from(
            background.querySelectorAll(".blob")
        );

        const handleMouseMove = (event) => {
            mouseRef.current = {
                x: event.clientX,
                y: event.clientY,
            };
        };

        const handleMouseLeave = () => {
            mouseRef.current = { x: -1000, y: -1000 };
        };

        const animate = () => {
            const mouse = mouseRef.current;

            blobElements.forEach((blob) => {
                const rect = blob.getBoundingClientRect();

                const blobX = rect.left + rect.width / 2;
                const blobY = rect.top + rect.height / 2;

                const dx = mouse.x - blobX;
                const dy = mouse.y - blobY;

                const distance = Math.sqrt(dx * dx + dy * dy);

                const interactionRadius = 1000;
                const maxMovement = 180;

                if (distance < interactionRadius) {
                    const strength = 1 - distance / interactionRadius;

                    const movementX =
                        (dx / (distance || 1)) *
                        strength *
                        maxMovement;

                    const movementY =
                        (dy / (distance || 1)) *
                        strength *
                        maxMovement;

                    blob.style.setProperty("--mouse-x", `${movementX}px`);
                    blob.style.setProperty("--mouse-y", `${movementY}px`);
                } else {
                    blob.style.setProperty("--mouse-x", "0px");
                    blob.style.setProperty("--mouse-y", "0px");
                }
            });

            animationRef.current = requestAnimationFrame(animate);
        };

        window.addEventListener("mousemove", handleMouseMove);
        background.addEventListener("mouseleave", handleMouseLeave);

        animationRef.current = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            background.removeEventListener("mouseleave", handleMouseLeave);
            cancelAnimationFrame(animationRef.current);
        };
    }, []);

    return (
        <div
            className="interactive-background"
            ref={backgroundRef}
            aria-hidden="true"
        >
            {blobs.map((blob, index) => (
                <div
                    key={index}
                    className={blob.className}
                    style={{
                        left: blob.x,
                        top: blob.y,
                    }}
                />
            ))}
        </div>
    );
}
