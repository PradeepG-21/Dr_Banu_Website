import './Link.scss'
import { motion } from 'motion/react'

export default function Link({text, navTo, onClick, children}) {

    const scrollToTarget = (targetId, duration = 1000) => {
        const target = document.getElementById(targetId);
        if (!target) return;

        const startY = window.pageYOffset;
        const endY = target.getBoundingClientRect().top + startY;
        const distance = endY - startY;
        let startTime = null;

        function easeInOutQuad(t) {
            return t < 0.5
                ? 2 * t * t
                : -1 + (4 - 2 * t) * t;
        }

        function animateScroll(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);
            const ease = easeInOutQuad(progress);

            window.scrollTo(0, startY + distance * ease);

            if (timeElapsed < duration) {
                requestAnimationFrame(animateScroll);
            }
        }

        requestAnimationFrame(animateScroll);
    };

    const handleClick = () => {
        scrollToTarget(navTo, 1000)
        onClick()
    }

    return (
        <motion.div
            className='link'
            whileHover={{color: "#ffffff"}}
            onClick={handleClick}      
        >
            {text}
            {children}
        </motion.div>
    )
}