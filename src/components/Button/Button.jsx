import './Button.scss'
import { motion } from 'motion/react'

export default function Button({text, variant, onClick}) {
    return (
        <motion.div className="button"
            whileHover={{backgroundColor: '#5CF28E'}}
        
        >
            <h6>{text}</h6>
        </motion.div>
    )
}