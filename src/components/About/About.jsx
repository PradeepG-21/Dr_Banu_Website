import './About.scss'
import { easeInOut, motion, scale } from 'motion/react'

export default function About() {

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

    return (
        <div className="About" id='about'>
            <motion.div className="about-container"
                variants={sectionAnimationVariants}
                initial="initial"
                whileInView={"animate"}
                viewport={{once: true, margin: "-10%"}}
            >
                <div className="about-image-container">
                    <img src='/About Page.jpg' alt='Dr Banu In her Clinic'/>
                </div>
                <div className="text-wrapper">
                    <div className="text-content">
                        <h2>About Dr M. Banu</h2>
                        <p>
                            Dr. Banu is a highly trained and experienced surgical oncologist committed to evidence-based and ethical medical practice. With numerous academic publications to her credit, she remains at the forefront of cancer care and surgical innovation. 
                            <br />
                            <br />
                            She has received specialized training across a wide spectrum of oncological disciplines, including head and neck, thoracic, breast, gastrointestinal, gynecological, urological, and musculoskeletal oncology. In addition, she holds advanced expertise in minimally invasive laparoscopic surgical techniques.
                            <br />
                            <br />
                            Dr. Banu's academic credentials are a testament to her dedication and excellence in the field:
                            <br />
                            <br />

                            <ul>
                                <li>
                                    <span className='bold'>MCh in Surgical Oncology</span> from Sri Ramachandra Medical College, Porur, Chennai
                                </li>
                                <li>
                                    <span className='bold'>DNB in General Surgery</span> from the National Board of Examination
                                </li>
                                <li>
                                    <span className='bold'>MS in General Surgery</span> from PSG Institute of Medical Sciences and Research, Coimbatore, where she graduated as batch topper
                                </li>
                                <li>
                                    <span className='bold'>MBBS</span> from Kasturba Medical College, Manipal
                                </li>
                            </ul>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}