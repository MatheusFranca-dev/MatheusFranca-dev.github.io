---
title: DRoILT
date: 2021-04-10T07:00:00Z
math: true
mermaid: true
pin: false
thumbnail: /assets/img/droilt/droilt-tb.png
image:
  src: /assets/img/droilt/droilt.png
  # width:  750   # in pixels
  # height: 750   # in pixels
  alt: DRoILT
description: "A ROS Noetic and Gazebo simulation of a robot that travels along power lines and negotiates obstacles during inspection."
tags: ["Industrial Inspection", "ROS", "Gazebo"]
categories: ["Industrial Inspection"]
category: "Industrial Inspection"
team:
  - name: "Matheus França"
    role: "Engineer"
    avatar: "/assets/img/matheus_franca.jpeg"
    url: "https://www.linkedin.com/in/matheus-frança-b62044150"
  - name: "Jean Paulo"
    role: "Engineer"
    avatar: "/assets/img/jean-paulo.png"
    url: "https://www.linkedin.com/in/jean-paulo-990594127/"
  - name: "Marco Reis"
    role: "Supervisor"
    avatar: "/assets/img/marco.jpg"
    url: "https://mhar-vell.github.io/portfolio/"
---

Many studies have been carried out with the aim of developing autonomous robots to travel along power transmission lines (PTL) to carry out inspection and repair. DRoILT is an autonomous mobile robot that moves on electrical power lines and can overcome different types of obstacles.

## Overview

The electrical energy generated in Brazil has the largest source of production in hydroelectric plants, thermoelectric plants, wind farms and nuclear plants. These sources generally need to be distributed to consumers in regions far from their production, for which PTL (power transmission lines) are used. According to the ONS ((from portugues: Operador Nacional do Sistema Elétrico)) in 2019, Brazil had about 141,000 km of electric power lines, with a perspective of 185,000 km by 2023, with voltages above 100 kV. With the increase in energy supply, it is also necessary to think about the maintenance plans of these PTLs.

PTL inspections in the Brazilian electrical system are still carried out by helicopters, professionals suspended in the PTL, foot patrol along the line's trajectory or with drones. These solutions require a high level of expertise, are expensive, difficult to access and can pose risks to the professional's life.

## Objective

The objective of this project is the simulation of the PTL Inspection Robot called DRoILT, using the Gazebo 9 tool in the Ros Noetic framework. The objective is that the robot can inhabit the PTL and overcome obstacles autonomously, and that it can perform visual inspection of these PTLs while energized.

The robot will use a navigation and simultaneous localization system for its mapping and detailed identification of obstacles present on the line.

## DRoILT robot analysis

The DRoILT robot was developed with three robotic arms arranged in line and driven by a set of pulleys. The robot can be divided into three modules:

The **left module** is designed with a set of pulleys and a
traction unit. 

![left module](/assets/img/droilt/droilt_l_mod.png)
_DRoILT robot left module._

The **central module** has a vertical rod and a pulley. It also
includes the central electronics.

![central module](/assets/img/droilt/droilt_c_mod.png)
_DRoILT robot central module._

The **right module** is a mirror of the left module.

![right module](/assets/img/droilt/droilt_r_mod.png)
_DRoILT robot right module._

The final model proposed has a approximated external dimensions of 1680 x 140 x 650 (W x W x H [mm]).

![dimensions](/assets/img/droilt/droilt_dim.png)
_DRoILT robot dimensions._

With its modularity, it manages to overcome different types of obstacles.

## Simulation

Below, the DRoILT is shown moving on the power line in the gazebo simulation.

<div class="container"> <iframe class="responsive-iframe" src="https://www.youtube.com/embed/JjwrBjy1wnE" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>

<br>

The next video features the DRoILT robot overcoming an obstacle.

<div class="container"> <iframe class="responsive-iframe" src="https://www.youtube.com/embed/tA8hgesh7sQ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>

## Project documentation

[Read the laboratory’s project notes in Portuguese](https://github.com/MatheusFranca-dev/rasc/blob/master/project-droilt.md). The project was part of the Robotics and Autonomous Systems lab at [SENAI CIMATEC](https://senaicimatec.com.br/).

## Project Summary

1. Category: <font color="#fbb117">Mobile Robotics</font>
3. Start date: <font color="#fbb117">April/2021</font>
4. End date: <font color="#fbb117">April/2021</font>
