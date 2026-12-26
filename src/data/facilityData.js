const facilityImageFiles = import.meta.glob(
    "../assets/facility/*.{jpeg,jpg,png,webp,JPEG,JPG,PNG,WEBP}",
    {
        eager: true,
        import: "default"
    }
);

const facilityImages = {};
Object.entries(facilityImageFiles).forEach(([path, src]) => {
    const filename = path.split("/").pop().replace(/\.[^/.]+$/, "");
    facilityImages[filename] = src;
});

export const facilityData = [
    {
        id: "crazyflie-2-1",
        name: "Crazyflie 2.1",
        category: "Aerial Robotics",
        manufacturer: "Bitcraze",
        image: facilityImages["crazyflie-2-1"] || null,
        description: "Open-source nano-quadcopter platform used for flight control research, indoor autonomy, and swarm robotics experiments."
    },
    {
        id: "arduino-uno-q",
        name: "Arduino UNO Q",
        category: "Edge AI & Embedded",
        manufacturer: "Arduino",
        image: facilityImages["arduino-uno-q"] || null,
        description: "Dual-brain Linux SBC and microcontroller platform combining a Qualcomm Dragonwing QRB2210 MPU with an STM32U585 MCU for edge AI and real-time control."
    },
    {
        id: "arduino-ventuno-q",
        name: "Arduino VENTUNO Q",
        category: "Edge AI & Robotics",
        manufacturer: "Arduino",
        image: facilityImages["arduino-ventuno-q"] || null,
        description: "High-performance edge AI and robotics single-board computer featuring a Qualcomm Dragonwing IQ8 MPU and an STM32H5F5 real-time MCU."
    },
    {
        id: "arduino-portenta",
        name: "Arduino Portenta",
        category: "Industrial Embedded",
        manufacturer: "Arduino Pro",
        image: facilityImages["arduino-portenta"] || null,
        description: "Industrial-grade modular development platform designed for high-performance embedded systems, edge computing, and automation."
    }
];
