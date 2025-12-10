# Glossary of Terms

This glossary defines key terms used throughout the Physical AI & Humanoid Robotics course.

## A

**Affordance** - The possibility for action that an object or environment provides to an agent. For example, a chair affords sitting, a door affords opening.

**Artificial General Intelligence (AGI)** - Hypothetical AI that possesses the general intelligence of a human being, with the ability to understand, learn, and apply knowledge across a wide range of tasks.

## B

**Behavior Tree** - A hierarchical control structure used in robotics and AI to model complex behaviors. It organizes tasks in a tree structure of nodes that can be either control nodes or execution nodes.

**Bipedal Locomotion** - The act of walking on two legs, which is particularly challenging for humanoid robots due to balance and coordination requirements.

## C

**Capsule Network** - A type of neural network that aims to better represent spatial relationships between features in a data set, potentially more robust to viewpoint changes than traditional CNNs.

**Computer Vision** - A field of artificial intelligence that trains computers to interpret and understand the visual world. Using digital images from cameras and videos and deep learning models, machines can accurately identify and classify objects—and then react to what they “see.”

**Convolutional Neural Network (CNN)** - A class of deep neural networks most commonly applied to analyzing visual imagery. They are specifically designed to process pixel data.

## D

**Deep Learning** - A subset of machine learning that uses artificial neural networks with multiple layers to model and understand complex patterns in datasets.

**Digital Twin** - A virtual representation of a physical object or system that spans its lifecycle, is updated with real-time data, and uses simulation, machine learning and reasoning to help decision making.

**Domain Randomization** - A technique in reinforcement learning and robotics where multiple parameters of a simulation are randomized to train more robust policies that transfer to the real world.

## E

**Embodied AI** - Artificial intelligence that is situated in a physical body (such as a robot) and interacts with the real world. The physical constraints of the body influence the AI's behavior and learning.

**Embodied Cognition** - The theory that many features of cognition, whether human or otherwise, are shaped by aspects of the entire body of the organism, including the brain.

## F

**Forward Kinematics** - The use of kinematic equations to compute the position of the end-effector from specified values of joint parameters.

**Freespace** - The area in an environment that is available for robot navigation, excluding occupied or forbidden areas.

## G

**Gazebo** - An open-source 3D robotics simulator that provides physics simulation, realistic rendering, and a wealth of robot models and environments.

**Generalization** - The ability of a machine learning model to perform well on data it hasn't seen before, rather than just memorizing the training data.

## H

**Human-Robot Interaction (HRI)** - A field of study dedicated to understanding, designing, and evaluating robotic systems for human use.

**Homing** - The process of initializing the position of robot axes by moving to a known reference point.

## I

**Inverse Kinematics** - The mathematical process of calculating the variable joint parameters needed to place the end of a kinematic chain, such as a robot manipulator or animation character, in a given position and orientation.

**IoT (Internet of Things)** - A system of interrelated computing devices, mechanical and digital machines provided with unique identifiers (UIDs) and the ability to transfer data over a network without requiring human-to-human or human-to-computer interaction.

**Isaac Sim** - NVIDIA's robotics simulation application based on NVIDIA Omniverse, designed for developing and testing AI-based robotics applications.

## K

**Kinematics** - The branch of mechanics concerned with the motion of objects without reference to the forces that cause the motion.

**Kinesthetic Teaching** - Programming a robot by physically guiding its motion to demonstrate desired tasks.

## L

**Language Model** - A probability distribution over sequences of words, used to predict the next word in a sequence.

**Legged Locomotion** - The act of moving on legs, which is particularly challenging for robots due to the need for dynamic balance.

**LiDAR (Light Detection and Ranging)** - A remote sensing method that uses light in the form of a pulsed laser to measure distances and create high-resolution maps.

**Loss Function** - A function that maps an event or values of one or more variables onto a real number intuitively representing some "cost" associated with the event.

## M

**Machine Learning** - A method of data analysis that automates analytical model building using algorithms that iteratively learn from data.

**Manipulation** - The skillful handling, controlling, or using of objects, typically with the hands.

**Middleware** - Software that provides services to software applications beyond those available from the operating system, commonly used in robotics to connect different components.

## N

**Neural Network** - A series of algorithms that endeavors to recognize underlying relationships in a set of data through a process that mimics how the human brain operates.

**Non-holonomic Constraint** - A type of constraint that restricts the possible velocities of a system, common in wheeled robots that cannot move sideways.

## O

**Omnidirectional Robot** - A robot that can move in any direction regardless of the heading of the robot.

**Omniverse** - NVIDIA's open platform for 3D design collaboration and virtual world simulation.

