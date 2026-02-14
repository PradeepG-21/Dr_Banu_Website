import Images from './Images.json'
import './Gallery.scss'
import { useEffect, useState } from 'react'
import ImageModal from './ImageModal'
import { motion, easeInOut } from 'motion/react'

export default function Gallery() {
    // Scroll to top when component mounts
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    const [modalState, setModalState] = useState({
        isOpen: false,
        images: [],
        currentIndex: 0,
        categoryHeading: ''
    })

    const galleryImages = Images

    const sectionAnimationVariants = {
        initial: {
            opacity: 0,
        },
        animate: {
            opacity: 1,
            transition: {
                ease: easeInOut,
                duration: 1
            }
        }
    }

    const categoryAnimationVariants = {
        initial: {
            scale: 0,
            opacity: 0,
        },
        animate: (index) => ({
            scale: 1,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 1000,
                damping: 90,
                delay: 0.3 + 0.1*(index-1)
            }
        })
    }

    const handleImageClick = (categoryImages, imageIndex, categoryHeading) => {
        setModalState({
            isOpen: true,
            images: categoryImages,
            currentIndex: imageIndex,
            categoryHeading: categoryHeading
        })
    }

    const handleCloseModal = () => {
        setModalState(prev => ({
            ...prev,
            isOpen: false
        }))
    }

    const handleIndexChange = (newIndex) => {
        setModalState(prev => ({
            ...prev,
            currentIndex: newIndex
        }))
    }

    return (
        <section className="Gallery">
            <motion.div className="gallery-container"
                variants={sectionAnimationVariants}
                initial="initial"
                animate={"animate"}
                viewport={{once: true}}
            >
                <div className="gallery-header">
                    <h1 className="gallery-title">Medical Gallery</h1>
                    <p className="gallery-subtitle">
                        Explore Dr. Banu's medical activities, presentations, and community outreach programs
                    </p>
                </div>
                
                <div className="gallery-categories">
                    {galleryImages.map((category, categoryIndex) => (
                        <motion.div 
                            key={categoryIndex} 
                            className="gallery-category"
                        >
                            <h5 className="gallery-category-heading">{category.heading}</h5>
                            <div className="images-container">
                                {category.images.map((imageSrc, imageIndex) => (
                                    <motion.div 
                                        key={imageIndex} 
                                        className="gallery-image-wrapper"
                                        onClick={() => handleImageClick(category.images, imageIndex, category.heading)}
                                        style={{ cursor: 'pointer' }}
                                        variants={categoryAnimationVariants}
                                        initial="initial"
                                        whileInView={"animate"}
                                        viewport={{once: true}}
                                        custom={imageIndex}
                                    >
                                        <img 
                                            src={imageSrc} 
                                            alt={`${category.heading} - Image ${imageIndex + 1}`}
                                            className="gallery-image"
                                        />
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            <ImageModal 
                isOpen={modalState.isOpen}
                onClose={handleCloseModal}
                images={modalState.images}
                currentIndex={modalState.currentIndex}
                onIndexChange={handleIndexChange}
                categoryHeading={modalState.categoryHeading}
            />
        </section>
    )
} 