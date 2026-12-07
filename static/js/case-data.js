window.RINGMO_CASES = {
  "spatial": {
    "cases": [
      {
        "id": "0010627_0_rgb",
        "input": "static/images/cases/spatial/12_0010627_0_rgb/cloud.png",
        "output": "static/images/cases/spatial/12_0010627_0_rgb/output.png",
        "truth": "static/images/cases/spatial/12_0010627_0_rgb/truth.png",
        "scene": "track"
      },
      {
        "id": "0004378_0_rgb",
        "input": "static/images/cases/spatial/16_0004378_0_rgb/cloud.png",
        "output": "static/images/cases/spatial/16_0004378_0_rgb/output.png",
        "truth": "static/images/cases/spatial/16_0004378_0_rgb/truth.png",
        "scene": "village"
      },
      {
        "id": "0004435_0_rgb",
        "input": "static/images/cases/spatial/19_0004435_0_rgb/cloud.png",
        "output": "static/images/cases/spatial/19_0004435_0_rgb/output.png",
        "truth": "static/images/cases/spatial/19_0004435_0_rgb/truth.png",
        "scene": "industrial"
      },
      {
        "id": "0001158_0_rgb",
        "input": "static/images/cases/spatial/18_0001158_0_rgb/cloud.png",
        "output": "static/images/cases/spatial/18_0001158_0_rgb/output.png",
        "truth": "static/images/cases/spatial/18_0001158_0_rgb/truth.png",
        "scene": "fields"
      }
    ]
  },
  "seasonal": {
    "cases": [
      {
        "id": "SEQ4120059202",
        "from": "winter",
        "to": "summer",
        "input": "static/images/cases/seasonal/SEQ4120059202/input.png",
        "output": "static/images/cases/seasonal/SEQ4120059202/output.png",
        "truth": "static/images/cases/seasonal/SEQ4120059202/truth.png"
      },
      {
        "id": "SEQ4120001564",
        "from": "autumn",
        "to": "winter",
        "input": "static/images/cases/seasonal/SEQ4120001564/input.png",
        "output": "static/images/cases/seasonal/SEQ4120001564/output.png",
        "truth": "static/images/cases/seasonal/SEQ4120001564/truth.png"
      },
      {
        "id": "SEQ4120041756",
        "from": "summer",
        "to": "spring",
        "input": "static/images/cases/seasonal/SEQ4120041756/input.png",
        "output": "static/images/cases/seasonal/SEQ4120041756/output.png",
        "truth": "static/images/cases/seasonal/SEQ4120041756/truth.png"
      },
      {
        "id": "SEQ26144_t0",
        "from": "spring",
        "to": "winter",
        "size": 512,
        "input": "static/images/cases/seasonal/SEQ26144_t0/input.png",
        "output": "static/images/cases/seasonal/SEQ26144_t0/output.png",
        "truth": "static/images/cases/seasonal/SEQ26144_t0/truth.png"
      }
    ]
  },
  "superresolution": {
    "cases": [
      {
        "id": "008031",
        "scales": {
          "2": {
            "input": "static/images/cases/superresolution/008031/input-x2.png",
            "output": "static/images/cases/superresolution/008031/output-x2.png",
            "truth": "static/images/cases/superresolution/008031/truth.png",
            "comparison": "static/images/cases/superresolution/008031/comparison-x2.png",
            "inputSize": 256,
            "psnr": "38.147",
            "ssim": "0.96904"
          },
          "4": {
            "input": "static/images/cases/superresolution/008031/input-x4.png",
            "output": "static/images/cases/superresolution/008031/output-x4.png",
            "truth": "static/images/cases/superresolution/008031/truth.png",
            "comparison": "static/images/cases/superresolution/008031/comparison-x4.png",
            "inputSize": 128,
            "psnr": "31.392",
            "ssim": "0.90600"
          }
        }
      },
      {
        "id": "008036",
        "scales": {
          "2": {
            "input": "static/images/cases/superresolution/008036/input-x2.png",
            "output": "static/images/cases/superresolution/008036/output-x2.png",
            "truth": "static/images/cases/superresolution/008036/truth.png",
            "comparison": "static/images/cases/superresolution/008036/comparison-x2.png",
            "inputSize": 256,
            "psnr": "35.557",
            "ssim": "0.94812"
          },
          "4": {
            "input": "static/images/cases/superresolution/008036/input-x4.png",
            "output": "static/images/cases/superresolution/008036/output-x4.png",
            "truth": "static/images/cases/superresolution/008036/truth.png",
            "comparison": "static/images/cases/superresolution/008036/comparison-x4.png",
            "inputSize": 128,
            "psnr": "30.051",
            "ssim": "0.86475"
          }
        }
      },
      {
        "id": "008034",
        "scales": {
          "2": {
            "input": "static/images/cases/superresolution/008034/input-x2.png",
            "output": "static/images/cases/superresolution/008034/output-x2.png",
            "truth": "static/images/cases/superresolution/008034/truth.png",
            "comparison": "static/images/cases/superresolution/008034/comparison-x2.png",
            "inputSize": 256,
            "psnr": "37.715",
            "ssim": "0.95821"
          },
          "4": {
            "input": "static/images/cases/superresolution/008034/input-x4.png",
            "output": "static/images/cases/superresolution/008034/output-x4.png",
            "truth": "static/images/cases/superresolution/008034/truth.png",
            "comparison": "static/images/cases/superresolution/008034/comparison-x4.png",
            "inputSize": 128,
            "psnr": "29.947",
            "ssim": "0.84171"
          }
        }
      }
    ]
  },
  "layout": {
    "sizes": {
      "input": 512,
      "output": 512,
      "truth": 800
    },
    "cases": [
      {
        "id": "06352",
        "scene": "largeTanks",
        "input": "static/images/cases/insertion-layout/06352-layout.webp",
        "output": "static/images/cases/insertion-layout/06352-generated.webp",
        "truth": "static/images/cases/insertion-layout/06352-reference.webp"
      },
      {
        "id": "10195",
        "scene": "tankFarm",
        "input": "static/images/cases/insertion-layout/10195-layout.webp",
        "output": "static/images/cases/insertion-layout/10195-generated.webp",
        "truth": "static/images/cases/insertion-layout/10195-reference.webp"
      },
      {
        "id": "06505",
        "scene": "highway",
        "input": "static/images/cases/insertion-layout/06505-layout.webp",
        "output": "static/images/cases/insertion-layout/06505-generated.webp",
        "truth": "static/images/cases/insertion-layout/06505-reference.webp"
      },
      {
        "id": "08983",
        "scene": "parkingLot",
        "input": "static/images/cases/insertion-layout/08983-layout.webp",
        "output": "static/images/cases/insertion-layout/08983-generated.webp",
        "truth": "static/images/cases/insertion-layout/08983-reference.webp"
      }
    ]
  }
};
