import './Card.scss'
import { motion } from 'motion/react'

export default function Card({heading_text, content}) {
    return (
        <motion.div className="Card"
        
            whileHover={{backgroundColor: '#c7c7c7'}}
        
        >

            <div className="card-container">
                <div className="card-text">
                    <h5>
                        {heading_text}
                    </h5>

                    <p>
                        {content}
                    </p>
                </div>
            </div>
        </motion.div>
    )
}