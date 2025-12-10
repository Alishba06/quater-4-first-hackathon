
# Appendix A: Units Conversions and Standard Values

This appendix provides common unit conversions and standard values frequently used in Physical AI and humanoid robotics applications.

## Physical Constants

| Constant | Symbol | Value | Units |
|----------|--------|-------|-------|
| Gravitational Acceleration | g | 9.80665 | m/s² |
| Standard Gravity | g₀ | 9.80665 | m/s² |
| Speed of Light | c | 299,792,458 | m/s |
| Standard Atmospheric Pressure | P₀ | 101,325 | Pa |
| Earth's Magnetic Field | B | 2.5 × 10⁻⁵ to 6.5 × 10⁻⁵ | T |

## Unit Conversion Tables

### Length
| From Unit | To Meter | To Centimeter | To Millimeter | To Foot | To Inch |
|-----------|----------|---------------|---------------|---------|---------|
| Meter (m) | 1 | 100 | 1000 | 3.28084 | 39.3701 |
| Centimeter (cm) | 0.01 | 1 | 10 | 0.0328084 | 0.393701 |
| Millimeter (mm) | 0.001 | 0.1 | 1 | 0.00328084 | 0.0393701 |
| Foot (ft) | 0.3048 | 30.48 | 304.8 | 1 | 12 |
| Inch (in) | 0.0254 | 2.54 | 25.4 | 0.0833333 | 1 |

### Mass
| From Unit | To Kilogram | To Gram | To Pound | To Ounce |
|-----------|--------------|---------|----------|----------|
| Kilogram (kg) | 1 | 1000 | 2.20462 | 35.274 |
| Gram (g) | 0.001 | 1 | 0.00220462 | 0.035274 |
| Pound (lb) | 0.453592 | 453.592 | 1 | 16 |
| Ounce (oz) | 0.0283495 | 28.3495 | 0.0625 | 1 |

### Force
| From Unit | To Newton | To Dyne | To Pound-force |
|-----------|-----------|---------|----------------|
| Newton (N) | 1 | 100,000 | 0.224809 |
| Dyne | 1×10⁻⁵ | 1 | 2.24809×10⁻⁶ |
| Pound-force (lbf) | 4.44822 | 444,822 | 1 |

### Torque
| From Unit | To N⋅m | To lb⋅in | To kg⋅cm |
|-----------|--------|----------|----------|
| Newton-meter (N⋅m) | 1 | 8.85075 | 10.1972 |
| Pound-inch (lb⋅in) | 0.112985 | 1 | 1.15212 |
| Kilogram-centimeter (kg⋅cm) | 0.0980665 | 0.867962 | 1 |

### Angular Measurement
| From Unit | To Radian | To Degree | To Revolution |
|-----------|-----------|-----------|---------------|
| Radian (rad) | 1 | 57.2958 | 0.159155 |
| Degree (°) | 0.0174533 | 1 | 0.00277778 |
| Revolution (rev) | 6.28319 | 360 | 1 |

## Common Robotics Values

### Typical Robot Dimensions
| Robot Type | Height | Weight Range | Typical Values |
|------------|--------|--------------|----------------|
| Small Mobile Robot | 0.1-0.5 m | 1-5 kg | TurtleBot: 0.43m, 3.2kg |
| Humanoid (Small) | 0.8-1.2 m | 10-30 kg | NAO: 0.58m, 5.2kg |
| Humanoid (Adult) | 1.5-1.8 m | 50-100 kg | Atlas: 1.8m, 80kg |
| Industrial Arm | 0.5-2 m | 10-200 kg | UR5: 0.85m, 18kg |

### Sensor Ranges
| Sensor Type | Typical Range | Unit |
|-------------|---------------|------|
| LIDAR (2D) | 0.1 - 30 | m |
| LIDAR (3D) | 0.1 - 150 | m |
| Ultrasonic | 0.02 - 4 | m |
| IR Distance | 0.02 - 2 | m |
| Camera FOV (Horizontal) | 40 - 120 | degrees |
| IMU Accelerometer | ±2 to ±16 | g |
| IMU Gyroscope | ±250 to ±2000 | °/s |

