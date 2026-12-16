---
title: ADAM humanoid
date: 2021-06-10T07:00:00Z
math: true
mermaid: true
pin: false
thumbnail: /assets/img/adam/adam-tb.png
image:
  src: /assets/img/adam/evolution.jpg
  # width:  750   # in pixels
  # height: 750   # in pixels
  alt: ADAM
description: "Open-architecture humanoid robot prototype developed with 3D printing and ROS for bipedal locomotion research."
tags: ["Humanoid Robotics","ROS","Gazebo","CAD","Biped"]
categories: ["Humanoid Robotics"]
category: "Humanoid Robotics"
team:
  - name: "Matheus França"
    role: "Engineer"
    avatar: "/assets/img/matheus_franca.jpeg"
    url: "https://www.linkedin.com/in/matheus-frança-b62044150"
  - name: "Fredson Oliveira"
    role: "Engineer"
    avatar: "/assets/img/fredson_oliveira.jpeg"
    url: "https://www.linkedin.com/in/fredson-oliveira-447a5a219"
  - name: "Oberdan Pinheiro"
    role: "Supervisor"
    avatar: "/assets/img/oberdan_pinheiro.jpeg"
    url: "https://www.linkedin.com/in/oberdan-pinheiro"
---

Robotics has been driven by the possibilities of using robots to help humans. The design of a humanoid robotic system aims to obtain a machine adapted to the human environment and that can perform tasks to help people with greater adaptability and ease of execution.

This work features the humanoid robot Adam, which was my graduation thesis.

Adam has an open architecture platform, both for simulations and for your physical model. The prototype is used as a test object and thus promoting advances in the most diverse robotics and artificial intelligence techniques. The robotics platform was developed using ROS (Robot Operating System), which is a collection of software frameworks for robot development, which provides the functionality of an operating system in a heterogeneous cluster of computers. 

![adam](/assets/img/adam/adam.png)
_Adam in the __Fusion 360__ software (CAD)_

In the end we managed to implement the vision plugin for the __Intel Realsense__ sensor in the Gazebo simulator.

![adam](/assets/img/adam/vision.jpg)
_a) Environment in gazebo, b) View of Rviz with point cloud_

We were also able to implement the interface of moveit and Ikfast, performing some movements with the robot in simulation.

![adam](/assets/img/adam/simulado.jpg)
_Simulation of leg movement in: a) rviz environment, b) gazebo environment_

With the arrival of Covid-19, we decided to make the robot able to analyze thermal images and with that to make an alert signal.

![adam](/assets/img/adam/thermal_alert.png)
_Adam's temperature alert movement_

## 3D model

A preview of Adam's 3D model can be seen below.

<div class="container"> <iframe class="responsive-iframe" title="Adam Humanoid" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/70e51ea6807c4c7d9e739feab34f0dd4/embed"> </iframe> </div>

## Future work

<div class="container"> <iframe class="responsive-iframe" src="https://www.youtube.com/embed/4z8y_xONirY" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>

<br>

Due to COVID-19, Adam's physical model could not be finalized. For future work, with all the lessons learned from the project, the control part will be carried out, both in simulations and in the real part.

## Project Summary

1. Category: <font color="#fbb117">Mobile Robotics</font>
3. Start date: <font color="#fbb117">November/2019</font>
4. End date: <font color="#fbb117">June/2021</font>
5. Total articles produced: 4 (for more, see the [publications](https://matheusfranca-dev.github.io/publications/) tab)