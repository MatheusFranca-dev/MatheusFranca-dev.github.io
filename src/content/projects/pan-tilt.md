---
title: Pan and Tilt Camera
date: 2021-03-10T07:00:00Z
math: true
mermaid: true
pin: false
thumbnail: /assets/img/pan-tilt/pan-tilt-tb.png
image:
  src: /assets/img/pan-tilt/pan&tilt.jpeg
  # width: 800   # in pixels
  # height: 800   # in pixels
  alt: pan-tilt
description: "A ROS camera rig for tracking a ChArUco board, calibrating the camera and stitching images."
tags: ["Computer Vision", "ROS", "Tracking", "Calibration"]
categories: ["Computer Vision"]
category: "Computer Vision"
team:
  - name: "Matheus França"
    role: "Engineer"
    avatar: "/assets/img/matheus_franca.jpeg"
    url: "https://www.linkedin.com/in/matheus-frança-b62044150"
  - name: "Marco Reis"
    role: "Supervisor"
    avatar: "/assets/img/tiago_souza.jpeg"
    url: "https://mhar-vell.github.io/portfolio/"
---

I built a pan-and-tilt camera rig to explore tracking, camera calibration and image stitching with ROS[^footnote]. The setup uses an RGB camera and a ChArUco board, a printed pattern the software can locate in each frame.

## Image stitching

The simulation combines images captured at different camera angles into a single view.

<p align="center">
    <img id="myImg" src="/assets/img/pan-tilt/output.png" alt="Stitched panorama from the simulated camera" width="750"/>
</p>

## Tracking

The camera tracks the printed board as it moves. The two videos show the simulation and the physical setup.

### Simulation

<div class="container"> <iframe class="responsive-iframe" src="https://www.youtube.com/embed/JRieTEsxB6c" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>

It's important to note that the dots are a little out of whack, that's because I use a safe space. When it is sent to the robot that it is in the safe space, it stops its operation.

### Real

<div class="container"> <iframe class="responsive-iframe" src="https://www.youtube.com/embed/7tCjYuCOPHA" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>

I designed and 3D-printed the camera mount. An IP camera driver published the smartphone’s images to a ROS topic.

## 3D model

A preview of the 3d model can be seen below.

<div class="container"> <iframe class="responsive-iframe" title="Pan&tilt" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/64890a7c213e4671b0aacf9c0a9097cf/embed"> </iframe> </div>

## Project Summary

1. Category: <font color="#fbb117">Mobile Robotics</font>
3. Start date: <font color="#fbb117">February/2021</font>
4. End date: <font color="#fbb117">March/2021</font>

[^footnote]: For more about ROS, follow this [link](http://wiki.ros.org/)
