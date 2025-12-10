# Quickstart Guide: Physical AI & Humanoid Robotics Book

## Overview

This quickstart guide provides a rapid setup pathway for readers to get started with the Physical AI & Humanoid Robotics book. This guide will help you set up your development environment to follow along with the examples in the book.

## Prerequisites

- A computer with at least 16GB RAM and an NVIDIA GPU (RTX 4070 Ti or better recommended)
- Administrative access to install software
- Basic understanding of command-line operations
- Familiarity with Python programming
- Basic Linux/Ubuntu knowledge

## System Requirements

### Minimum Configuration
- OS: Ubuntu 22.04 LTS (64-bit)
- CPU: 8-core processor (Intel i7 or AMD equivalent)
- RAM: 16 GB
- Storage: 100 GB free space
- GPU: NVIDIA GPU with CUDA support (RTX 3060 or better)

### Recommended Configuration
- OS: Ubuntu 22.04 LTS (64-bit)
- CPU: 16-core processor (Intel i9 or AMD equivalent)
- RAM: 32 GB or more
- Storage: 500 GB SSD
- GPU: NVIDIA RTX 4080 or better

## Environment Setup

### Step 1: Install Ubuntu 22.04
If you don't already have Ubuntu 22.04 LTS installed, you'll need to set it up. You can use a physical machine, virtual machine, or cloud instance.

### Step 2: Install ROS 2 Humble Hawksbill
```bash
# Set locale
locale  # check for UTF-8

sudo locale-gen en_US.UTF-8
sudo update-locale LANG=en_US.UTF-8

# Add ROS 2 apt repository
sudo apt update && sudo apt install -y software-properties-common
sudo add-apt-repository universe

# Add the repository to your sources list
curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key | sudo gpg --dearmor | sudo tee /usr/share/keyrings/ros-archive-keyring.gpg > /dev/null

echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] http://packages.ros.org/ros2/ubuntu $(. /etc/os-release && echo $UBUNTU_CODENAME) main" | sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null

# Install ROS 2
sudo apt update
sudo apt install -y ros-humble-desktop
sudo apt install -y python3-rosdep2
sudo apt install -y python3-colcon-common-extensions

# Initialize rosdep
sudo rosdep init
rosdep update

# Source ROS 2
echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc
source ~/.bashrc
```

### Step 3: Install Gazebo
```bash
sudo apt install ros-humble-gazebo-*
```

### Step 4: Install Development Tools
```bash
# Install Python tools
sudo apt install python3-pip python3-colcon-common-extensions

# Install Git
sudo apt install git

# Install VS Code (optional but recommended)
sudo snap install code --classic
```

### Step 5: Set up Workspace
```bash
# Create workspace directory
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws

# Source ROS
source /opt/ros/humble/setup.bash

# Build the workspace
colcon build --symlink-install
```

### Step 6: Install NVIDIA Isaac ROS Dependencies (if using Isaac)
```bash
# Install NVIDIA Container Toolkit
curl -s -L https://nvidia.github.io/nvidia-docker/gpgkey | sudo apt-key add -
distribution=$(. /etc/os-release;echo $ID$VERSION_ID)
curl -s -L https://nvidia.github.io/nvidia-docker/$distribution/nvidia-docker.list | sudo tee /etc/apt/sources.list.d/nvidia-docker.list

sudo apt-get update && sudo apt-get install -y nvidia-container-toolkit
sudo systemctl restart docker

# Log out and back in, or restart Docker daemon
sudo systemctl restart docker
```

## Running Your First Example

Once your environment is set up:

1. Create a new ROS 2 package:
```bash
cd ~/ros2_ws/src
ros2 pkg create --build-type ament_python my_robot_demo
cd ~/ros2_ws
colcon build --packages-select my_robot_demo
source install/setup.bash
```

2. Run a basic ROS 2 example:
```bash
# Terminal 1
source install/setup.bash
ros2 run demo_nodes_py talker

# Terminal 2
source install/setup.bash
ros2 run demo_nodes_py listener
```

If you see messages being passed between the talker and listener, your installation is successful!

## Troubleshooting

### Common Issues:

1. **ROS 2 commands not found**:
   - Ensure you've sourced the ROS 2 setup file: `source /opt/ros/humble/setup.bash`
   - Add the source command to your `.bashrc` file as shown in the installation script

2. **Gazebo fails to start**:
   - Check that you have proper graphics drivers installed
   - Verify your GPU supports OpenGL 3.3 or higher

3. **Python packages not found**:
   - Ensure you're using Python 3 (not Python 2)
   - Check that your Python environment is properly configured

4. **Permission errors during installation**:
   - Use `sudo` when installing system packages
   - Ensure you have admin access to your system

## Next Steps

After completing this quickstart guide, you're ready to begin working through the Physical AI & Humanoid Robotics book. The first module will introduce you to ROS 2 architecture and basic robotics concepts.

1. Proceed to Chapter 1.1: "Introduction to ROS 2 Architecture"
2. Follow along with the hands-on exercises
3. Practice with the provided code examples