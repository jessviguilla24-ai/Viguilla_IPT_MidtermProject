import { motion } from 'framer-motion';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        'Python (for backend programming)',
        'JavaScript (Node.js – server-side development)',
        'Java (backend applications)'
      ]
    },
    {
      title: 'APIs & Server-Side Concepts',
      skills: [
        'RESTful API development',
        'Server-side logic implementation',
        'Request handling and routing'
      ]
    },
    {
      title: 'Databases',
      skills: [
        'MySQL (relational database management)',
        'PostgreSQL (basic database operations)',
        'Writing queries and managing data'
      ]
    },
    {
      title: 'Best Practices & Development Concepts',
      skills: [
        'MVC architecture (Model-View-Controller)',
        'Writing clean and maintainable code',
        'Debugging and error handling'
      ]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Skills & Expertise
        </motion.h2>

        <motion.div
          className="skills-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h3>{category.title}</h3>
              <ul>
                {category.skills.map((skill, skillIndex) => (
                  <motion.li
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: (categoryIndex * 0.1) + (skillIndex * 0.05), duration: 0.3 }}
                    viewport={{ once: true }}
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;