### Actuator Specifications
| Actuator Type | Torque Range | Speed Range | Applications |
|---------------|--------------|-------------|--------------|
| Servo Motor (Small) | 0.1 - 10 | 0.1 - 100 | Robot arms, joints |
| Servo Motor (Large) | 10 - 100 | 0.01 - 10 | Heavy-duty applications |
| DC Motor (Wheel) | 0.5 - 50 | 10 - 1000 | Mobile robots |
| Linear Actuator | 10 - 1000 | 0.001 - 0.1 | Precise positioning |

## Coordinate Systems

### ROS Standard Axes
- X: Forward (positive X points forward)
- Y: Left (positive Y points to the left)
- Z: Up (positive Z points upward)

### Joint Limits for Humanoid Robots (Approximate)
| Joint | Min Angle | Max Angle | Common Ranges (degrees) |
|-------|-----------|-----------|------------------------|
| Neck Pitch | -30 | +30 | [-30, +30] |
| Neck Yaw | -45 | +45 | [-45, +45] |
| Shoulder Pitch | -180 | +180 | [-90, +180] |
| Shoulder Roll | -90 | +90 | [-90, +90] |
| Elbow | 0 | +150 | [0, +150] |
| Hip Pitch | -100 | +50 | [-100, +50] |
| Knee | 0 | +150 | [0, +150] |
| Ankle Pitch | -30 | +30 | [-30, +30] |

## Common Material Properties

### Density of Common Materials
| Material | Density | Units |
|----------|---------|-------|
| Aluminum | 2700 | kg/m³ |
| Steel | 7850 | kg/m³ |
| Plastic (ABS) | 1000-1200 | kg/m³ |
| Carbon Fiber | 1500-1800 | kg/m³ |
| Rubber | 1100 | kg/m³ |

### Coefficient of Friction
| Surface Pair | Static μ | Dynamic μ |
|--------------|----------|-----------|
| Steel on Steel | 0.74 | 0.57 |
| Rubber on Concrete | 1.0 | 0.8 |
| Wood on Wood | 0.25-0.5 | 0.2 |
| Ice on Ice | 0.1 | 0.03 |

## Conversion Formulas

### Angular Velocity to RPM
RPM = (Angular Velocity in rad/s) × (60 / 2π)

### Linear Velocity from Wheel Radius and Angular Velocity
Linear Velocity (m/s) = Wheel Radius (m) × Angular Velocity (rad/s)

### Torque from Force and Radius
Torque (N⋅m) = Force (N) × Radius (m)

### Power Calculation
Power (W) = Torque (N⋅m) × Angular Velocity (rad/s)

## Temperature Scales
| From Scale | To Celsius | To Kelvin | To Fahrenheit |
|------------|------------|-----------|---------------|
| Celsius (°C) | 1 (°C) | °C + 273.15 | (°C × 9/5) + 32 |
| Kelvin (K) | K - 273.15 | 1 (K) | ((K - 273.15) × 9/5) + 32 |
| Fahrenheit (°F) | (°F - 32) × 5/9 | ((°F - 32) × 5/9) + 273.15 | 1 (°F) |

## Prefixes for SI Units
| Prefix | Symbol | Factor | Example |
|--------|--------|--------|---------|
| Tera | T | 10¹² | Terabyte |
| Giga | G | 10⁹ | Gigabyte |
| Mega | M | 10⁶ | Megahertz |
| Kilo | k | 10³ | Kilogram |
| Hecto | h | 10² | Hectometer |
| Deca | da | 10¹ | Decameter |
| Base Unit | - | 1 | Meter |
| Deci | d | 10⁻¹ | Decimeter |
| Centi | c | 10⁻² | Centimeter |
| Milli | m | 10⁻³ | Millisecond |
| Micro | μ | 10⁻⁶ | Micrometer |
| Nano | n | 10⁻⁹ | Nanosecond |
| Pico | p | 10⁻¹² | Picofarad |

This appendix provides essential reference values for designing, testing, and validating Physical AI and humanoid robotics systems. Values are approximate and may vary based on specific implementations and materials used.