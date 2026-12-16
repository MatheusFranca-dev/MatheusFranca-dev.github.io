---
title: Autonomous UGV Decision-Making Framework
date: 2026-02-15T12:00:00Z
math: true
mermaid: true
pin: false
order: 1
featured: false
featured_order: 1
featured_description: "Modular BehaviorTree.CPP decision architecture for autonomous ground vehicles."
featured_tags: ["Behavior Trees", "C++", "ROS", "UGV"]
thumbnail: /assets/img/ugv-decision-manager/ugv-bt.gif
image:
  src: /assets/img/ugv-decision-manager/ugv-bt.gif
  alt: Autonomous UGV Decision-Making Behavior Tree
description: "Modular BehaviorTree.CPP decision architecture for autonomous ground vehicles with reactive safety monitoring."
tags: ["Behavior Trees","C++","ROS","UGV"]
categories: ["Decision-Making"]
category: "Decision-Making"
team:
  - name: "Matheus França"
    role: "Engineer"
    avatar: "/assets/img/matheus_franca.jpeg"
    url: "https://www.linkedin.com/in/matheus-frança-b62044150"
---

Autonomous ground vehicles (UGVs) operating in dynamic environments require a robust executive software layer to coordinate navigation, mission execution, and safety handling. The **ugv_decision_manager** is a modular ROS-based decision-making architecture for UGVs developed with **BehaviorTree.CPP** and **C++**. The project explores how robot behaviors, mission objectives, navigation commands, and critical safety conditions can be orchestrated through a reactive Behavior Tree.

This is a personal open-source project created to investigate modular decision architectures for autonomous mobile robotics.

![ugv_bt](/assets/img/ugv-decision-manager/ugv-bt.gif)
_Real-time Behavior Tree execution showing reactive condition monitoring, state transitions, and waypoint navigation._

## Project Overview

In autonomous mobile robotics, the decision-making layer bridges high-level mission goals and low-level platform control. Rather than relying on monolithic state machines, this project structures robot decision-making into modular, reusable plugins using **BehaviorTree.CPP v3**.

The architecture is implemented as a ROS metapackage comprising:
- **`ugv_bt_manager`**: Core package managing the Behavior Tree execution, custom BT nodes, launch configurations, and unit tests.
- **`ugv_bt_interfaces`**: ROS message (`Waypoint.msg`) and action definitions (`Waypoint.action`) for waypoint navigation and feedback.
- **`ugv_pure_pursuit_controller`**: Pure Pursuit path-following controller adapted for Ackermann-steered vehicles, interfacing through ROS actions.
- **`Dockerfile`**: Containerized environment for reproducible building, testing, and simulation under ROS Noetic.

## Decision-Making Architecture

A dedicated decision layer provides clean separation of concerns across the autonomy stack:

1. **Mission Logic**: High-level task sequencing and waypoint progression.
2. **Behavior Orchestration**: Dynamic activation and preemption of robot behaviors based on operational context.
3. **Safety Monitoring**: Continuous health verification that can preempt ongoing actions.
4. **Motion Control**: Low-level trajectory tracking and steering commands decoupled from decision rules.

## Behavior Tree Organization

The decision tree uses a **Reactive Sequence** to ensure that safety conditions are evaluated on every tick during autonomous execution.

```xml
<root main_tree_to_execute="BehaviorTree">
  <BehaviorTree ID="BehaviorTree">
    <Sequence name="TopLevelSequence">
      <BoolCondition name="emergency_stop" topic_in="estop"/>
      <ReactiveSequence name="MainSequence">
        <BoolCondition name="emergency_stop" topic_in="estop"/>
        <IntCondition name="internet_connection" topic_in="internet_signal"
                      timeout_unconnected="10" timeout_low="20"/>
        <FloatCondition name="battery_level" topic_in="battery_level"
                        threshold="50" timeout="0" trigger_above="false"/>
        <FloatCondition name="temperature" topic_in="temperature" threshold="55"
                        timeout="0" trigger_above="true"/>
        <FloatCondition name="gps_accuracy" topic_in="gps_accuracy" threshold="200"
                        timeout="15" trigger_above="false"/>
        <Fallback>
          <FloatCondition name="crosstrack_error" topic_in="crosstrack_err"
                          threshold="1.0" timeout="0" trigger_above="true"/>
          <ForceFailure>
              <StopAction name="stop_robot" topic_out="gem/ackermann_cmd"/>
          </ForceFailure>
        </Fallback>
        <ActionWaypointClient name="ProcessWaypoints" action_name="/waypoint_action"
                              waypoints_file="config/waypoints.csv"/>
      </ReactiveSequence>
    </Sequence>
  </BehaviorTree>
</root>
```

