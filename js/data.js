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
      name: 'ESP32-Powered DepthCam (Latest)',
      domain: 'SLAM / UWB / Vision',
      categories: ['perception', 'embedded'],
      platform: 'ESP32 · Stereo/Depth Vision · Rapid Prototype',
      image: './assets/images/proj-stereo-depth.jpg',
      summary: 'Currently building compact, low-cost ESP32-powered depth camera nodes bringing embedded spatial perception and disparity depth streaming to resource-constrained robots.',
      tags: ['ESP32', 'DepthCam', 'Stereo Vision', 'KiCAD / CAD', '3D Printing'],
      repo: 'https://github.com/hermanumrao/ESP32-Depth-Cam',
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
      name: 'Modular DIY AMR Kit Series',
      domain: 'AMR / AGV / ADAS',
      categories: ['autonomy'],
      platform: 'ROS 2 Jazzy · Nav2 · Multi-Kinematics',
      image: './assets/images/proj-amr-kit.jpg',
      summary: 'Modular DIY Autonomous Mobile Robot kit series supporting Ackermann-drive, skid-steer, mecanum, and differential drivetrains with swappable Nav2 stacks.',
      tags: ['ROS 2 Jazzy', 'Nav2', 'Ackermann', 'Skid-Steer', 'Mecanum'],
      repo: 'https://github.com/hermanumrao/nav2_ackemann_car',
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
      name: 'Reloc3D-ROS2',
      domain: 'SLAM / UWB / Vision',
      categories: ['perception', 'autonomy'],
      platform: 'ROS 2 Humble · C++ · Livox MID-360',
      image: './assets/images/proj-fastlio-rover.jpg',
      summary: 'Global 3D LiDAR relocalization package using TEASER++ and GICP for seamless pose recovery inside FAST-LIO and Nav2 pipelines.',
      tags: ['TEASER++', 'GICP', 'FAST-LIO', 'TF Fusion', 'C++'],
      repo: 'https://github.com/hermanumrao/Reloc3D-ROS2_V1',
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
      name: '3D Mapping Rover & PCD-to-OccupancyGrid',
      domain: 'SLAM / UWB / Vision',
      categories: ['perception', 'autonomy'],
      platform: 'ROS 2 · FAST-LIO · C++ / PyQt5',
      image: './assets/images/proj-nvblox-map.jpg',
      summary: 'IMU–LiDAR 3D mapping rover configuration paired with a C++ height-slicing node and PyQt5 alignment GUI to output Nav2 2D maps.',
      tags: ['FAST-LIO', 'PointCloud2', 'OccupancyGrid', 'PyQt5', 'PCL'],
      repo: 'https://github.com/hermanumrao/ROS2_pcd_to_occupancy_grid',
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
      name: 'Wormhole Multi-Map Navigation',
      domain: 'AMR / AGV / ADAS',
      categories: ['autonomy'],
      platform: 'ROS 2 Humble · Gazebo · SQL',
      image: './assets/images/proj-wormhole-nav.jpg',
      summary: 'Multi-room autonomous navigation framework enabling robots to transition seamlessly across separately mapped spaces via SQL-stored "wormhole" portals.',
      tags: ['Nav2', 'Multi-Map', 'SQL', 'TurtleBot3', 'C++'],
      repo: 'https://github.com/hermanumrao/wormhole_nav',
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
      name: 'ESPUR & ESP32-CSI Wireless Sensing',
      domain: 'Embedded & RF',
      categories: ['embedded', 'drones-arms'],
      platform: 'ESP32 · ESP-IDF · ESP-NOW / CSI',
      image: './assets/images/proj-embedded-circuit.jpg',
      summary: 'Open-hardware ESP-NOW universal RC/telemetry firmware (up to 400m range) alongside an ESP32-CSI Wi-Fi Channel State Information sensing web server.',
      tags: ['ESP32', 'ESP-IDF', 'ESP-NOW', 'Wi-Fi CSI', 'CAN / SPI'],
      repo: 'https://github.com/hermanumrao/ESPUR',
      architecture: `ESPUR: Transmitter ──(ESP-NOW 400m)──► Receiver ──► CAN / SPI / I2C / PWM
ESP-CSI: Wi-Fi RX Frames ──► esp_wifi_set_csi ──► HTTP Live Presence & RSSI UI`,
      highlights: [
        'ESPUR outputs selectable CAN, SPI, I2C, or PWM frames to robot hosts over 400m ESP-NOW links.',
        'ESP32-CSI captures real-time Channel State Information and RSSI for presence & motion detection.',
        'Zero external cloud dependencies — self-hosted embedded telemetry over standard Wi-Fi.'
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
      name: 'Custom Arm Robot & Ventuno Q R&D (Upcoming)',
      domain: 'Drones & Arms',
      categories: ['drones-arms', 'autonomy'],
      platform: 'Custom Kinematics · 3D-Printed Links · Ventuno Q',
      image: './assets/images/proj-opencv-vision.jpg',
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
      name: 'ESP32-Depth-Cam',
      language: 'C++',
      stargazers_count: 0,
      forks_count: 0,
      description: 'Building ESP32-powered depth camera hardware and firmware for compact robotic perception.',
      html_url: 'https://github.com/hermanumrao/ESP32-Depth-Cam'
    },
    {
      name: 'Reloc3D-ROS2_V1',
      language: 'C++',
      stargazers_count: 5,
      forks_count: 1,
      description: 'Global 3D LiDAR relocalization for ROS 2 Humble using TEASER++ and GICP with FAST-LIO.',
      html_url: 'https://github.com/hermanumrao/Reloc3D-ROS2_V1'
    },
    {
      name: 'ROS2_pcd_to_occupancy_grid',
      language: 'Python',
      stargazers_count: 3,
      forks_count: 0,
      description: 'Derive 2D Nav2 occupancy grids and aligned .pgm/.pcd maps from 3D PointCloud2 streams.',
      html_url: 'https://github.com/hermanumrao/ROS2_pcd_to_occupancy_grid'
    },
    {
      name: 'ESP32_deskbot',
      language: 'C',
      stargazers_count: 3,
      forks_count: 0,
      description: 'Autonomous micro-rover with VL53L5CX ToF obstacle avoidance and WebSocket telemetry.',
      html_url: 'https://github.com/hermanumrao/ESP32_deskbot'
    },
    {
      name: 'ESPUR',
      language: 'C++',
      stargazers_count: 1,
      forks_count: 0,
      description: 'ESP-NOW universal RC/telemetry firmware with I2C, SPI, CAN, and PWM output up to 400m.',
      html_url: 'https://github.com/hermanumrao/ESPUR'
    },
    {
      name: 'nav2_ackemann_car',
      language: 'Python',
      stargazers_count: 1,
      forks_count: 0,
      description: 'ROS 2 Jazzy + Nav2 Ackermann rover stack running on Raspberry Pi 4 with ESP32 ECU.',
      html_url: 'https://github.com/hermanumrao/nav2_ackemann_car'
    },
    {
      name: 'wormhole_nav',
      language: 'C++',
      stargazers_count: 2,
      forks_count: 0,
      description: 'Multi-map ROS 2 navigation across disconnected room sessions using SQL-persisted wormholes.',
      html_url: 'https://github.com/hermanumrao/wormhole_nav'
    },
    {
      name: 'ESP-CSI_webserver',
      language: 'C',
      stargazers_count: 2,
      forks_count: 0,
      description: 'ESP-IDF Wi-Fi Channel State Information (CSI) & RSSI real-time web monitor.',
      html_url: 'https://github.com/hermanumrao/ESP-CSI_webserver'
    }
  ],

  stackMatrix: [
    {
      category: 'Robotic Platforms & Automotive',
      items: ['AMRs / AGVs / UGVs', 'UAVs / Drones', 'Custom Arm Robot (Upcoming)', 'ROS-Powered ADAS Car', 'SDV / V2X / OTA-FOTA / Zonal E/E', 'Niryo NED2 Arm & NAO Humanoid', 'Ackermann / Skid-Steer / Mecanum / Diff', 'RoboWars & Robosoccer']
    },
    {
      category: 'Sensors & Wireless / RF Sensing',
      items: ['Livox 3D LiDARs', 'VL53-Series ToF LiDARs', 'UWB Impulse Radar', 'ESP32-CSI (Wi-Fi CSI & RSSI)', 'ESP32 DepthCam', 'Intel RealSense', 'ZED Stereo & Stereo Rigs', '9-DOF IMU']
    },
    {
      category: 'Autonomy, SLAM & Control',
      items: ['ROS 2 Humble & Jazzy', 'Nav2 & Isaac ROS', 'LIO / VIO / LIVO', 'FAST-LIO & LIO-SAM', 'ORB-SLAM & cuVSLAM', 'SfM & Gaussian Splatting', 'Regulated Pure Pursuit & PID Tuning', 'ArduPilot / Pixhawk']
    },
    {
      category: 'Edge AI & Computer Vision',
      items: ['TensorRT & ONNX', 'TensorFlow Lite', 'PyTorch & TensorFlow', 'YOLO Human Detection', 'OpenCV & MediaPipe & Dlib', 'Monocular Depth Estimation']
    },
    {
      category: 'Embedded, Silicon & Boards',
      items: ['STM32', 'ESP32 (ESP-IDF / ESP-NOW)', 'Ventuno Q (Exploring)', 'Automotive-Grade Boards', 'Raspberry Pi & Arduino', 'Perfboard-Based HATs', 'Intel Simics (CISC & RISC-V)', 'CAN / SPI / I2C / UART']
    },
    {
      category: 'Hardware Design, CAD & Prototyping',
      items: ['KiCAD (PCB CADs)', 'FreeCAD (Robot Bodies)', 'FDM 3D Printing', 'Gazebo & RViz2', 'C++ (Primary) & Python', 'Linux (Arch & Ubuntu)', 'Docker']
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
      source: 'LinkedIn Pulse',
      topic: 'ROS 2 · SLAM · RGB-D',
      image: './assets/images/article-rtabmap.jpg',
      title: 'ROS2 Powered RTAB-Map and RealSense Cameras',
      desc: 'Step-by-step technical breakdown of implementing 3D visual-SLAM with RTAB-Map and Intel RealSense on ROS 2 Humble.',
      url: 'https://www.linkedin.com/pulse/ros2-powered-rtab-map-realsense-cameras-herman-singh-umrao-ozsdc/'
    },
    {
      source: 'LinkedIn Pulse',
      topic: 'Perception · Obstacle Avoidance',
      image: './assets/images/article-realsense.jpg',
      title: 'Modern Robotic Perception with Intel RealSense',
      desc: 'Architectural analysis of RGB-D depth streams, point-cloud filtering, and real-time obstacle avoidance for mobile robots.',
      url: 'https://www.linkedin.com/pulse/modern-robotic-perception-intel-realsense-herman-singh-umrao-g6dsf/'
    },
    {
      source: 'LinkedIn Pulse',
      topic: 'NVIDIA Isaac ROS · Edge AI',
      image: './assets/images/article-isaac-ros.jpg',
      title: 'Mastering Real-Time AI with NVIDIA Isaac ROS',
      desc: 'Practical insights into GPU hardware acceleration and NITROS pipelines for high-throughput robotic AI inference.',
      url: 'https://www.linkedin.com/pulse/mastering-real-time-ai-nvidia-isaac-ros-herman-singh-umrao-myubc/'
    },
    {
      source: 'GitHub Documentation',
      topic: 'Autonomous Navigation · Algorithms',
      image: './assets/images/proj-wormhole-nav.jpg',
      title: 'Autonomous Navigation Engineering Notes & Algorithms',
      desc: 'Open-source field notes covering SLAM methods, path planning architectures, and custom navigation code experiments.',
      url: 'https://github.com/hermanumrao/Autnomous-nav-DOCS'
    }
  ],

  videos: [
    {
      id: 'NvWA1e5u2YU',
      thumb: './assets/images/proj-fastlio-rover.jpg',
      title: 'ROS 2 Powered RTAB-Map with RealSense',
      desc: 'Live SLAM demonstration using ROS 2 and Intel RealSense depth perception.'
    },
    {
      id: 'N3955eTDkXg',
      thumb: './assets/images/proj-nvblox-map.jpg',
      title: 'Modern Robotic Perception with Intel RealSense',
      desc: 'Depth perception and point-cloud processing pipeline for autonomous navigation.'
    },
    {
      id: 'UgyQAynAciE',
      thumb: './assets/images/video-isaac-ros.jpg',
      title: 'Real-Time AI with NVIDIA Isaac ROS',
      desc: 'Hardware-accelerated perception pipelines using NVIDIA Isaac ROS.'
    }
  ],

  scopeOptions: [
    'ROS 2 / Nav2 Stack',
    '3D SLAM (LIVO / cuVSLAM)',
    'Automotive / ROS ADAS / SDV',
    'UAV / ArduPilot Drone',
    'Modular AMR / AGV / UGV',
    'Custom Arm Robot / Manipulation',
    'ESP32 DepthCam / UWB / CSI',
    'Edge AI (Jetson / RPi)',
    'KiCAD PCB CAD / 3D-Printed Bodies'
  ]
};
