import './Accordion.scss'
import { Plus, Minus } from 'phosphor-react'
import { motion, AnimatePresence } from 'motion/react'

export default function Accordion({question, answer, isOpen, onClick}) {
    return (
        <div className="Accordion">
            <div className="heading-wrap" onClick={onClick} style={{cursor: 'pointer'}}>
                <h6>{question}</h6>

                <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                    <Plus size={20} weight='bold' />
                </motion.div>
            </div>
            
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        className="accordion-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ 
                            duration: 0.3, 
                            ease: "easeInOut",
                            opacity: { duration: 0.2 }
                        }}
                        style={{ overflow: "hidden" }}
                    >
                        <motion.p
                            initial={{ y: -10 }}
                            animate={{ y: 0 }}
                            transition={{ delay: 0.1, duration: 0.2 }}
                        >
                            {answer}
                        </motion.p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}