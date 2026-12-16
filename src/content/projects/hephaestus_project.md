---
title: Hephaestus
date: 2021-07-10T11:00:00Z
math: true
mermaid: true
pin: false
thumbnail: /assets/img/hephaestus/hephaestus-tb.png
image:
  src: /assets/img/hephaestus/hephaestus-tb.png
  # width:  750   # in pixels
  # height: 750   # in pixels
  alt: Hephaestus
description: "A 22-degree-of-freedom humanoid built at SENAI CIMATEC for robotics research with ROS."
tags: ["Humanoid Robotics", "ROS", "Robot Design"]
categories: ["Humanoid Robotics"]
category: "Humanoid Robotics"
team:
  - name: "Matheus França"
    role: "Engineer"
    avatar: "/assets/img/matheus_franca.jpeg"
    url: "https://www.linkedin.com/in/matheus-frança-b62044150"
  - name: "Breno Portela"
    role: "Engineer"
    avatar: "/assets/img/breno-portela.png"
    url: "https://www.linkedin.com/in/breno-portela-051270166/"
  - name: "Marco Reis"
    role: "Supervisor"
    avatar: "/assets/img/marco.jpg"
    url: "https://mhar-vell.github.io/portfolio/"
---

At SENAI CIMATEC, we developed Hephaestus, a humanoid robot with 22 degrees of freedom. Its mechanical design draws on the ROBOTIS [OP3](https://emanual.robotis.com/docs/en/platform/op3/getting_started/) and [OP2](https://emanual.robotis.com/docs/en/platform/op2/getting_started/). We used ROS to integrate the robot’s joints and stereo camera for research in robotics and computer vision.

![Hephaestus humanoid robot](/assets/img/hephaestus/hephaestus.png)
_Hephaestus in the final CAD_

## Components

The diagram below shows how the robot is divided. On the **head** block is the stereo camera (Mynt Eye S1030) and two controllers for changing the head orientation. The **arm** block has 6 actuators. The **spine** contains the robot's main electronics, with the controllers and the system's power supply (lipo 11.1v), in addition to the IMU, the sensor responsible for measuring the robot's inclination. In the **leg** block, 10 actuators are distributed for each leg, two of which have greater effort capacity, for the joint demand (dynamixel mx-106).

![diagram](/assets/img/hephaestus/components_diagram.png)
_Component diagram_

It is possible to notice that the connections between the components are divided into power (red) and data (black). The actuators are shown only with a power “line” as they are connected in a chain, so we opted for this description in the diagram.

## 3D model

A preview of the Hephaestus model can be seen below.

<div class="container"> <iframe class="responsive-iframe" title="Hephaestus" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/f0c0c4a783194cedb17844991a279fcc/embed"> </iframe> </div>

## Project documentation

[Read the laboratory’s project notes in Portuguese](https://github.com/MatheusFranca-dev/rasc/blob/master/project-hephaestus.md). The project was part of the Robotics and Autonomous Systems lab at [SENAI CIMATEC](https://senaicimatec.com.br/).

## Project Summary

1. Category: <font color="#fbb117">Humanoid Robotics</font>
3. Start date: <font color="#fbb117">May/2021</font>
4. End date: <font color="#fbb117">July/2021</font>
