import { motion } from 'framer-motion';
import './Reflection.css';

const Reflection = () => {
  // Reflection content can be hardcoded or fetched from an API if needed
  return (
    <section id="reflection" className="reflection">
      <div className="reflection-container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Reflection 
        </motion.h2>

        <motion.div
          className="reflection-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="reflection-section"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3>What are the concepts you’ve learned in our discussion in Full-stack development and React.js Framework?</h3>
            <p>Component-based architecture, state management with hooks, routing with React Router, API integration, responsive design, and backend fundamentals including Node.js, databases, and server-side patterns.</p>
          </motion.div>

          <motion.div
            className="reflection-section"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3>What are the concepts that you still want to learn further?</h3>
            <p>I want to learn more about the React framework, especially developing web-based systems, familiarizing myself with the core concepts, and understanding the full development flow from component design to data flow and state management. I also aim to deepen expertise in advanced state management, TypeScript, GraphQL, testing, and deployment pipelines.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Reflection;