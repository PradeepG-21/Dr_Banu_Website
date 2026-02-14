import Button from '../Button/Button'
import Link from '../Link/Link'
import './Clinic.scss'

import { motion, easeInOut } from 'motion/react'

export default function Clinic() {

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


    return (
        <div className="Clinic" id='clinic'>
            <motion.div className="clinic-container"
                variants={sectionAnimationVariants}
                initial="initial"
                whileInView={"animate"}
                viewport={{once: true, margin: "-10%"}}
            >
                <div className="map-container">
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.7660762590617!2d80.27184111257313!3d13.050556487218854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526700223346f3%3A0x8cc89bfdd8637c7f!2sDr.%20BANU%E2%80%99S%20CLINIC!5e0!3m2!1sen!2sin!4v1753613790562!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{border: 0, borderRadius: '20px'}}
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade" />
                </div>
                <div className="text-wrapper">
                    <div className="text-content">
                        <h2>Dr. Banu's Clinic</h2>
                        <h6>Dedicated Outpatient Cancer Care</h6>
                        <p>
                            Located in the heart of Triplicane, Chennai, Dr. Banu’s Clinic offers personalized outpatient care with a focus on surgical oncology. The clinic serves as a dedicated space for cancer screening, post-operative follow-ups, and expert second opinions, ensuring comprehensive care in a private and comfortable setting.
                        </p>
                        <p>
                            Dr. Banu brings her expertise in head and neck, thoracic, breast, gastrointestinal, gynecological, urological, and musculoskeletal oncology to each consultation. The clinic also provides consultation for advanced techniques like Chemoport Insertions, PIPAC and HIPEC procedures.
                        </p>
                        <p>
                            Clinic Hours: Monday to Saturday | 5:00 pm to 9:00 pm
                        </p>
                        <p>
                            Address: 79/37, Dr Natesan Rd, Sudandira Nagar, Triplicane, Chennai, Tamil Nadu 600005
                        </p>
                    </div>
                    <Link navTo={"contact"}><Button text={"Book an Appointment"}/></Link>
                </div>
            </motion.div>
        </div>
    )
}