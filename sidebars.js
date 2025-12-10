// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Foundations',
      items: [
        'foundations/f1-what-is-physical-ai',
        'foundations/f2-embodied-intelligence',
        'foundations/f3-digital-vs-physical-ai',
        'foundations/f4-sensor-overview',
        'foundations/f5-humanoid-landscape',
        'foundations/f6-humanoids-in-human-worlds',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Module 1 - ROS2',
      items: [
        'module1-ros2/1.1-introduction-ros2-architecture',
        'module1-ros2/1.2-nodes-topics-services-actions',
        'module1-ros2/1.3-rclpy-python-agents',
        'module1-ros2/1.4-urdf-building-robot-description',
        'module1-ros2/1.5-launch-files-parameters-communication',
        'module1-ros2/1.6-mini-project-ros2-control-pipeline',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Module 2 - Digital Twin',
      items: [
        'module2-digital-twin/2.1-digital-twins-physical-ai',
        'module2-digital-twin/2.2-gazebo-setup-physics',
        'module2-digital-twin/2.3-urdf-sdf-simulation',
        'module2-digital-twin/2.4-sensor-simulation',
        'module2-digital-twin/2.5-unity-high-fidelity-visualization',
        'module2-digital-twin/2.6-mini-project-humanoid-simulation',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Module 3 - AI Brain',
      items: [
        'module3-ai-brain/3.1-introduction-isaac-sim-omniverse',
        'module3-ai-brain/3.2-synthetic-data-generation',
        'module3-ai-brain/3.3-isaac-ros-hardware-accelerated-perception',
        'module3-ai-brain/3.4-nav2-path-planning-humanoid-locomotion',
        'module3-ai-brain/3.5-reinforcement-learning-control',
        'module3-ai-brain/3.6-sim-to-real-transfer-techniques',
        'module3-ai-brain/3.7-mini-project-perception-pipeline',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Module 4 - VLA Systems',
      items: [
        'module4-vla/4.1-what-is-vla',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Hardware Specifications',
      items: [
        'hardware-specs/workstation-specs',
        'hardware-specs/jetson-orin-kits',
        'hardware-specs/sensors',
        'hardware-specs/robot-options',
        'hardware-specs/cloud-architecture',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Capstone Project',
      items: [
        'capstone/capstone-overview',
        'capstone/voice-command-implementation',
        'capstone/planning-system',
        'capstone/navigation-implementation',
        'capstone/object-identification',
        'capstone/manipulation-implementation',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Appendices',
      items: [
        'appendices/appendix-a-units-conversions',
        'appendices/appendix-b-robotics-standards',
        'appendices/appendix-c-troubleshooting',
      ],
      collapsed: true,
    },
    {
      type: 'link',
      label: 'Glossary',
      href: '/docs/glossary',
    },
    {
      type: 'link',
      label: 'References',
      href: '/docs/references',
    },
    {
      type: 'link',
      label: 'Quickstart Guide',
      href: '/docs/quickstart',
    },
  ],
};

module.exports = sidebars;