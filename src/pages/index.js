import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className="hero__subtitle">{siteConfig.tagline}</p>

        {/* Book Cover Section */}
        <div className={styles.bookCover}>
          <img
            src="img/book-cover.jpg"
            alt="Physical AI & Humanoid Robotics Book Cover"
            className={styles.coverImage} height={100} width={100}
          />
        </div>

        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/foundations/f1-what-is-physical-ai">
            Read the Book - 5 min ⏱️
          </Link>
        </div>
      </div>
    </header>
  );
}

// Module Cards Component
function ModuleCard({ title, description, image, link }) {
  return (
    <div className={styles.moduleCard}>
      <div className={styles.cardImage}>
        <img src={image} alt={title} />
      </div>
      <div className={styles.cardContent}>
        <h3>{title}</h3>
        <p>{description}</p>
        <Link className="button button--primary" to={link}>
          Learn More
        </Link>
      </div>
    </div>
  );
}

function ModuleCards() {
  const modules = [
    {
      title: 'Foundations',
      description: 'Introduction to Physical AI and fundamental concepts needed to understand humanoid robotics.',
      image: 'img/module-foundations.jpg',
      link: '/docs/foundations/f1-what-is-physical-ai'
    },
    {
      title: 'Module 1 - ROS2',
      description: 'Robot Operating System 2 fundamentals, architecture, and practical implementation.',
      image: 'img/module-ros2.jpg',
      link: '/docs/module1-ros2/1.1-introduction-ros2-architecture'
    },
    {
      title: 'Module 2 - Digital Twin',
      description: 'Creating and implementing digital twin technology for humanoid robots.',
      image: 'img/module-digital-twin.jpg',
      link: '/docs/module2-digital-twin/2.1-digital-twins-physical-ai'
    },
    {
      title: 'Module 3 - AI Brain',
      description: 'Advanced AI algorithms and neural networks for robotic decision making.',
      image: 'img/module-ai-brain.jpg',
      link: '/docs/module3-ai-brain/3.1-introduction-isaac-sim-omniverse'
    },
    {
      title: 'Module 4 - VLA Systems',
      description: 'Vision-Language-Action models for human-robot interaction.',
      image: 'img/module-vla.jpg',
      link: '/docs/module4-vla/4.1-what-is-vla'
    }
  ];

  return (
    <section className={styles.modulesSection}>
      <div className="container">
        <h2 className={styles.sectionTitle}>Book Modules</h2>
        <div className={styles.modulesGrid}>
          {modules.map((module, index) => (
            <ModuleCard
              key={index}
              title={module.title}
              description={module.description}
              image={module.image}
              link={module.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title}`}
      description="Bridging Digital Intelligence with Real-World Robotic Action">
      <HomepageHeader />
      <main>
        <ModuleCards />
      </main>
    </Layout>
  );
}