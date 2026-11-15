window.PORTFOLIO_DATA = {
  services: [
    {
      title: 'ROS 2 Autonomy, Nav2 & ADAS',
      desc: 'End-to-end navigation, localization, and control pipelines for AMRs, AGVs, UGVs, and ROS-powered ADAS vehicles across Ackermann, skid-steer, mecanum, and differential drivetrains.',
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><circle cx="5" cy="6" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="19" cy="18" r="2.2"/><circle cx="5" cy="18" r="2.2"/><path d="M9.8 10.2 6.8 7.5M14.2 10.2l3-2.7M14.2 13.8l3 2.7M9.8 13.8l-3 2.7"/></svg>`,
      deliverables: [
        'ROS 2 Humble / Jazzy bring-up, Nav2 & regulated Pure Pursuit',
        'ROS-powered ADAS perception/control & automotive board prototyping',
        'SDV, V2X, OTA/FOTA & zonal E/E architecture integration'
      ]
    },
    {
      title: '3D SLAM, VIO & RF/UWB Perception',
      desc: 'Robust spatial mapping and GPS-denied localization fusing LiDAR (Livox, VL53 ToF), stereo/monocular cameras, UWB impulse radar, and ESP32-CSI wireless sensing.',
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/><circle cx="12" cy="12" r="3"/></svg>`,
      deliverables: [
        'LIO, VIO, LIVO, FAST-LIO, LIO-SAM, ORB-SLAM & cuVSLAM',
        'Structure from Motion (SfM), Gaussian Splatting & TEASER++/GICP',
        'UWB radar baseband streaming & ESP32-CSI / RSSI spatial sensing'
      ]
    },
    {
      title: 'UAV / Drone Flight & Control Systems',
      desc: 'Autonomous multirotor architectures, ArduPilot/Pixhawk setups, GPS-denied odometry, delivery payloads, and automated thrust/PID tuning test rigs.',
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="5" r="3"/><circle cx="19" cy="5" r="3"/><circle cx="5" cy="19" r="3"/><circle cx="19" cy="19" r="3"/><path d="M7.2 7.2 10 10M16.8 7.2 14 10M7.2 16.8 10 14M16.8 16.8 14 14"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/></svg>`,
      deliverables: [
        'ArduPilot / Pixhawk companion-computer ROS 2 links',
        'Automated PID tuning & ESC/motor thrust test benches',
        'Modular drone delivery mechanisms & onboard avoidance'
      ]
    },
    {
      title: 'Edge AI & Real-Time Computer Vision',
      desc: 'Low-latency human detection, monocular depth estimation, and ESP32/edge vision pipelines optimized for Jetson, Raspberry Pi, and custom camera nodes.',
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg>`,
      deliverables: [
        'Isaac ROS, TensorRT, ONNX & TFLite quantization/deployment',
        'YOLO human detection, OpenCV, MediaPipe & stereo depth rigs',
        'ESP32-powered DepthCams & vision-guided warehouse AGVs'
      ]
    },
    {
      title: 'Robotic Arms & Manipulation',
      desc: 'Collaborative and custom robotic arm engineering, kinematics integration, and simulation-validated workcell workflows bridging Gazebo/Isaac ROS and physical hardware.',
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16M7 20v-4l4-5 5 2 3-4"/><circle cx="11" cy="11" r="1.5"/><circle cx="16" cy="13" r="1.5"/><path d="M19 9l2-2M19 9l2 1"/></svg>`,
      deliverables: [
        'Collaborative arm integration (Niryo NED2, humanoid NAO, custom arms)',
        'Custom URDF/Xacro modeling & kinematics pipelines',
        'Vision-assisted pick, place & industrial task automation'
      ]
    },
    {
      title: 'Rapid Prototyping, PCB CAD & 3D Printing',
      desc: 'Best, reliable, and scalable rapid prototyping — combining KiCAD PCB layouts, perfboard HATs, STM32/ESP32 firmware, and CAD-designed 3D-printed robot bodies.',
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>`,
      deliverables: [
        'ESP32 (ESP-IDF / ESP-NOW), STM32 & Arduino embedded firmware',
        'KiCAD PCB CADs, perfboard-based HATs & CAN/SPI/I2C bring-up',
        'FreeCAD robot bodies, chassis enclosures & FDM 3D printing'
      ]
    }
  ],

  projectFilters: [
    { id: 'all', label: 'All Systems' },
    { id: 'autonomy', label: 'AMR / AGV / ADAS' },
    { id: 'perception', label: 'SLAM / UWB / Vision' },
    { id: 'drones-arms', label: 'Drones & Arms' },
    { id: 'embedded', label: 'Embedded & RF' }
  ],

  projects: [
    {
      name: 'Reloc3D-ROS2',
      domain: 'SLAM / UWB / Vision',
      categories: ['perception', 'autonomy'],
      platform: 'ROS 2 Humble · C++ · Livox MID-360',
      image: './assets/images/proj-reloc3d.jpg',
      summary: 'Global 3D LiDAR relocalization package using TEASER++ and GICP for seamless pose recovery inside FAST-LIO and Nav2 pipelines.',
      tags: ['TEASER++', 'GICP', 'FAST-LIO', 'TF Fusion', 'C++'],
      repo: 'https://github.com/hermanumrao/Reloc3D-ROS2_V1',
      stars: 5,
      architecture: `Live Scan (/livox/lidar)
   │
   ▼
Voxel Grid Preprocessing
   │
   ▼
Global Registration (TEASER++) ◄── /relocalize_global service
   │
   ▼
Scan-to-Map Refinement (GICP)
   │
   ▼
TF Fusion (map → camera_init → body) ──► Nav2`,
      highlights: [
        'Recovers global 6-DoF coordinates without any prior pose estimate.',
        'Engineered specifically for sparse, non-uniform solid-state LiDAR scans such as Livox MID-360.',
        'Publishes consistent map → camera_init transforms compatible with FAST-LIO and Nav2.'
      ]
    },
    {
      name: '3D Mapping Rover & PCD-to-OccupancyGrid',
      domain: 'SLAM / UWB / Vision',
      categories: ['perception', 'autonomy'],
      platform: 'ROS 2 · FAST-LIO · C++ / PyQt5',
      image: './assets/images/proj-pesu-lidar.jpg',
      summary: 'IMU–LiDAR 3D mapping rover configuration paired with a C++ height-slicing node and PyQt5 alignment GUI to output Nav2 2D maps.',
      tags: ['FAST-LIO', 'PointCloud2', 'OccupancyGrid', 'PyQt5', 'PCL'],
      repo: 'https://github.com/hermanumrao/ROS2_pcd_to_occupancy_grid',
      stars: 3,
      architecture: `IMU + 3D LiDAR ──► FAST-LIO ──► Dense 3D Point Cloud (.pcd)
                                          │
                       ┌──────────────────┴──────────────────┐
                       ▼                                     ▼
           C++ Mapper Node (Height Slice)        PyQt5 Alignment GUI
                       │                                     │
                       ▼                                     ▼
        nav_msgs/OccupancyGrid (Live)           Aligned .pcd + .pgm Map`,
      highlights: [
        'Converts live or replayed sensor_msgs/PointCloud2 streams into Nav2-ready 2D occupancy grids.',
        'Includes an interactive PyQt5 GUI for manual point-cloud rotation/translation before exporting .pgm/.pcd.',
        'Bridges 3D LiDAR mapping directly to standard 2D Nav2 costmap workflows.'
      ]
    },
    {
      name: 'ESP32 DeskBot & Edge AI Vision',
      domain: 'Embedded & RF',
      categories: ['embedded', 'perception'],
      platform: 'ESP32 · VL53L5CX ToF · Pi Zero TFLite',
      image: './assets/images/proj-edge-ai.jpg',
      summary: 'Rapid-prototyped micro-rover with VL53 ToF fuzzy obstacle avoidance, paired with Edge AI surveillance on Raspberry Pi Zero and real-time OpenCV vision.',
      tags: ['VL53L5CX ToF', 'Fuzzy Logic', 'TFLite', 'WebSockets', 'Edge AI'],
      repo: 'https://github.com/hermanumrao/ESP32_deskbot',
      stars: 3,
      architecture: `VL53L5CX (8×8 ToF) + 9-DOF IMU + Camera
   │
   ├──► Fuzzy Obstacle Avoidance Loop ──► Cytron Motor Driver
   └──► WebSocket (10Hz) + UDP Telemetry ──► Browser Controller UI`,
      highlights: [
        'Built and deployed DeskBot from raw parts to live browser-controlled rover rapidly.',
        'Deployed minimalistic TFLite/ONNX AI surveillance on constrained Raspberry Pi Zero hardware.',
        'Co-authored AIC / SCRS research paper on efficient AI-driven edge surveillance.'
      ]
    },
    {
      name: 'Wormhole Multi-Map Navigation',
      domain: 'AMR / AGV / ADAS',
      categories: ['autonomy'],
      platform: 'ROS 2 Humble · Gazebo · SQL',
      image: './assets/images/proj-wormhole-nav.jpg',
      summary: 'Multi-room autonomous navigation framework enabling robots to transition seamlessly across separately mapped spaces via SQL-stored "wormhole" portals.',
      tags: ['Nav2', 'Multi-Map', 'SQL', 'TurtleBot3', 'C++'],
      repo: 'https://github.com/hermanumrao/wormhole_nav',
      stars: 2,
      architecture: `Map Session A (Room 1) ──┐
                         ├──► Overlapping Wormhole Region (SQL DB)
Map Session B (Room 2) ──┘
                                      │
                                      ▼
                     Automatic Map Switch + Re-localization`,
      highlights: [
        'Eliminates single-giant-map drift by separating rooms into modular mapping sessions.',
        'Persists overlapping transition coordinates in an SQL database for deterministic map handoffs.',
        'Validated end-to-end across multi-room Gazebo simulation worlds with Nav2.'
      ]
    },
    {
      name: 'Modular DIY AMR Kit Series',
      domain: 'AMR / AGV / ADAS',
      categories: ['autonomy'],
      platform: 'ROS 2 Jazzy · Nav2 · Multi-Kinematics',
      image: './assets/images/proj-fastlio-rover.jpg',
      summary: 'Modular DIY Autonomous Mobile Robot kit series supporting Ackermann-drive, skid-steer, mecanum, and differential drivetrains with swappable Nav2 stacks.',
      tags: ['ROS 2 Jazzy', 'Nav2', 'Ackermann', 'Skid-Steer', 'Mecanum'],
      repo: 'https://github.com/hermanumrao/ros2_ackermann_motor_ctrl',
      stars: 2,
      architecture: `ROS 2 Jazzy + Nav2 Planner / Regulated Pure Pursuit
   │
   ├──► Ackermann Drive Profile (RPi 4 + ESP32 ECU)
   ├──► Skid-Steer / Differential Drive Profile
   └──► Mecanum Omnidirectional Kinematics`,
      highlights: [
        'Standardizes Nav2 bring-up across four distinct ground-robot drivetrain geometries.',
        'Includes custom Ackermann Pure Pursuit controller, path planner, and ESP32 motor bridge.',
        'Built with 3D-printed chassis bodies and CAD-designed mounts for scalable prototyping.'
      ]
    },
    {
      name: 'ESPUR & ESP32-CSI Wireless Sensing',
      domain: 'Embedded & RF',
      categories: ['embedded', 'drones-arms'],
      platform: 'ESP32 · ESP-IDF · ESP-NOW / CSI',
      image: './assets/images/proj-embedded-circuit.jpg',
      summary: 'Open-hardware ESP-NOW universal RC/telemetry firmware (up to 400m range) alongside an ESP32-CSI Wi-Fi Channel State Information sensing web server.',
      tags: ['ESP32', 'ESP-IDF', 'ESP-NOW', 'Wi-Fi CSI', 'CAN / SPI'],
      repo: 'https://github.com/hermanumrao/ESP-CSI_webserver',
      stars: 2,
      architecture: `ESPUR: Transmitter ──(ESP-NOW 400m)──► Receiver ──► CAN / SPI / I2C / PWM
ESP-CSI: Wi-Fi RX Frames ──► esp_wifi_set_csi ──► HTTP Live Presence & RSSI UI`,
      highlights: [
        'ESPUR outputs selectable CAN, SPI, I2C, or PWM frames to robot hosts over 400m ESP-NOW links.',
        'ESP32-CSI captures real-time Channel State Information and RSSI for presence & motion detection.',
        'Zero external cloud dependencies — self-hosted embedded telemetry over standard Wi-Fi.'
      ]
    },
    {
      name: 'ESP32-Powered DepthCam (Latest)',
      domain: 'SLAM / UWB / Vision',
      categories: ['perception', 'embedded'],
      platform: 'ESP32 · Stereo/Depth Vision · Rapid Prototype',
      image: './assets/images/proj-stereo-depth.jpg',
      summary: 'Currently building compact, low-cost ESP32-powered depth camera nodes bringing embedded spatial perception and disparity depth streaming to resource-constrained robots.',
      tags: ['ESP32', 'DepthCam', 'Stereo Vision', 'KiCAD / CAD', '3D Printing'],
      repo: 'https://github.com/hermanumrao/ESP32-Depth-Cam',
      stars: 0,
      architecture: `Dual / Depth Camera Sensors ──► ESP32 Capture & Synchronization
                                      │
                                      ▼
                     Disparity / Depth Stream ──► Host ROS 2 / Web UI`,
      highlights: [
        'Active build focused on compact, affordable depth perception for micro-rovers and edge robots.',
        'Combines custom 3D-printed camera mounts with embedded firmware and host visualization.',
        'Designed for scalable rapid deployment across DIY AMR kits and lightweight UAVs.'
      ]
    },
    {
      name: 'ROS-Powered ADAS Demo Car (SDV)',
      domain: 'AMR / AGV / ADAS',
      categories: ['autonomy', 'perception'],
      platform: 'IAST Software Solutions · ROS · Automotive Boards',
      image: './assets/images/proj-adas-sdv.svg',
      summary: 'Automotive ADAS demonstrator integrating ROS perception/control pipelines with Software-Defined Vehicle (SDV), V2X, OTA/FOTA, and zonal E/E architecture.',
      tags: ['ROS ADAS', 'SDV', 'V2X', 'OTA / FOTA', 'Zonal E/E'],
      repo: null,
      architecture: `Automotive Sensors ──► ROS ADAS Perception & Control Pipelines
                            │
                            ▼
         Automotive-Grade Compute (Zonal E/E)
                            │
                  V2X / OTA-FOTA / SDV Stack`,
      highlights: [
        'Developed perception and control loops for advanced driver assistance features.',
        'Applied SDV, V2X, OTA/FOTA, and zonal E/E architectural patterns on automotive-grade hardware.',
        'Built during Robotics/Automotive Internship at IAST Software Solutions.'
      ]
    },
    {
      name: 'UWB Impulse Radar Sensing',
      domain: 'SLAM / UWB / Vision',
      categories: ['perception', 'embedded'],
      platform: 'Ubuntu 24 · UWB Radar · Python/C++',
      image: './assets/images/proj-uwb-radar.svg',
      summary: 'Ultra-Wideband (UWB) impulse radar baseband acquisition and spatial sensing pipeline built on Ubuntu 24 for short-range detection and tracking.',
      tags: ['UWB Radar', 'Ubuntu 24', 'Baseband RF', 'Spatial Sensing'],
      repo: null,
      architecture: `UWB Radar Transceiver (10 FPS Baseband Raw)
   │
   ▼
SignalFlow Callback Pipeline (Ubuntu 24)
   │
   ▼
2D Range-Doppler / Spatial Sensing Telemetry`,
      highlights: [
        'Configured and validated UWB radar baseband capture and frame callbacks on Ubuntu 24.',
        'Processes 2D baseband radar frames for short-range spatial detection and presence sensing.',
        'Complements optical LiDAR/camera pipelines in low-visibility or occluded environments.'
      ]
    },
    {
      name: 'Drone Thrust & Automated PID Tuning Rig',
      domain: 'Drones & Arms',
      categories: ['drones-arms', 'embedded'],
      platform: 'ArduPilot · Pixhawk · FDM 3D Print',
      image: './assets/images/proj-drone-pid.svg',
      summary: 'Custom 3D-printed dynamometer test jig and automated PID/thrust calibration workflow built at MARS Lab for multirotor airframes and delivery drones.',
      tags: ['ArduPilot', 'Pixhawk', 'PID Tuning', '3D Printing', 'FreeCAD'],
      repo: null,
      architecture: `Multirotor Motor / ESC + Load Cell Jig (FDM 3D Printed)
   │
   ▼
Thrust & Telemetry Capture ──► Automated PID Sweep ──► Tuned ArduPilot Parameters`,
      highlights: [
        'Designed structural test jigs in FreeCAD and fabricated via rapid FDM 3D printing.',
        'Streamlines motor/propeller thrust characterization and flight-controller PID tuning.',
        'Supports GPS-denied autonomous drone bring-up alongside IMU–LiDAR and monocular VO.'
      ]
    },
    {
      name: 'Custom Arm Robot & Ventuno Q R&D (Upcoming)',
      domain: 'Drones & Arms',
      categories: ['drones-arms', 'autonomy'],
      platform: 'Custom Kinematics · 3D-Printed Links · Ventuno Q',
      image: './assets/images/proj-custom-arm-ventuno.svg',
      summary: 'Upcoming custom multi-DOF robotic arm build featuring 3D-printed structural links, KiCAD actuator/control electronics, and ongoing Ventuno Q platform exploration.',
      tags: ['Custom Arm', 'Kinematics', 'Ventuno Q', 'KiCAD', '3D Printing'],
      repo: null,
      architecture: `CAD Link Geometry (FreeCAD + 3D Print) + KiCAD Control PCB
   │
   ▼
Inverse Kinematics & Joint Control ──► Vision-Guided Manipulation`,
      highlights: [
        'Building a custom robotic arm from mechanical CAD and 3D-printed links to embedded motor control.',
        'Also exploring Ventuno Q tooling and bridge architectures alongside existing manipulator work (Niryo NED2 / NAO).'
      ]
    }
  ],

  fallbackRepos: [
    {
      name: "Reloc3D-ROS2_V1",
      language: "C++",
      stargazers_count: 5,
      forks_count: 0,
      updated_at: "2026-06-29T10:06:42Z",
      description: "A ROS 2 Humble package for global relocalization of 3D LiDAR systems using TEASER++ and GICP, designed for seamless integration with FAST-LIO-based odometry pipelines.",
      html_url: "https://github.com/hermanumrao/Reloc3D-ROS2_V1"
    },
    {
      name: "ROS2_pcd_to_occupancy_grid",
      language: "Python",
      stargazers_count: 3,
      forks_count: 0,
      updated_at: "2026-10-06T13:00:56Z",
      description: "this package is used to derive an occupancy grid from any given PCD/PCL.",
      html_url: "https://github.com/hermanumrao/ROS2_pcd_to_occupancy_grid"
    },
    {
      name: "ESP32_deskbot",
      language: "C",
      stargazers_count: 3,
      forks_count: 0,
      updated_at: "2026-06-25T01:36:25Z",
      description: "This was a two day project (about 15 hrs ). The idea was to develop and deploy a tiny desk-bot which was capable of movement. The robot has a tiny VL53L7CX ToF sensor that it uses for obstacle avoidance, a camera and an IMU. It can be controlled via a phone using a locally hosted webserver or via a custom application running on cloud.",
      html_url: "https://github.com/hermanumrao/ESP32_deskbot"
    },
    {
      name: "VectorDB-words",
      language: "C++",
      stargazers_count: 3,
      forks_count: 0,
      updated_at: "2026-05-03T09:03:09Z",
      description: "a vectordatabase",
      html_url: "https://github.com/hermanumrao/VectorDB-words"
    },
    {
      name: "c-tutorial",
      language: "C++",
      stargazers_count: 3,
      forks_count: 0,
      updated_at: "2026-05-03T09:03:06Z",
      description: "learning c and c++",
      html_url: "https://github.com/hermanumrao/c-tutorial"
    },
    {
      name: "py-tutorial",
      language: "Python",
      stargazers_count: 3,
      forks_count: 1,
      updated_at: "2026-05-03T09:03:26Z",
      description: "Robotics, autonomy & embedded engineering repository.",
      html_url: "https://github.com/hermanumrao/py-tutorial"
    },
    {
      name: "Rust_simple",
      language: "Rust",
      stargazers_count: 3,
      forks_count: 0,
      updated_at: "2026-05-03T09:02:43Z",
      description: "Robotics, autonomy & embedded engineering repository.",
      html_url: "https://github.com/hermanumrao/Rust_simple"
    },
    {
      name: "water_suply_management",
      language: "HTML",
      stargazers_count: 2,
      forks_count: 1,
      updated_at: "2026-05-03T09:03:04Z",
      description: "a dbms project for water suply mangement",
      html_url: "https://github.com/hermanumrao/water_suply_management"
    },
    {
      name: "ros2_ackermann_motor_ctrl",
      language: "Python",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-06-21T17:31:10Z",
      description: "This repository states on how to use a simple motor driver, an Arduino mega, a servo, and a fsi6 transmitter and receiver to achieve a ros2 motor control package which is compatible with ackermann steering.",
      html_url: "https://github.com/hermanumrao/ros2_ackermann_motor_ctrl"
    },
    {
      name: "ros2_ackermann_path_planner",
      language: "C++",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-06-20T17:24:39Z",
      description: "a path planner for ros2 ackermann drive which features max turn radius and other stuff, so that a rover with ackermann can move on it.",
      html_url: "https://github.com/hermanumrao/ros2_ackermann_path_planner"
    },
    {
      name: "ros2_ackermann_keyboard_teleop",
      language: "Python",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-06-14T12:33:16Z",
      description: "This package is an alternative for the standard ros2 keyboard teleop twist. For ackermann drive rovers.",
      html_url: "https://github.com/hermanumrao/ros2_ackermann_keyboard_teleop"
    },
    {
      name: "ros2_ackermann_to_motor",
      language: "C++",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-06-14T12:33:04Z",
      description: "This packa is to be used in combination with ros2_ackermann_motor_ctrl package. This converts the `ackermann_msgs::msg::AckermannDriveStamped` msgs to std_msgs/msg/String whis is required for my package to convert ackermann commands to hardware motor outputs.",
      html_url: "https://github.com/hermanumrao/ros2_ackermann_to_motor"
    },
    {
      name: "realsense_LFR_ackermann",
      language: "C++",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-06-14T07:24:21Z",
      description: "This is a package for a line following robot that uses a Realsesnse D435i camera. It is capable of detecting lines on the floor and following them. it even stops on spotting a red area for 5s. This was developed for old warehouse and factories which need automation but aren't able to due to their old hardware.",
      html_url: "https://github.com/hermanumrao/realsense_LFR_ackermann"
    },
    {
      name: "Autnomous-nav-DOCS",
      language: "Code",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-30T11:35:40Z",
      description: "A very long documentation on the methods I have explored and also some of my custom written code.",
      html_url: "https://github.com/hermanumrao/Autnomous-nav-DOCS"
    },
    {
      name: "Qt_turtlebot_relocalizer",
      language: "Python",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-07T17:39:14Z",
      description: "this helps in checking for relocalization using a fully over-engineered qt powered dashboard",
      html_url: "https://github.com/hermanumrao/Qt_turtlebot_relocalizer"
    },
    {
      name: "dot-config",
      language: "Code",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-07T17:39:13Z",
      description: "config files for all the tools that i use",
      html_url: "https://github.com/hermanumrao/dot-config"
    },
    {
      name: "pyTorch-cpp-Tutorials",
      language: "C++",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-03T09:03:16Z",
      description: "A project made to read QR's in an extremely simple way",
      html_url: "https://github.com/hermanumrao/pyTorch-cpp-Tutorials"
    },
    {
      name: "neural-network",
      language: "C++",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-03T09:03:15Z",
      description: "writing neural network from scratch",
      html_url: "https://github.com/hermanumrao/neural-network"
    },
    {
      name: "text_completion_NLP",
      language: "C++",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-03T09:03:14Z",
      description: "using Sherlock Holmes stories to create a Text completion NLP",
      html_url: "https://github.com/hermanumrao/text_completion_NLP"
    },
    {
      name: "face_detection-recognition",
      language: "Code",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-03T09:03:05Z",
      description: "face_detection&recognition",
      html_url: "https://github.com/hermanumrao/face_detection-recognition"
    },
    {
      name: "code_templates",
      language: "C",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-03T09:03:02Z",
      description: "well I made a compilation of template files which help with easy start with coding practices.",
      html_url: "https://github.com/hermanumrao/code_templates"
    },
    {
      name: "openCV_projects_python",
      language: "Python",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-03T09:02:46Z",
      description: "a few simple projects on openCV using python",
      html_url: "https://github.com/hermanumrao/openCV_projects_python"
    },
    {
      name: "simple-XOR-perceptron",
      language: "C++",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-03T09:02:46Z",
      description: "A simple CNN impementation in c++ using OpenCV",
      html_url: "https://github.com/hermanumrao/simple-XOR-perceptron"
    },
    {
      name: "openCV_projects_cpp",
      language: "C++",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-03T09:02:44Z",
      description: "openCV_projects",
      html_url: "https://github.com/hermanumrao/openCV_projects_cpp"
    },
    {
      name: "Verilog",
      language: "Verilog",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-03T09:02:41Z",
      description: "Verilog code that I have done during my 3rd semester. Simulates a simple mips processor",
      html_url: "https://github.com/hermanumrao/Verilog"
    },
    {
      name: "phonebook",
      language: "C",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-03T09:02:40Z",
      description: "a simple phone book to check name of the person by inserting phone number",
      html_url: "https://github.com/hermanumrao/phonebook"
    },
    {
      name: "3d-mapping-rover",
      language: "C++",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-03T09:02:33Z",
      description: "this are the files and configurations that i did to setup 3d mapping on a rover using fastlio",
      html_url: "https://github.com/hermanumrao/3d-mapping-rover"
    },
    {
      name: "localization-via-slam",
      language: "CMake",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-03T09:02:32Z",
      description: "using slam to implement different kinds",
      html_url: "https://github.com/hermanumrao/localization-via-slam"
    },
    {
      name: "edgeAI-cctv",
      language: "Jupyter Notebook",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-03T09:02:31Z",
      description: "this is my capstone project which aims to run edge-Ai based algorithms on CCTV cameras.",
      html_url: "https://github.com/hermanumrao/edgeAI-cctv"
    },
    {
      name: "ESP-CSI_webserver",
      language: "C",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-09-07T14:29:33Z",
      description: "Robotics, autonomy & embedded engineering repository.",
      html_url: "https://github.com/hermanumrao/ESP-CSI_webserver"
    },
    {
      name: "wormhole_nav",
      language: "C++",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-07T17:39:16Z",
      description: "Robotics, autonomy & embedded engineering repository.",
      html_url: "https://github.com/hermanumrao/wormhole_nav"
    },
    {
      name: "arduino-files",
      language: "C++",
      stargazers_count: 2,
      forks_count: 0,
      updated_at: "2026-05-03T09:02:39Z",
      description: "Robotics, autonomy & embedded engineering repository.",
      html_url: "https://github.com/hermanumrao/arduino-files"
    },
    {
      name: "unoQ_bridge_tutorial",
      language: "Code",
      stargazers_count: 1,
      forks_count: 0,
      updated_at: "2026-10-12T06:05:57Z",
      description: "A tutorial that gives a quick over view into the working of unoQ bridge routter",
      html_url: "https://github.com/hermanumrao/unoQ_bridge_tutorial"
    },
    {
      name: "ESPUR",
      language: "C++",
      stargazers_count: 1,
      forks_count: 0,
      updated_at: "2026-10-07T05:03:26Z",
      description: "ESPUR is a highly configurable, ESP32 based remote control and transmitter firmware that uses ESP-NOW for communication. It works with any esp32 board off the shelf. The reciever is capable of communicating to the host with i2c, SPI, CAN and PMW based on the settings on the remote. It has about 400m in range with antennas, and 100m without antenna.",
      html_url: "https://github.com/hermanumrao/ESPUR"
    },
    {
      name: "nav2_ackemann_car",
      language: "Python",
      stargazers_count: 1,
      forks_count: 0,
      updated_at: "2026-09-07T14:29:36Z",
      description: "This has the ros2 software stack that i used to setup my ackermann rover. This rover is actually made to depict the working of a real car. It is powered by ros2 jazzy, with nav2. just like other stuff, it utilizes regulated pure pursuit controller. the ECU is made from an esp32, and the algorithms are on rpi4.",
      html_url: "https://github.com/hermanumrao/nav2_ackemann_car"
    },
    {
      name: "ROS2_ackermann_Pure_pursuit_controller",
      language: "C++",
      stargazers_count: 1,
      forks_count: 0,
      updated_at: "2026-09-07T14:29:34Z",
      description: "This is a ros2 package which is written to run Pure pursuit controller on AMR's which have an ackermann drive",
      html_url: "https://github.com/hermanumrao/ROS2_ackermann_Pure_pursuit_controller"
    },
    {
      name: "modulino_tutorials",
      language: "C++",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-11-02T09:43:37Z",
      description: "Robotics, autonomy & embedded engineering repository.",
      html_url: "https://github.com/hermanumrao/modulino_tutorials"
    },
    {
      name: "ESP32-Depth-Cam",
      language: "Code",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-10-13T05:12:57Z",
      description: "Robotics, autonomy & embedded engineering repository.",
      html_url: "https://github.com/hermanumrao/ESP32-Depth-Cam"
    },
  ],

  stackMatrix: [
    {
      category: 'Robotic Platforms & Automotive',
      groups: [
        { label: 'Rovers', items: ['UGV', 'AMR', 'AGV', 'Micro-Rover'] },
        { label: 'Automotive', items: ['ROS ADAS', 'SDV', 'V2X', 'OTA', 'FOTA', 'Zonal E/E'] },
        { label: 'Drivetrains', items: ['Ackermann', 'Skid-Steer', 'Mecanum', 'Differential'] },
        { label: 'Aerial', items: ['Multirotor UAV', 'Autonomous Drone', 'Delivery Payload'] },
        { label: 'Manipulators', items: ['Custom Arm Robot', 'Niryo NED2', 'NAO Humanoid'] },
        { label: 'Competitive', items: ['RoboWars', 'Robosoccer'] }
      ]
    },
    {
      category: 'Sensors & RF Sensing',
      groups: [
        { label: 'LiDAR & ToF', items: ['Livox 3D LiDAR', '2D LiDAR', 'VL53L5CX ToF', 'VL53L7CX ToF'] },
        { label: 'Vision & Depth', items: ['Intel RealSense', 'ZED Stereo', 'ESP32 DepthCam', 'Stereo Rigs', 'Monocular RGB'] },
        { label: 'Radar & RF', items: ['UWB Impulse Radar', 'ESP32 Wi-Fi CSI', 'RSSI Sensing'] },
        { label: 'Inertial & Force', items: ['9-DOF IMU', 'Wheel Encoders', 'Load Cells', 'GNSS'] }
      ]
    },
    {
      category: 'Autonomy, SLAM & Simulations',
      groups: [
        { label: 'Frameworks', items: ['ROS 2 Humble', 'ROS 2 Jazzy', 'Nav2', 'NVIDIA Isaac ROS'] },
        { label: 'LiDAR & VIO', items: ['FAST-LIO', 'LIO-SAM', 'LIVO', 'LIO', 'VIO', 'cuVSLAM'] },
        { label: 'Visual & 3D Map', items: ['ORB-SLAM3', 'RTAB-Map', 'nvblox', 'SfM', 'Gaussian Splatting'] },
        { label: 'Relocalization', items: ['TEASER++', 'GICP'] },
        { label: 'Simulations', items: ['Gazebo', 'Isaac Sim', 'RViz2', 'URDF', 'Xacro'] },
        { label: 'Control & Flight', items: ['Regulated Pure Pursuit', 'PID Auto-Tuning', 'ArduPilot', 'Pixhawk'] }
      ]
    },
    {
      category: 'Edge AI & Computer Vision',
      groups: [
        { label: 'Edge Inference', items: ['TensorRT', 'ONNX', 'TensorFlow Lite', 'NITROS'] },
        { label: 'ML Frameworks', items: ['PyTorch', 'TensorFlow', 'LibTorch C++', 'CUDA'] },
        { label: 'Vision & 3D', items: ['OpenCV', 'YOLO', 'MediaPipe', 'Dlib', 'Monocular Depth', 'PCL'] }
      ]
    },
    {
      category: 'Embedded, IoT & Silicon',
      groups: [
        { label: 'MCUs & Compute', items: ['ESP32', 'STM32', 'Ventuno Q', 'Arduino UNO-Q', 'Raspberry Pi', 'NVIDIA Jetson', 'Arduino', 'Automotive Boards'] },
        { label: 'IoT & Comms', items: ['ESP-IDF', 'ESP-NOW', 'WebSockets', 'MQTT', 'UDP Telemetry', 'HTTP Server'] },
        { label: 'Hardware Buses', items: ['CAN', 'SPI', 'I2C', 'UART', 'PWM'] },
        { label: 'Silicon & Arch', items: ['Intel Simics', 'RISC-V', 'CISC', 'Verilog'] }
      ]
    },
    {
      category: 'Prototyping, CAD & Toolchain',
      groups: [
        { label: 'PCB & Hardware', items: ['KiCAD Schematics', 'KiCAD PCB CAD', 'Perfboard HATs'] },
        { label: '3D CAD & Fab', items: ['FreeCAD', 'Robot Body CAD', 'FDM 3D Printing', 'Test Jigs'] },
        { label: 'Languages', items: ['C++', 'Python', 'C', 'Rust', 'SQL', 'Bash'] },
        { label: 'OS & DevOps', items: ['Ubuntu', 'Arch Linux', 'Docker', 'CMake', 'Colcon', 'Git', 'PyQt5'] }
      ]
    }
  ],

  experience: [
    {
      period: 'Oct 2026 – Present',
      title: 'Silicon Engineer (XWF)',
      org: 'Google (via Krisemi Design)',
      bullets: [
        'Working as an extended workforce (XWF) silicon engineer supporting Google, engaged through Krisemi Design.'
      ]
    },
    {
      period: 'Jul 2026 – Sep 2026',
      title: 'Intern',
      org: 'IAST Software Solutions',
      bullets: [
        'Developed a ROS-powered ADAS demo car, building perception and control pipelines for advanced driver assistance features.',
        'Applied automotive software concepts including Software-Defined Vehicle (SDV) architecture, V2X, OTA/FOTA, and zonal E/E architecture.',
        'Gained hands-on exposure to automotive-grade embedded development boards.'
      ]
    },
    {
      period: 'Nov 2024 – Jun 2026',
      title: 'Research Intern',
      org: 'Mobile & Autonomous Robotic Systems (MARS) Lab · PES University',
      bullets: [
        'Built and deployed autonomous drones and mobile robots on physical hardware using ROS 2.',
        'Implemented SLAM, visual odometry, and GPS-denied navigation pipelines fusing IMU, LiDAR, and monocular vision.',
        'Tested, debugged, and iterated perception and navigation stacks on hardware with cross-functional teams and faculty.',
        'Designed drone testing jigs and built automated PID tuning workflows for rapid controller iteration.'
      ]
    },
    {
      period: 'Aug 2025 – May 2026',
      title: 'ROS Teaching Assistant',
      org: 'PES University',
      bullets: [
        'Assisted in developing course slides, laboratory exercises, and instructional media for robotics courses.',
        'Supported students during labs and project work under faculty supervision and contributed published academic materials.'
      ]
    },
    {
      period: 'Jan 2024 – Jun 2025',
      title: 'Founder & Club Head',
      org: 'LinuxLegion',
      bullets: [
        'Co-founded and led a community of 50+ students focused on Linux and open-source technologies.',
        'Organized hands-on workshops, technical talks, and peer-learning sessions.'
      ]
    },
    {
      period: 'Jun 2024 – Jul 2024',
      title: 'Software Development Intern',
      org: 'Tech Mahindra Cerium Pvt Ltd',
      bullets: [
        'Developed and demonstrated an AI-based human emotion detection system using real-time YOLO human detection and CV inference.',
        'Presented working prototypes to internal technical teams.'
      ]
    },
    {
      period: 'Jan 2024 – May 2024',
      title: 'Research Intern (Intel Collaboration)',
      org: 'Center for Innovation & Entrepreneurship @ PESU',
      bullets: [
        'Worked with Intel Simics full-system simulator for chipset and platform-level development.',
        'Gained exposure to Intel CISC and RISC-V architectures and simulation-based technical analysis.'
      ]
    },
    {
      period: 'Aug 2023 – Dec 2023',
      title: 'Teaching Assistant — SoC Design & Computer Architecture',
      org: 'PES University',
      bullets: [
        'Created audiovisual learning content published on the official PES University platform.',
        'Assisted undergraduate students under faculty guidance (Dr. Jayashree, Nagegowda K. S.).'
      ]
    }
  ],

  education: [
    {
      period: 'Sep 2022 – Sep 2026',
      title: 'Bachelor of Technology – Computer Science (AI & ML)',
      org: 'PES University · Bengaluru, India',
      bullets: [
        'Focus areas: Autonomous Systems, Machine Learning, Computer Vision, Edge AI, and SoC Architecture.'
      ]
    },
    {
      period: 'Jun 2008 – Mar 2022',
      title: 'Senior Secondary & High School',
      org: 'HAL Public School · Bengaluru, India',
      bullets: [
        'Physics, Computer Science, Mathematics, Chemistry, and English.'
      ]
    }
  ],

  publication: {
    badge: 'Accepted Research Paper · AIC / SCRS (Paper ID: 3084)',
    title: 'Efficient AI-Driven Edge Surveillance Using Edge Computing',
    desc: 'Co-authored research exploring resource-efficient computer vision inference deployed directly on constrained edge hardware for autonomous surveillance.'
  },

  articles: [
    {
      source: "LinkedIn Pulse \u00b7 Oct 2026",
      topic: "Edge Robotics \u00b7 Arduino UNO-Q",
      image: "./assets/images/article-arduino-uno-q-series-herman-singh-umrao-yu.jpg",
      title: "The Arduino UNO-Q series",
      desc: "For years, the maker ecosystem has maintained a clear dividing line. On one side, we had traditional micro-controllers like the Arduino Uno (R3/R4) \u2014beloved for...",
      url: "https://www.linkedin.com/pulse/arduino-uno-q-series-herman-singh-umrao-yufdf/"
    },
    {
      source: "LinkedIn Pulse \u00b7 Jun 2026",
      topic: "ESP32 \u00b7 Wi-Fi CSI Sensing",
      image: "./assets/images/article-beyond-connectivity-can-wi-fi-become-ultim.jpg",
      title: "\ud83c\udf10 Beyond Connectivity: Can Wi-Fi Become the Ultimate Presence Sensor?",
      desc: "Imagine a smart home that doesn't rely on expensive PIR motion sensors or invasive cameras to know you\u2019re in the room. Instead, it uses the invisible web of Wi-Fi...",
      url: "https://www.linkedin.com/pulse/beyond-connectivity-can-wi-fi-become-ultimate-sensor-singh-umrao-ppsec/"
    },
    {
      source: "LinkedIn Pulse \u00b7 Mar 2026",
      topic: "Perception \u00b7 Obstacle Avoidance",
      image: "./assets/images/article-realsense.jpg",
      title: "Modern Robotic Perception and Intel RealSense",
      desc: "SLAM (Simultaneous Localization and Mapping) has become one of the most fascinating areas of perception in robotics. Over the past decade, perception systems have...",
      url: "https://www.linkedin.com/pulse/modern-robotic-perception-intel-realsense-herman-singh-umrao-g6dsf/"
    },
    {
      source: "LinkedIn Pulse \u00b7 Mar 2026",
      topic: "ROS 2 \u00b7 SLAM \u00b7 RGB-D",
      image: "./assets/images/article-rtabmap.jpg",
      title: "ROS2 powered RTAB-map for RealSense cameras",
      desc: "Simultaneous Localization and Mapping (SLAM) is a core capability behind modern mobile robots and autonomous systems. One of the most widely used open-source...",
      url: "https://www.linkedin.com/pulse/ros2-powered-rtab-map-realsense-cameras-herman-singh-umrao-ozsdc/"
    },
    {
      source: "LinkedIn Pulse \u00b7 Dec 2025",
      topic: "NVIDIA Isaac ROS \u00b7 Edge AI",
      image: "./assets/images/article-isaac-ros.jpg",
      title: "Mastering Real-Time AI with NVIDIA Isaac ROS",
      desc: "Over the past several weeks, I\u2019ve been diving deep into NVIDIA Isaac ROS , and it has fundamentally reshaped how I think about robotic perception, localization, and...",
      url: "https://www.linkedin.com/pulse/mastering-real-time-ai-nvidia-isaac-ros-herman-singh-umrao-myubc/"
    },
    {
      source: "GitHub Documentation",
      topic: "Autonomous Navigation \u00b7 Algorithms",
      image: "./assets/images/proj-nvblox-map.jpg",
      title: "Autonomous Navigation Engineering Notes & Algorithms",
      desc: "Open-source field notes covering SLAM methods, path planning architectures, and custom navigation code experiments.",
      url: "https://github.com/hermanumrao/Autnomous-nav-DOCS"
    },
  ],

  videos: [
    {
      id: "N3955eTDkXg",
      thumb: "./assets/images/yt-N3955eTDkXg.jpg",
      views: 762,
      title: "Isaac ROS | cuVSLAM and nvblox",
      desc: "deep dive into Mastering Real-Time AI with NVIDIA Isaac ROS by me. Explore how hardware-accelerated robotics with NVIDIA\u2019s ROS 2 stack transforms..."
    },
    {
      id: "UgyQAynAciE",
      thumb: "./assets/images/yt-UgyQAynAciE.jpg",
      views: 376,
      title: "FAST-LIO2 SLAM on an ackermann steering rover with @DJI 's Livox MID 360 3D Lidar.",
      desc: "this is an autonomous car in making, it is powered by a solid state 360 deg. 3D lidar. Funded by @PESUniversity for @MARSCIOTPESU Labs. Currently capable..."
    },
    {
      id: "3TqHqKbPpb4",
      thumb: "./assets/images/yt-3TqHqKbPpb4.jpg",
      views: 485,
      title: "Getting all Big-Data tools in one docker image",
      desc: "tired of messing around trying to install hadoop, pig, hbase, hive, flume, zookeeper, sqoop etc.. here is a shortcut: we are gonna build a docker..."
    },
    {
      id: "WbPk2xbEbxc",
      thumb: "./assets/images/yt-WbPk2xbEbxc.jpg",
      views: 28,
      title: "ORB SLAM | ROS2 | USB webcam",
      desc: "I finally got ORB SLAM working, this time integrated with ROS2 and also my own USB camera | This was really crazy. It works, and its pretty lightweight...."
    },
    {
      id: "0CUqABXZacY",
      thumb: "./assets/images/yt-0CUqABXZacY.jpg",
      views: 26,
      title: "ORB SLAM3 working on the EUROC dataset | visual SLAM | VIO SLAM |",
      desc: "Finally after a long time I was able to get the official ORB SLAM implementation working. Sorry for the shaky video, I was running it on a low-end edge..."
    },
    {
      id: "NvWA1e5u2YU",
      thumb: "./assets/images/yt-NvWA1e5u2YU.jpg",
      views: 12,
      title: "A short demo of our rover and its development.",
      desc: "This video indicates the steps our rover has been through during different phases of development. Past 1.5 years we have been trying, implementing and..."
    },
    {
      id: "8E6k2hcAZAI",
      thumb: "./assets/images/yt-8E6k2hcAZAI.jpg",
      views: 7,
      title: "re-localization demo | global re-localization demo",
      desc: "this demo is for my custom re-localization package(now available on github), the package has 2 levels of re-localization, one teaser++ based global..."
    },
    {
      id: "qKW2zwBGiR0",
      thumb: "./assets/images/yt-qKW2zwBGiR0.jpg",
      views: 21,
      title: "Lidar data of @PESUniversity | PESU",
      desc: "This data was recorded while walking around PES University using the rover we developed @MARSCIOTPESU labs. The data came out beautiful. to visualize the..."
    },
    {
      id: "RTBGDymLwW0",
      thumb: "./assets/images/yt-RTBGDymLwW0.jpg",
      views: 80,
      title: "coming up this september | 2022 |",
      desc: "coming up this september | 2022 |"
    },
    {
      id: "CtNwhn0OD3Q",
      thumb: "./assets/images/yt-CtNwhn0OD3Q.jpg",
      views: 5,
      title: "Re-Localization on ROS2 for 3d lidars",
      desc: "This is a custom ROS2 package, which has been designed and tested on ROS2 humble. I am still writing up the documentation for this. you can find the code..."
    },
    {
      id: "MDVVjoQvH_M",
      thumb: "./assets/images/yt-MDVVjoQvH_M.jpg",
      views: 3,
      title: "Load Cell Testing",
      desc: "This setup was made to test the accuracy of a load cell, which was later gonna be used for testing thrust of drone motors. the sand bags were made using..."
    },
  ],

  scopeOptions: [
    'Robot Prototyping',
    'Simulations',
    'IoT Projects',
    '3D Printing & CAD',
    'Custom PCB Design',
    'Embedded Firmware',
    'ROS 2 Autonomy',
    '3D SLAM & Perception',
    'Edge AI & Computer Vision',
    'UAV / Drones',
    'Rovers (UGV / AMR / AGV)',
    'Robotic Arms',
    'Automotive / ADAS / SDV',
    'Technical Advisory',
    'Others'
  ]
};
