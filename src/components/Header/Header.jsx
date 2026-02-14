import './Header.scss'
import Button from '../Button/Button'
import Link from '../Link/Link'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'

import { motion, easeInOut } from 'motion/react'

export default function Header() {
    const location = useLocation()
    const navigate = useNavigate()

    const sectionAnimationVariants = {
        initial: {
            opacity: 0,
        },
        animate: {
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 1000,
                damping: 70,
                duration: 0.4
            }
        }
    }

    // Function to handle navigation from gallery to home sections
    const handleSectionNavigation = (sectionId) => {
        if (location.pathname === '/gallery') {
            // Navigate to home first, then scroll to section
            navigate('/')
            setTimeout(() => {
                const element = document.getElementById(sectionId)
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' })
                }
            }, 100) // Small delay to ensure home page is loaded
        }
        // If already on home page, the Link component will handle scrolling
    }

    return (
        <div className="Header">
            <motion.div className="header-container"
                variants={sectionAnimationVariants}
                initial="initial"
                whileInView={"animate"}
                viewport={{once: true}}
            >
                <div className="links">
                    {location.pathname === '/' ? (
                        // On home page, use regular Link components for smooth scrolling
                        <>
                            <Link text={"About"} navTo={"about"}/>
                            <Link text={"Areas of Expertise"} navTo={"expertise"}/>
                            <Link text={"Consulting"} navTo={"consulting"}/>
                            <Link text={"Dr Banu's Clinic"} navTo={"clinic"}/>
                            <Link text={"FAQ"} navTo={"faq"}/>
                            <motion.div
                                whileHover={{color: "#ffffff"}}
                            >
                            <RouterLink 
                                to="/gallery" 
                                className="header-router-link"
                                whileHover={{color: "#ffffff"}}
                            >
                                    Gallery
                            </RouterLink>
                            </motion.div>
                            <Link text={"Contact"} navTo={"contact"}/>
                        </>
                    ) : (
                        // On gallery page, use navigation that goes to home first
                        <>
                            <div className="header-nav-link" onClick={() => handleSectionNavigation('about')}>About</div>
                            <div className="header-nav-link" onClick={() => handleSectionNavigation('expertise')}>Areas of Expertise</div>
                            <div className="header-nav-link" onClick={() => handleSectionNavigation('consulting')}>Consulting</div>
                            <div className="header-nav-link" onClick={() => handleSectionNavigation('clinic')}>Dr Banu's Clinic</div>
                            <div className="header-nav-link" onClick={() => handleSectionNavigation('faq')}>FAQ</div>
                            <RouterLink to="/gallery" className="header-router-link">Gallery</RouterLink>
                            <div className="header-nav-link" onClick={() => handleSectionNavigation('contact')}>Contact</div>
                        </>
                    )}
                </div>
                {location.pathname === '/' ? (
                    <Link navTo={"contact"}><Button text={"Book an Appointment"}/></Link>
                ) : (
                    <div onClick={() => handleSectionNavigation('contact')}>
                        <Button text={"Book an Appointment"}/>
                    </div>
                )}
            </motion.div>
        </div>
    )
}