### Custom Conditions
- **`BoolCondition`**: Inspects discrete binary signals, such as hardware and software emergency stops (`estop`).
- **`IntCondition`**: Evaluates telemetry signals with timeout detection, such as wireless connectivity (`internet_signal`).
- **`FloatCondition`**: Compares continuous variables against configurable thresholds with directional triggering (`trigger_above`), utilized for battery level, internal temperature, GPS fix accuracy, and crosstrack deviation.

### Custom Actions
- **`ActionWaypointClient`**: Asynchronous ROS action client dispatching waypoint trajectories from configuration files and reporting real-time progress feedback.
- **`StopAction`**: Emergency vehicle stopping action publishing halt commands to `gem/ackermann_cmd`.

## ROS Integration & Control Interface

The decision framework interfaces with low-level robot control through ROS Actions (`Waypoint.action`). In the simulation, the interface works as follows.
- The decision tree receives continuous progress feedback without blocking the main execution thread.
- The tree can request cancellation of an action when a condition fails.
- The path tracker remains fully modular: replacing Pure Pursuit with an alternative controller requires no modifications to the Behavior Tree logic.

## Safety and Recovery Logic

The following settings describe this simulation. The tree checks telemetry on each tick.
- **E-Stop Activation**: A stop signal interrupts waypoint execution.
- **Low Battery**: Transitions the tree to failure state when battery drops below 50%.
- **Overtemperature**: Triggers vehicle halt if system temperature exceeds 55°C.
- **GPS Degradation & Network Loss**: Pauses autonomous traversal when telemetry exceeds tolerance thresholds.
- **Recovery**: Once the simulated inputs return to their expected ranges, the tree can attempt the waypoint action again.

## Testing and Validation

The framework was validated through automated tests and mock-sensor simulation scenarios:
- **Test Isolation**: Unit tests implemented using ROS `gtest` with topic namespacing to prevent conflicts during test execution.
- **State Transition Latency**: Average response time for sensor-triggered state changes was consistently below 500 ms.
- **Error State Recovery**: Normal operation typically restored within ~1 second following resolution of sensor faults.

These timings describe software state changes in the mock-sensor tests. They do not measure stopping time on a physical vehicle.

## Source Code

The complete source code, Behavior Tree definitions, and Docker environment are available on GitHub:

- Repository: [MatheusFranca-dev/ugv_decision_manager](https://github.com/MatheusFranca-dev/ugv_decision_manager)

## Project Summary

1. Category: <font color="#fbb117">Decision-Making & Autonomous Systems</font>
2. Start date: <font color="#fbb117">2025</font>
3. End date: <font color="#fbb117">2025</font>
4. Repository: [MatheusFranca-dev/ugv_decision_manager](https://github.com/MatheusFranca-dev/ugv_decision_manager)

## References

1. <span id="UGV_REPO"></span>FRANÇA, Matheus. **ugv_decision_manager: Autonomous UGV Decision-Making Framework** (2025). https://github.com/MatheusFranca-dev/ugv_decision_manager.
2. <span id="BT_CPP"></span>BEHAVIORTREE.CPP. **BehaviorTree.CPP Documentation** (2024). https://www.behaviortree.dev/.
3. <span id="ROS_NOETIC"></span>ROS. **ROS Noetic Documentation** (2020). http://wiki.ros.org/noetic.
4. <span id="FKIE_BT"></span>FKIE. **FKIE Behavior Trees** (2023). https://github.com/fkie/fkie_behavior_trees.
5. <span id="GEM_SIM"></span>POLARIS GEM. **Polaris GEM e2 Simulator** (2021). https://gitlab.engr.illinois.edu/gemillins/POLARIS_GEM_e2.
