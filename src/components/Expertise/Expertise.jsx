import './Expertise.scss'
import { ArrowRight } from 'phosphor-react'
import { motion, easeInOut } from 'motion/react'

export default function Expertise() {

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

    const expertiseAnimationVariants = {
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
        <div className="Expertise" id='expertise'>
            <motion.div className="expertise-container"
                variants={sectionAnimationVariants}
                initial="initial"
                whileInView={"animate"}
                viewport={{once: true, margin: "-10%"}}
            >
                <div className="text-wrapper">
                    <div className="text-content">
                        <h2>Areas of Expertise</h2>
                        <div className='expertise-list'>

                            <motion.div className="expertise-point"
                                variants={expertiseAnimationVariants}
                                initial="initial"
                                whileInView={"animate"}
                                transition={{
                                    ease: easeInOut,
                                    delay: 0.3
                                }}
                                viewport={{once: true}}
                            >
                                <ArrowRight weight='bold' size={20}/>
                                Head and Neck Cancers
                            </motion.div>

                            <motion.div className="expertise-point"
                                variants={expertiseAnimationVariants}
                                initial="initial"
                                whileInView={"animate"}
                                transition={{
                                    ease: easeInOut,
                                    delay: 0.4
                                }}
                                viewport={{once: true}}
                            >
                                <ArrowRight weight='bold' size={20}/>
                                Thoracic Malignancies
                            </motion.div>

                            <motion.div className="expertise-point"
                                variants={expertiseAnimationVariants}
                                initial="initial"
                                whileInView={"animate"}
                                transition={{
                                    ease: easeInOut,
                                    delay: 0.5
                                }}
                                viewport={{once: true}}
                            >
                                <ArrowRight weight='bold' size={20}/>
                                Breast Cancer
                            </motion.div>

                            <motion.div className="expertise-point"
                                variants={expertiseAnimationVariants}
                                initial="initial"
                                whileInView={"animate"}
                                transition={{
                                    ease: easeInOut,
                                    delay: 0.6
                                }}
                                viewport={{once: true}}
                            >
                                <ArrowRight weight='bold' size={20}/>
                                Thyroid Cancer
                            </motion.div>

                            <motion.div className="expertise-point"
                                variants={expertiseAnimationVariants}
                                initial="initial"
                                whileInView={"animate"}
                                transition={{
                                    ease: easeInOut,
                                    delay: 0.7
                                }}
                                viewport={{once: true}}
                            >
                                <ArrowRight weight='bold' size={20}/>
                                <div className="expertise-double-point">
                                    Gastrointestinal Cancer
                                    <div className="subpoint">
                                        Such as esophageal, stomach, pancreatic and colorectal cancers
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div className="expertise-point"
                                variants={expertiseAnimationVariants}
                                initial="initial"
                                whileInView={"animate"}
                                transition={{
                                    ease: easeInOut,
                                    delay: 0.8
                                }}
                                viewport={{once: true}}
                            >
                                <ArrowRight weight='bold' size={20}/>
                                <div className="expertise-double-point">
                                    Gynecologic Cancer
                                    <div className="subpoint">
                                        Such as ovarian, endometrium, cervical, vaginal and vulval cancers
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div className="expertise-point"
                                variants={expertiseAnimationVariants}
                                initial="initial"
                                whileInView={"animate"}
                                transition={{
                                    ease: easeInOut,
                                    delay: 0.9
                                }}
                                viewport={{once: true}}
                            >
                                <ArrowRight weight='bold' size={20}/>
                                <div className="expertise-double-point">
                                    Urological Cancer
                                    <div className="subpoint">
                                        Such as renal, urinary bladder, prostate, testicular and penile cancers
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div className="expertise-point"
                                variants={expertiseAnimationVariants}
                                initial="initial"
                                whileInView={"animate"}
                                transition={{
                                    ease: easeInOut,
                                    delay: 1
                                }}
                                viewport={{once: true}}
                            >
                                <ArrowRight weight='bold' size={20}/>
                                Musculoskeletal Cancers
                            </motion.div>

                        </div>
                    </div>
                </div>
                <div className="image-container">
                    <img src='/Surgery Pic.jpeg' alt='Dr Banu Performing a surgery'/>
                </div>
            </motion.div>
        </div>
    )
}