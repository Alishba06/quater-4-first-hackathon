# Data Model: Physical AI & Humanoid Robotics Book

## Overview

This document outlines the key data structures and relationships for the Physical AI & Humanoid Robotics book project. While this is primarily a documentation project, we'll define the key conceptual models and metadata structures.

## Key Entities

### 1. Book
- **ID**: Unique identifier for the book
- **Title**: Physical AI & Humanoid Robotics
- **Subtitle**: Bridging Digital Intelligence with Real-World Robotic Action
- **Author(s)**: [To be defined]
- **Version**: Current version of the book
- **WordCount**: Total word count
- **TargetGradeLevel**: Flesch-Kincaid grade level (10-12)
- **Format**: Docusaurus Markdown
- **PublicationStatus**: Draft, In Review, Published

### 2. Module
- **ID**: Unique identifier for the module
- **Number**: Module number (1-4)
- **Title**: Name of the module
- **Description**: Brief description of the module
- **FocusArea**: Main topic (e.g., "ROS 2", "Digital Twin")
- **WeekRange**: Estimated weeks to complete
- **Chapters**: Collection of chapter IDs
- **LearningObjectives**: List of objectives for the module
- **Assessment**: Type of assessment at end of module

### 3. Chapter
- **ID**: Unique identifier for the chapter
- **ModuleID**: Parent module
- **Number**: Chapter number within module
- **Title**: Name of the chapter
- **WordCount**: Number of words (1000-2500)
- **Prerequisites**: Prerequisites from previous chapters/modules
- **LearningObjectives**: List of objectives for the chapter
- **TheoryContent**: Theoretical content of the chapter
- **HandsOnLabs**: List of hands-on exercises
- **CodeExamples**: List of code example references
- **Diagrams**: List of diagram references
- **Checklists**: List of checklists in the chapter
- **TroubleshootingNotes**: List of troubleshooting notes
- **References**: List of APA-style references
- **Exercises**: Practice problems at end of chapter

### 4. Topic
- **ID**: Unique identifier for the topic
- **ChapterID**: Parent chapter
- **Title**: Name of the topic
- **Content**: Detailed content for the topic
- **Type**: Theory, Hands-on, Code, Exercise, etc.

### 5. CodeExample
- **ID**: Unique identifier for the code example
- **ChapterID**: Parent chapter
- **Title**: Brief description of the code
- **Language**: Programming language (e.g., Python, C++)
- **Code**: The actual code content
- **Description**: Explanation of the code
- **Dependencies**: External dependencies required
- **ExpectedOutput**: What the code should produce
- **ValidationSteps**: Steps to verify the code works

### 6. Diagram
- **ID**: Unique identifier for the diagram
- **ChapterID**: Parent chapter
- **Title**: Brief description of the diagram
- **Type**: Mermaid, Image, ASCII, etc.
- **Description**: Explanation of the diagram
- **AltText**: Accessibility text for the image

### 7. LearningObjective
- **ID**: Unique identifier for the learning objective
- **ParentID**: Parent entity (Chapter, Module, or Book)
- **ParentType**: Type of parent (Chapter, Module, or Book)
- **Description**: Detailed description of the objective
- **Type**: Knowledge, Comprehension, Application, Analysis, Synthesis, Evaluation

### 8. HandsOnLab
- **ID**: Unique identifier for the hands-on lab
- **ChapterID**: Parent chapter
- **Title**: Name of the lab
- **Description**: Detailed description of the lab
- **RequiredTools**: List of tools needed for the lab
- **Prerequisites**: Prerequisites to complete the lab
- **Steps**: Step-by-step instructions
- **ExpectedOutcome**: What the student should achieve
- **TroubleshootingTips**: Common issues and solutions

### 9. Reference
- **ID**: Unique identifier for the reference
- **ChapterID**: Parent chapter
- **CitationType**: Book, Journal, Conference, Web, etc.
- **APAFormat**: Full APA-formatted citation
- **URL**: If available online
- **AccessDate**: Date accessed for online resources
- **Summary**: Brief summary of the reference content

### 10. Assessment
- **ID**: Unique identifier for the assessment
- **ParentID**: Parent entity (Chapter, Module, or Book)
- **ParentType**: Type of parent (Chapter, Module, or Book)
- **Type**: Quiz, Assignment, Project, Capstone
- **Questions**: List of assessment questions/items
- **Rubric**: Grading rubric for the assessment
- **ExpectedTime**: Estimated time to complete

## Relationships

### Book contains Modules
- One Book to Many Modules (1:M)
- Module has a foreign key reference to Book

### Module contains Chapters
- One Module to Many Chapters (1:M)
- Chapter has a foreign key reference to Module

### Chapter contains Topics
- One Chapter to Many Topics (1:M)
- Topic has a foreign key reference to Chapter

### Chapter contains CodeExamples
- One Chapter to Many CodeExamples (1:M)
- CodeExample has a foreign key reference to Chapter

### Chapter contains Diagrams
- One Chapter to Many Diagrams (1:M)
- Diagram has a foreign key reference to Chapter

### Chapter contains References
- One Chapter to Many References (1:M)
- Reference has a foreign key reference to Chapter

### Chapter contains HandsOnLabs
- One Chapter to Many HandsOnLabs (1:M)
- HandsOnLab has a foreign key reference to Chapter

## State Transitions

### Content Development States
- Draft → In Review → Approved → Published
- For each content entity (Chapter, Module, etc.)

### Student Progress States
- Not Started → In Progress → Completed → Assessed

## Validation Rules

### Book Level
- Total word count must be between 18,000 and 25,000
- Must have 4 modules (Foundations + 3 main modules)
- Each chapter must have between 1,000 and 2,500 words

### Module Level
- Each module must have at least 3 chapters
- Module must have defined learning objectives
- Module must include at least one hands-on lab

### Chapter Level
- Each chapter must include learning objectives
- Each chapter must include at least one code example
- Each chapter must include hands-on exercises
- Each chapter must include at least 3 references
- Each chapter must include a summary and checklist
- Each chapter must have 1,000-2,500 words

### CodeExample Level
- Each code example must have a description
- Each code example must have expected output
- Each code example must have validation steps
- Each code example must run in Ubuntu 22.04 + ROS 2 Humble environment

### Reference Level
- Each reference must be in APA format
- At least 50% of references must be from peer-reviewed sources
- Each reference must be cited in the text