**Operational Space** - The space in which the robot's task is naturally expressed, typically the Cartesian space where the end effector operates.

## P

**Path Planning** - The computational process of finding a valid sequence of configurations to move from an initial state to a goal state.

**Perception** - The ability to interpret sensory information to understand the environment.

**PID Controller** - A control loop mechanism employing feedback that is widely used in industrial control systems and robotics.

**Probabilistic Robotics** - An approach to robotics that explicitly accounts for uncertainty in sensing and acting.

## Q

**Q-Learning** - A model-free reinforcement learning algorithm to learn quality of actions telling an agent what action to take under what circumstances.

**Quaternion** - A mathematical notation for representing orientations and rotations of objects in three-dimensional space.

## R

**Reinforcement Learning** - A type of machine learning where an agent learns to make decisions by performing actions and receiving rewards or penalties.

**Robot Operating System (ROS) 2** - Flexible framework for writing robot software that provides a collection of tools, libraries, and conventions for building complex and robust robot behaviors easily across a diversity of robot hardware.

**ROS 2** - The second generation of the Robot Operating System, redesigned for production environments with improved real-time capabilities, security, and scalability.

**ROS 2 Architecture** - The middleware-based architecture for distributed robotic systems using Data Distribution Service (DDS) for communication.

**ROS 2 Control** - A framework for real-time hardware interfaces and robot controller management in ROS 2.

**ROS 2 Launch** - The system for starting and configuring multiple ROS 2 nodes and processes simultaneously.

**ROS 2 Node** - A process that performs computation in a ROS 2 system. Nodes are the fundamental building blocks of a ROS 2 application.

**ROS 2 Parameter** - A way to configure ROS 2 nodes at runtime without recompiling the code.

**ROS 2 Topic** - Named buses over which nodes exchange messages in a publish-subscribe communication pattern.

**ROS 2 Service** - Request-response communication pattern in ROS 2, synchronous communication between nodes.

**ROS 2 Action** - Goal-feedback-result communication pattern for long-running tasks in ROS 2.

**ROS 2 Package** - A modular unit of organization in ROS 2 that contains libraries, executables, scripts, or other artifacts.

**Reactive System** - A system that responds directly to environmental stimuli without maintaining an explicit internal state model of the world.

**Rigid Body** - An idealization of a solid body in which deformation is neglected, used extensively in physics simulation.

**ROS 2 Transform (TF2)** - The system for managing coordinate frame transformations in ROS 2.

## S

**Sensor Fusion** - The process of combining data from multiple sensors to obtain more accurate and reliable information than could be obtained from any single sensor alone.

**Sim-to-Real Transfer** - The process of transferring policies, models, or behaviors trained in simulation to real-world robots.

**SLAM (Simultaneous Localization and Mapping)** - The computational problem of constructing or updating a map of an unknown environment while simultaneously keeping track of an agent's location within it.

**State Estimation** - The process of computing the state of a system (position, velocity, etc.) from noisy sensor measurements.

**Supervised Learning** - A type of machine learning where the model learns from labeled training data.

## T

**Task Planning** - The process of decomposing high-level goals into sequences of executable actions.

**Teleoperation** - The remote operation of a robot by a human operator.

**Trajectory** - A path of motion with associated timing information, specifying not just where the robot should go but when it should be at each point.

**Transformer** - A type of deep learning model architecture that uses self-attention mechanisms to weigh input data differently depending on the context.

## U

**URDF (Unified Robot Description Format)** - An XML format for representing a robot model, including kinematic and dynamic properties.

**Unified Field Theory of AI** - An emerging concept referring to AI systems that can perform multiple types of tasks (vision, language, action) within a single architecture.

**Unity** - A cross-platform game engine that can be used for creating realistic simulation environments for robotics.

**Universal Approximation Theorem** - A theorem stating that a feed-forward network with a single hidden layer containing a finite number of neurons can approximate any continuous function.

## V

**VLA (Vision-Language-Action)** - A unified model architecture that jointly processes visual, linguistic, and action information to enable robots to understand natural language commands, perceive their environment visually, and execute appropriate physical actions.

**Virtual Reality (VR)** - A computer-generated simulation of an environment that can be interacted with in a seemingly real or physical way.

**Vision-Language Model** - An AI model that jointly learns representations of visual and textual information.

## W

**Waypoint** - A reference point in physical space used for navigation that is defined in terms of coordinates relative to a reference frame.

**Whole-Body Control** - A control approach considering the full dynamics of a robot, including all joints and the floating base, particularly important for humanoid robots.

## X, Y, Z

**Zero-shot Learning** - A problem setup in machine learning where the goal is to learn a classifier that can predict classes that were not seen in the training data.