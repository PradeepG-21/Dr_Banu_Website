import './NavMenu.scss'
import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import Link from '../Link/Link'
import Button from '../Button/Button'
import { List } from 'phosphor-react'
import { AnimatePresence, motion } from 'motion/react'

export default function NavMenu() {

    const [menuOpen, setMenuOpen] = useState(false)
    const location = useLocation()
    const navigate = useNavigate()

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
        // Close menu after navigation
        setMenuOpen(false)
    }

    return (
        <div className="NavMenu">
            <List
                className='menu-button'
                size={25}
                onClick={() => {setMenuOpen(!menuOpen)}}
            />
            <AnimatePresence>
            {
                menuOpen && (
                    <motion.div className="menu-items"
                        initial={{scale: 0, opacity: 0}}
                        animate={{scale:1, opacity: 1}}
                        exit={{scale: 0, opacity: 0}}
                        transition={{duration: 0.2, type: "spring", stiffness: 1000,
                            damping: 90}}
                    
                    >
                        {location.pathname === '/' ? (
                            // On home page, use regular Link components for smooth scrolling
                            <>
                                <Link text={"About"} navTo={"about"} onClick={() => {setMenuOpen(!menuOpen)}}/>
                                <Link text={"Areas of Expertise"} navTo={"expertise"} onClick={() => {setMenuOpen(!menuOpen)}}/>
                                <Link text={"Consulting"} navTo={"consulting"} onClick={() => {setMenuOpen(!menuOpen)}}/>
                                <Link text={"Dr Banu's Clinic"} navTo={"clinic"} onClick={() => {setMenuOpen(!menuOpen)}}/>
                                <Link text={"FAQ"} navTo={"faq"} onClick={() => {setMenuOpen(!menuOpen)}}/>
                                <RouterLink 
                                    to="/gallery" 
                                    className="nav-router-link"
                                    onClick={() => {setMenuOpen(!menuOpen)}}
                                >
                                    Gallery
                                </RouterLink>
                                <Link text={"Contact"} navTo={"contact"} onClick={() => {setMenuOpen(!menuOpen)}}/>
                            </>
                        ) : (
                            // On gallery page, use navigation that goes to home first
                            <>
                                <div className="nav-router-link" onClick={() => handleSectionNavigation('about')}>About</div>
                                <div className="nav-router-link" onClick={() => handleSectionNavigation('expertise')}>Areas of Expertise</div>
                                <div className="nav-router-link" onClick={() => handleSectionNavigation('consulting')}>Consulting</div>
                                <div className="nav-router-link" onClick={() => handleSectionNavigation('clinic')}>Dr Banu's Clinic</div>
                                <div className="nav-router-link" onClick={() => handleSectionNavigation('faq')}>FAQ</div>
                                <RouterLink 
                                    to="/gallery" 
                                    onClick={() => {setMenuOpen(!menuOpen)}}
                                    className='nav-router-link'
                                >
                                    Gallery
                                </RouterLink>
                                <div className="nav-router-link" onClick={() => handleSectionNavigation('contact')}>Contact</div>
                            </>
                        )}
                        
                        {/* Book an Appointment button */}
                        {location.pathname === '/' ? (
                            <Link navTo={"contact"} onClick={() => {setMenuOpen(!menuOpen)}}>
                                <Button text={"Book an Appointment"}/>
                            </Link>
                        ) : (
                            <div onClick={() => handleSectionNavigation('contact')}>
                                <Button text={"Book an Appointment"}/>
                            </div>
                        )}
                    </motion.div>
                )
            }
            </AnimatePresence>
        </div>
    )
}