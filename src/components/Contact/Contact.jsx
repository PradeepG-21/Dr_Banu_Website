import './Contact.scss'
import { InstagramLogo, LinkedinLogo, PhoneCall } from 'phosphor-react'
import { motion, easeInOut } from 'motion/react'

export default function Contact() {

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
        <div className="Contact" id='contact'>
            <motion.div className="contact-container"
                variants={sectionAnimationVariants}
                initial="initial"
                whileInView={"animate"}
                viewport={{once: true, margin: "-10%"}}
            >
                <div className="contact-header">
                    <h2>Contact Us</h2>
                </div>
                <div className='contacts'>
                    <div className="call icon-hover">
                        <PhoneCall size={25} />
                        8220989302 (Clinic)
                    </div>
                    <div className="call icon-hover">
                        <PhoneCall size={25} />
                        8870194159 (Personal)
                    </div>
                    <div className="call">
                        <a href='https://www.linkedin.com/in/banu-m-245859336/' target='#'>
                            <LinkedinLogo size={25} className='icon-hover click'/>
                        </a>
                        <a href='https://www.instagram.com/dr.mbanu/' target='#'>
                            <InstagramLogo size={25} className='icon-hover click'/>
                        </a>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}