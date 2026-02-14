import './Hero.scss'
import Button from '../Button/Button'
import Link from '../Link/Link'

import { easeInOut, motion } from 'motion/react'

export default function Hero() {

    const heroTextAnimationVariation = {
        initial: {
            opacity: 0,
            y: 62
        },
        animate: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 1000,
                damping: 70,
                duration: 1
            }
        }
    }

    const heroImgAnimationVariation = {
        initial: {
            opacity: 0,
        },
        animate: {
            opacity: 1,
            transition: {
                ease: easeInOut,
                delay: 0.25
            }
        }
    }

    return (
        <div className="Hero">
            <div className="container">
                <motion.div className="left-content"
                    variants={heroTextAnimationVariation}
                    initial="initial"
                    whileInView="animate"
                    viewport={{once: true, amount: 0.5}}
                >
                    <div className="text">
                        <div className="Heading">
                            <h1>Dr M. Banu</h1>
                        </div>
                        <h6 className="description">
                            Consultant Surgical Oncologist <br />
                            MS (General Surgery), DNB, MCh (Surgical Oncology)
                        </h6>
                    </div>
                    <div className="Buttons">
                        <Link navTo={"contact"}><Button text={"Book an Appointment"} /></Link>
                    </div>
                </motion.div>
                <div className='hero-image'>
                    <motion.img 
                        src='/Hero Page.jpg' alt='Dr Banu Picture'
                        variants={heroImgAnimationVariation}
                        initial="initial"
                        whileInView="animate"
                        viewport={{once: true, amount: 0.5}}
                    />
                </div>
            </div>
        </div>
    )
}