import { motion, AnimatePresence } from 'motion/react'
import { CaretLeft, CaretRight, X } from 'phosphor-react'
import { useEffect, useCallback, useState, useRef } from 'react'
import './ImageModal.scss'

export default function ImageModal({ isOpen, onClose, images, currentIndex, onIndexChange, categoryHeading }) {
    const [touchStart, setTouchStart] = useState(null)
    const [touchEnd, setTouchEnd] = useState(null)
    const [isSwipingLeft, setIsSwipingLeft] = useState(false)
    const [isSwipingRight, setIsSwipingRight] = useState(false)
    const [lastSwipeDirection, setLastSwipeDirection] = useState(null) // 'left' or 'right'
    const imageContainerRef = useRef(null)

    // Minimum distance for a swipe gesture
    const minSwipeDistance = 50

    // Handle touch start
    const handleTouchStart = (e) => {
        setTouchEnd(null)
        setTouchStart(e.targetTouches[0].clientX)
        setIsSwipingLeft(false)
        setIsSwipingRight(false)
    }

    // Handle touch move
    const handleTouchMove = (e) => {
        if (!touchStart) return
        
        const currentTouch = e.targetTouches[0].clientX
        const distance = touchStart - currentTouch
        
        // Prevent default scrolling when swiping horizontally
        if (Math.abs(distance) > 10) {
            e.preventDefault()
        }
        
        // Provide visual feedback during swipe
        if (Math.abs(distance) > 20) { // Start showing feedback after 20px movement
            if (distance > 0 && currentIndex < images.length - 1) {
                setIsSwipingLeft(true)
                setIsSwipingRight(false)
            } else if (distance < 0 && currentIndex > 0) {
                setIsSwipingRight(true)
                setIsSwipingLeft(false)
            }
        }
        
        setTouchEnd(currentTouch)
    }

    // Handle touch end
    const handleTouchEnd = () => {
        if (!touchStart || !touchEnd) return
        
        const distance = touchStart - touchEnd
        const isLeftSwipe = distance > minSwipeDistance
        const isRightSwipe = distance < -minSwipeDistance

        // Reset visual feedback
        setIsSwipingLeft(false)
        setIsSwipingRight(false)

        // Navigate based on swipe direction and track direction for animation
        if (isLeftSwipe && currentIndex < images.length - 1) {
            setLastSwipeDirection('left')
            onIndexChange(currentIndex + 1)
        }
        if (isRightSwipe && currentIndex > 0) {
            setLastSwipeDirection('right')
            onIndexChange(currentIndex - 1)
        }

        // Reset touch states
        setTouchStart(null)
        setTouchEnd(null)
    }

    // Handle keyboard navigation
    const handleKeyPress = useCallback((e) => {
        if (!isOpen) return
        
        switch (e.key) {
            case 'Escape':
                onClose()
                break
            case 'ArrowLeft':
                if (currentIndex > 0) {
                    setLastSwipeDirection('right')
                    onIndexChange(currentIndex - 1)
                }
                break
            case 'ArrowRight':
                if (currentIndex < images.length - 1) {
                    setLastSwipeDirection('left')
                    onIndexChange(currentIndex + 1)
                }
                break
        }
    }, [isOpen, currentIndex, images.length, onClose, onIndexChange])

    useEffect(() => {
        document.addEventListener('keydown', handleKeyPress)
        return () => document.removeEventListener('keydown', handleKeyPress)
    }, [handleKeyPress])

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'auto'
        }
        
        return () => {
            document.body.style.overflow = 'auto'
        }
    }, [isOpen])

    const handlePrevious = () => {
        if (currentIndex > 0) {
            setLastSwipeDirection('right')
            onIndexChange(currentIndex - 1)
        }
    }

    const handleNext = () => {
        if (currentIndex < images.length - 1) {
            setLastSwipeDirection('left')
            onIndexChange(currentIndex + 1)
        }
    }

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose()
        }
    }

    // Reset swipe direction when modal opens/closes
    useEffect(() => {
        if (!isOpen) {
            setLastSwipeDirection(null)
        }
    }, [isOpen])

    // Reset swipe direction after animation completes
    useEffect(() => {
        if (lastSwipeDirection) {
            const timer = setTimeout(() => {
                setLastSwipeDirection(null)
            }, 500) // Slightly longer than transition duration
            return () => clearTimeout(timer)
        }
    }, [lastSwipeDirection])

    if (!isOpen || !images || images.length === 0) return null

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div 
                    className="image-modal-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    onClick={handleBackdropClick}
                >
                    <motion.div 
                        className="image-modal-content"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        {/* Close button */}
                        <motion.button 
                            className="modal-close-btn"
                            onClick={onClose}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <X size={24} weight="bold" />
                        </motion.button>

                        {/* Category heading */}
                        <motion.div 
                            className="modal-header"
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.1, duration: 0.3 }}
                        >
                            <h4>{categoryHeading}</h4>
                            {/* <span className="image-counter">
                                {currentIndex + 1} / {images.length}
                            </span> */}
                        </motion.div>

                        {/* Image container */}
                        <div 
                            className="modal-image-container" 
                            ref={imageContainerRef} 
                            onTouchStart={handleTouchStart} 
                            onTouchMove={handleTouchMove} 
                            onTouchEnd={handleTouchEnd}
                        >
                            {/* Left arrow */}
                            {currentIndex > 0 && (
                                <motion.button 
                                    className={`nav-arrow nav-arrow-left ${isSwipingRight ? 'swipe-highlight' : ''}`}
                                    onClick={handlePrevious}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ 
                                        x: 0, 
                                        opacity: 1,
                                        scale: isSwipingRight ? 1.2 : 1
                                    }}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <CaretLeft size={32} weight="bold" />
                                </motion.button>
                            )}

                            {/* Image */}
                            <motion.div 
                                className="modal-image-wrapper"
                                key={currentIndex}
                                initial={{ 
                                    opacity: 0, 
                                    x: lastSwipeDirection === 'left' ? 100 : 
                                       lastSwipeDirection === 'right' ? -100 : 50 
                                }}
                                animate={{ 
                                    opacity: 1, 
                                    x: 0,
                                    scale: (isSwipingLeft || isSwipingRight) ? 0.95 : 1
                                }}
                                exit={{ 
                                    opacity: 0, 
                                    x: lastSwipeDirection === 'left' ? -100 : 
                                       lastSwipeDirection === 'right' ? 100 : -50 
                                }}
                                transition={{ duration: 0.4, ease: "easeInOut" }}
                            >
                                <img 
                                    src={images[currentIndex]} 
                                    alt={`${categoryHeading} - Image ${currentIndex + 1}`}
                                    className="modal-image"
                                    draggable={false}
                                />
                            </motion.div>

                            {/* Right arrow */}
                            {currentIndex < images.length - 1 && (
                                <motion.button 
                                    className={`nav-arrow nav-arrow-right ${isSwipingLeft ? 'swipe-highlight' : ''}`}
                                    onClick={handleNext}
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ 
                                        x: 0, 
                                        opacity: 1,
                                        scale: isSwipingLeft ? 1.2 : 1
                                    }}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <CaretRight size={32} weight="bold" />
                                </motion.button>
                            )}
                        </div>

                        {/* Image dots indicator */}
                        {images.length > 1 && (
                            <motion.div 
                                className="modal-dots"
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3, duration: 0.3 }}
                            >
                                {images.map((_, index) => (
                                    <motion.button
                                        key={index}
                                        className={`dot ${index === currentIndex ? 'active' : ''}`}
                                        onClick={() => onIndexChange(index)}
                                        whileHover={{ scale: 1.2 }}
                                        whileTap={{ scale: 0.8 }}
                                    />
                                ))}
                            </motion.div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
} 