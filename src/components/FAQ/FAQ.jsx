import './FAQ.scss'
import faqData from './faq.json'
import { useState } from 'react'
import { motion, easeInOut, scale } from 'motion/react'
import Accordion from '../Accordion/Accordion'

export default function FAQ() {

    const [activeQuestion, setActiveQuestion] = useState(null)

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

    const faqAnimationVariants = {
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
    
    return (
        <div className="FAQ" id='faq'>
            <motion.div className="FAQ-container"
                variants={sectionAnimationVariants}
                initial="initial"
                whileInView={"animate"}
                viewport={{once: true, margin: "-10%"}}
            >
                <h2>
                    Your questions, answered.
                </h2>
                <div className="accordion-wrapper">
                    {
                        faqData.map((faq) => (
                            <motion.div
                                variants={faqAnimationVariants}
                                initial="initial"
                                whileInView={"animate"}
                                viewport={{once: true}}
                                custom={faq.id}
                                key={faq.id}
                                className='accordion-div'
                            >
                                <Accordion 
                                    question={faq.question} 
                                    answer={faq.answer} 
                                    isOpen={activeQuestion === faq.id}
                                    onClick={() => setActiveQuestion(activeQuestion === faq.id ? null : faq.id)}
                                />
                            </motion.div>
                        ))
                    }
                </div>
            </motion.div>
        </div>
    )
}