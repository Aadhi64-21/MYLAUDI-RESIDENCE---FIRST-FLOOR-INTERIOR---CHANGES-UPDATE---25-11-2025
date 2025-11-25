var APP_DATA = {
  "scenes": [
    {
      "id": "0-master-bedroom",
      "name": "Master bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.03760041149999438,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": 1.5883003162674196,
          "pitch": -0.010046479633524896,
          "rotation": 0,
          "target": "1-pooja"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-pooja",
      "name": "Pooja",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": -0.5683702112892455,
          "pitch": -0.02665974539814897,
          "rotation": 4.71238898038469,
          "target": "0-master-bedroom"
        },
        {
          "yaw": -2.4228393136146487,
          "pitch": -0.00938662664563239,
          "rotation": 1.5707963267948966,
          "target": "2-kitchen"
        },
        {
          "yaw": -2.687889568062811,
          "pitch": -0.0015857552352027682,
          "rotation": 3.141592653589793,
          "target": "3-dinning"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-kitchen",
      "name": "Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.07620278704786898,
        "pitch": -0.0010889525770707564,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": -3.015713497297888,
          "pitch": 0.043009814657199996,
          "rotation": 0,
          "target": "5-utility"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-dinning",
      "name": "Dinning",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": -0.055022506644791136,
          "pitch": 0,
          "rotation": 3.141592653589793,
          "target": "2-kitchen"
        },
        {
          "yaw": 1.3809792482622871,
          "pitch": -0.004584126387699783,
          "rotation": 4.71238898038469,
          "target": "0-master-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-cascade",
      "name": "Cascade",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": -1.0764819984110776,
          "pitch": -0.03133719128747359,
          "rotation": 4.71238898038469,
          "target": "1-pooja"
        },
        {
          "yaw": 0.33204668156986017,
          "pitch": -0.07912021231021171,
          "rotation": 0,
          "target": "5-utility"
        },
        {
          "yaw": 2.9066116695946613,
          "pitch": -0.03889214649688455,
          "rotation": 3.141592653589793,
          "target": "2-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-utility",
      "name": "Utility",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": 0.8446496264914742,
          "pitch": -0.08270749670375999,
          "rotation": 0.7853981633974483,
          "target": "3-dinning"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
