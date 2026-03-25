import { motion } from 'framer-motion';
import profileImg from '../assets/me.jpg.png';
import './Home.css';

const Home = () => {
  return (
    <section id="home" className="home">
      <div className="home-container">
        <motion.div
          className="home-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="profile-section">
            <motion.div
              className="profile-image"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <img
                src={profileImg}
                alt="Profile"
                className="profile-photo"
              />
            </motion.div>
            <div className="text-content">
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                Hello, I'm Jess Viguilla
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                I am a passionate learner exploring technology and building digital projects step by step. I am a student and aspiring developer who enjoys learning how technology works. I am a programmer who manages backend development, focusing on server-side logic, data handling, and application functionality. I apply my knowledge through real projects that help me practice my skills and gain experience. By working on these projects, I continue to improve and learn more about development. I enjoy learning new tools and enhancing my skills through hands-on experience.
              </motion.p>
            </div>
          </div>

          <motion.div
            className="info-grid"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <div className="info-item">
              <h3>Interests & Goals</h3>
              <p>I am currently focused on backend development, where I manage server-side logic, databases, and application functionality. I also find front-end development very interesting because it allows me to see how users interact with websites and applications. In the near future, I plan to explore designing web applications, combining both backend and frontend skills to create complete, functional, and user-friendly systems. I enjoy learning new tools and technologies, practicing what I learn through small projects, and improving my skills by solving real-world problems. I am always motivated to grow as a developer and take on new challenges that help me learn more about IT and web development.</p>
            </div>
            <div className="info-item">
              <h3>Biggest Accomplishment</h3>
              <p>Completing my first programming projects was an exciting and important step in my learning journey. Through these projects, I was able to understand the basics of web development, including how websites and applications are built, how the front-end and back-end work together, and how to solve real coding problems. Working on these projects helped me practice my skills, gain confidence, and see the results of my work in a real way. It also motivated me to continue learning more advanced technologies, explore new tools, and take on bigger projects in the future.</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;