import './Consulting.scss'
import Card from '../Card/Card'

import { motion, easeInOut } from 'motion/react'

export default function Consulting() {

    const sectionAnimationVariants = {
        initial: {
            opacity: 0,
        },
        animate: {
            opacity: 1,
            transition: {
                ease: easeInOut,
                duration: 0.5
            }
        }
    }

    const cardAnimationVariants = {
        initial: {
            x: -20,
            opacity: 0,
        },
        animate: {
            x: 0,
            opacity: 1,
        }
    }

    return (
        <div className="Consulting" id='consulting'>
            <motion.div className="consulting-container"
                variants={sectionAnimationVariants}
                initial="initial"
                whileInView={"animate"}
                viewport={{once: true, margin: "-10%"}}
            >
                <div className="text">
                    <h2>Consulting Hospitals</h2>
                    <h6>Dr Banu currently offers consultations and surgical services at the following leading hospitals in Chennai</h6>
                </div>
                <div className="cards">
                    <motion.div
                        variants={cardAnimationVariants}
                        initial="initial"
                        whileInView={"animate"}
                        transition={{
                            ease: easeInOut,
                            delay: 0.3
                        }}
                        className='card-animation-div'
                        viewport={{once: true}}
                    >
                        <Card 
                            heading_text={"Dr Banu's Clinic"}
                            content={"Triplicane"}
                        />
                    </motion.div>
                    <motion.div
                        variants={cardAnimationVariants}
                        initial="initial"
                        whileInView={"animate"}
                        transition={{
                            ease: easeInOut,
                            delay: 0.5
                        }}
                        className='card-animation-div'
                        viewport={{once: true}}
                    >
                        <Card 
                            heading_text={"MGM Cancer Institute"}
                            content={"Aminjikarai"}
                        />
                    </motion.div>
                    <motion.div
                        variants={cardAnimationVariants}
                        initial="initial"
                        whileInView={"animate"}
                        transition={{
                            ease: easeInOut,
                            delay: 0.7
                        }}
                        className='card-animation-div'
                        viewport={{once: true}}
                    >
                        <Card 
                            heading_text={"Vinita Hospital"}
                            content={"Nungambakkam"}
                        />
                    </motion.div>
                    <motion.div
                        variants={cardAnimationVariants}
                        initial="initial"
                        whileInView={"animate"}
                        transition={{
                            ease: easeInOut,
                            delay: 0.9
                        }}
                        className='card-animation-div'
                        viewport={{once: true}}
                    >
                        <Card 
                            heading_text={"CFC Multispeciality Hospital"}
                            content={"Aminjikarai"}
                        />
                    </motion.div>
                </div>
            </motion.div>
        </div>
    )
}