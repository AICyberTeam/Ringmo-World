// Bilingual RingMoWorld showcase content.
window.RINGMO_CONTENT = {
  "project": "RingMoWorld",
  "default_language": "en",
  "hero": {
    "subtitle": {
      "en": "Bridging Real and Virtual Worlds for Remote Sensing Data Generation",
      "zh": "虚实共生，开启遥感数据生产新模式"
    },
    "institute": {
      "en": "Aerospace Information Research Institute, Chinese Academy of Sciences",
      "zh": "中国科学院空天信息创新研究院"
    },
    "laboratory": {
      "en": "National Key Laboratory of Target Cognition and Application Technology",
      "zh": "目标认知与应用技术国家级重点实验室"
    },
    "title": {
      "en": "RingMo-World:",
      "zh": "时空世界模型RingMo-World："
    }
  },
  "overview": {
    "title": {
      "en": "Overview",
      "zh": "研究概述"
    },
    "body": {
      "en": "RingMoWorld is a spatiotemporal world modeling framework for generating remote-sensing data on demand, turning sparse Earth observations into continuous data.",
      "zh": "RingMoWorld 是面向遥感数据按需生成的时空世界模型框架。从稀疏遥感观测中生成所需数据，支撑遥感数据由离散走向连续。"
    }
  },
  "spatial": {
    "title": {
      "en": "Image Completion",
      "zh": "影像补全"
    },
    "body": {
      "en": "Complete missing observations at 10 m and sub-meter scales.",
      "zh": "补全十米与亚米尺度的缺失观测。"
    }
  },
  "temporal": {
    "title": {
      "en": "Temporal Modeling",
      "zh": "时序建模"
    }
  },
  "synthesis": {
    "title": {
      "en": "Multi-condition Generation",
      "zh": "多条件生成"
    },
    "body": {
      "en": "Specify the target, scene, time, resolution, and modality to generate the required observations.",
      "zh": "按目标、场景、时相、分辨率和模态组织生成需求。"
    },
    "caption": {
      "en": "Object Insertion",
      "zh": "目标插入"
    },
    "conditionsTitle": {
      "en": "Condition Combinations",
      "zh": "条件组合"
    },
    "objects": {
      "en": "200 object instances",
      "zh": "200 个目标实例"
    },
    "scenes": {
      "en": "50 scenes",
      "zh": "50 个场景"
    },
    "times": {
      "en": "10 time points",
      "zh": "10 个时相"
    },
    "resolutions": {
      "en": "3 resolutions",
      "zh": "3 档分辨率"
    },
    "modalities": {
      "en": "4 modalities",
      "zh": "4 种模态"
    },
    "scaleLabel": {
      "en": "Estimated production scale",
      "zh": "生成规模估算"
    },
    "scaleNumber": {
      "en": "1.2 million images",
      "zh": "120 万张"
    },
    "scaleBody": {
      "en": "About two weeks on one server with 8 A100 GPUs, for the condition combinations shown.",
      "zh": "按上述条件组合，单台 8 卡 A100 服务器约两周可完成生成。"
    },
    "beforeLabel": {
      "en": "Before",
      "zh": "插入前"
    },
    "afterLabel": {
      "en": "After",
      "zh": "插入后"
    },
    "beforeAlt": {
      "en": "Scene before aircraft insertion",
      "zh": "飞机插入前的场景"
    },
    "afterAlt": {
      "en": "Scene after aircraft insertion",
      "zh": "同一场景插入飞机后的结果"
    },
    "case1": {
      "en": "Case 1",
      "zh": "案例 1"
    },
    "case1Reveal": {
      "en": "Compare before and after aircraft insertion in case 1",
      "zh": "拖动对比案例 1 中飞机插入前后的场景"
    },
    "case2": {
      "en": "Case 2",
      "zh": "案例 2"
    },
    "case2Reveal": {
      "en": "Compare before and after aircraft insertion in case 2",
      "zh": "拖动对比案例 2 中飞机插入前后的场景"
    },
    "case3": {
      "en": "Case 3",
      "zh": "案例 3"
    },
    "case3Reveal": {
      "en": "Compare before and after aircraft insertion in case 3",
      "zh": "拖动对比案例 3 中飞机插入前后的场景"
    },
    "case4": {
      "en": "Case 4",
      "zh": "案例 4"
    },
    "case4Reveal": {
      "en": "Compare before and after aircraft insertion in case 4",
      "zh": "拖动对比案例 4 中飞机插入前后的场景"
    }
  },
  "hefei": {
    "title": {
      "en": "Hefei in 3D",
      "zh": "合肥三维重建"
    },
    "body": {
      "en": "Explore urban structure and building detail from satellite imagery.",
      "zh": "从卫星影像重建城市空间，呈现建筑细节。"
    }
  },
  "papers": {
    "title": {
      "en": "Related Papers",
      "zh": "相关论文"
    },
    "items": [
      {
        "id": "paper-2",
        "title": "RingMo-World: A World Modeling Framework for Dynamic Remote Sensing Perception, Understanding, Prediction, and Generation",
        "url": null,
        "name": "RingMoWorld",
        "status": {
          "en": "IEEE TGRS · Accepted",
          "zh": "IEEE TGRS · 已接收"
        },
        "publicationPending": true
      },
      {
        "id": "paper-1",
        "title": "TerraWorld: A Conditional Generative Foundation Model for Sparse-to-Continuous Earth Observation",
        "url": null,
        "name": "TerraWorld",
        "status": {
          "en": "IEEE GRSM · Accepted",
          "zh": "IEEE GRSM · 已接收"
        },
        "publicationPending": true
      },
      {
        "id": "paper-3",
        "title": "Plan, Decouple, Assimilate: Physics-Aware Object Insertion in Remote Sensing Imagery",
        "url": "https://proceedings.mlr.press/v306/hou26a.html",
        "name": "PDA",
        "status": {
          "en": "ICML 2026",
          "zh": "ICML 2026"
        }
      },
      {
        "id": "paper-pda-plus",
        "name": "PDA++",
        "title": "PDA++: Field-Aligned Planning and Scene-Adaptive Insertion in Remote Sensing",
        "url": "https://arxiv.org/abs/2609.18329",
        "status": {
          "en": "arXiv · 2026",
          "zh": "arXiv · 2026"
        }
      },
      {
        "id": "paper-4",
        "name": "CityRecast",
        "title": "CityRecast: Suppressing Persistent Artifacts in Generative Satellite 3D Reconstruction",
        "status": {
          "en": "arXiv · 2026",
          "zh": "arXiv · 2026"
        },
        "url": "https://arxiv.org/html/2611.32863v1"
      },
      {
        "id": "paper-embedding",
        "name": "RingMo-Embedding",
        "title": "RingMo-Embedding: Structured Spatiotemporal Representation Learning for Earth Observation",
        "url": null
      }
    ]
  },
  "future_work": {
    "title": {
      "en": "Toward a Holographic Digital Earth",
      "zh": "走向全息数字地球"
    },
    "body": {
      "en": "From generating data on demand to acquiring geographic knowledge on demand.",
      "zh": "从数据按需生成，走向知识按需获取。"
    }
  },
  "ui": {
    "skip": {
      "en": "Skip to content",
      "zh": "跳转到正文"
    },
    "video": {
      "en": "Video",
      "zh": "视频"
    },
    "papers": {
      "en": "Papers",
      "zh": "论文"
    },
    "github": {
      "en": "GitHub",
      "zh": "GitHub"
    },
    "input": {
      "en": "Input",
      "zh": "输入"
    },
    "groundTruth": {
      "en": "Ground truth",
      "zh": "实测影像"
    },
    "case0": {
      "en": "10 m · A",
      "zh": "十米 · A"
    },
    "case1": {
      "en": "10 m · B",
      "zh": "十米 · B"
    },
    "case2": {
      "en": "Sub-meter · A",
      "zh": "亚米 · A"
    },
    "case3": {
      "en": "Sub-meter · B",
      "zh": "亚米 · B"
    },
    "allMethods": {
      "en": "Compare methods",
      "zh": "方法对比"
    },
    "prediction": {
      "en": "Future Prediction",
      "zh": "未来帧预测"
    },
    "completion": {
      "en": "Temporal Completion",
      "zh": "时序补全"
    },
    "paperLink": {
      "en": "Paper",
      "zh": "论文链接"
    },
    "language": {
      "en": "Language",
      "zh": "语言"
    },
    "close": {
      "en": "Close figure",
      "zh": "关闭图片"
    },
    "enlarge": {
      "en": "Enlarge figure",
      "zh": "放大图片"
    },
    "reveal": {
      "en": "Input and generated image comparison",
      "zh": "拖动对比输入与生成影像"
    },
    "videoFallback": {
      "en": "Your browser does not support this video.",
      "zh": "浏览器不支持此视频。"
    },
    "code": {
      "en": "Code",
      "zh": "代码"
    },
    "watchOverview": {
      "en": "Watch overview",
      "zh": "播放概览视频"
    },
    "watchHefei": {
      "en": "Watch Hefei demo",
      "zh": "播放合肥演示"
    },
    "videoError": {
      "en": "Unable to play here.",
      "zh": "视频暂时无法播放。"
    },
    "openVideo": {
      "en": "Open video",
      "zh": "打开视频"
    },
    "publicationPending": {
      "en": "Link after publication",
      "zh": "正式发表后更新链接"
    },
    "spatialExamples": {
      "en": "Image completion examples",
      "zh": "影像补全案例"
    },
    "temporalResults": {
      "en": "Temporal modeling examples",
      "zh": "时序建模案例"
    },
    "earthAlt": {
      "en": "Earth from space",
      "zh": "太空视角下的地球"
    },
    "overviewLabel": {
      "en": "RingMoWorld overview in English",
      "zh": "RingMoWorld 概览视频（中文）"
    },
    "hefeiLabel": {
      "en": "Hefei 3D reconstruction and spatial analysis in English",
      "zh": "合肥三维重建与空间分析（中文原版）"
    },
    "sections": {
      "en": "Project sections",
      "zh": "项目内容导航"
    },
    "figure": {
      "en": "Research figure",
      "zh": "研究图像"
    },
    "openOriginal": {
      "en": "Open original video",
      "zh": "打开原版视频"
    },
    "paperDetails": {
      "en": "Paper details",
      "zh": "论文信息"
    },
    "retryVideo": {
      "en": "Retry playback",
      "zh": "重新播放"
    }
  },
  "media": {
    "overviewVideo": {
      "en": "static/videos/overview/playlist.m3u8",
      "zh": "static/videos/overview-zh-stream/playlist.m3u8"
    },
    "overviewPoster": "static/images/overview-earth.jpg",
    "hefeiVideo": {
      "en": "static/videos/hefei-en.mp4",
      "zh": "static/videos/hefei-zh.mp4"
    },
    "hefeiPoster": {
      "en": "static/images/hefei-poster-en.jpg",
      "zh": "static/images/hefei-poster.jpg"
    }
  },
  "capabilities": {
    "title": {
      "en": "Capabilities",
      "zh": "能力概览"
    },
    "body": {
      "en": "From observations to data generation and downstream applications.",
      "zh": "从观测出发，按需生成数据，服务下游应用。"
    },
    "spatial": {
      "en": "Recover missing spatial observations.",
      "zh": "恢复缺失区域的空间观测。"
    },
    "temporal": {
      "en": "Complete time series and predict future frames.",
      "zh": "补全缺失时刻，预测未来影像。"
    },
    "synthesis": {
      "en": "Generate data under specified target, scene, time, resolution, and modality conditions.",
      "zh": "按目标、场景、时相、分辨率与模态生成数据。"
    },
    "reconstructionTitle": {
      "en": "3D Reconstruction",
      "zh": "三维重建"
    },
    "reconstruction": {
      "en": "Reduce artifacts and recover clearer building detail.",
      "zh": "减少重影与伪影，恢复更清晰的建筑细节。"
    },
    "generationTitle": {
      "en": "Data Generation",
      "zh": "数据生成"
    },
    "applicationTitle": {
      "en": "Application Gains",
      "zh": "应用提升"
    },
    "crossmodal": {
      "en": "Generate optical imagery from SAR and near-infrared observations.",
      "zh": "由 SAR、近红外观测生成可见光影像。"
    },
    "detectionTitle": {
      "en": "Training Data Augmentation",
      "zh": "补充训练样本"
    },
    "detection": {
      "en": "Improve few-shot detection and recognition accuracy.",
      "zh": "提升小样本检测识别精度"
    }
  },
  "crossmodal": {
    "title": {
      "en": "Cross-modal Generation",
      "zh": "跨模态生成"
    },
    "body": {
      "en": "Generate optical imagery of the same area from SAR or near-infrared observations.",
      "zh": "以 SAR 或近红外观测为条件，生成同一区域的可见光影像。"
    },
    "sar": {
      "en": "SAR → Optical",
      "zh": "SAR → 光学"
    },
    "nir": {
      "en": "NIR → Optical",
      "zh": "近红外 → 光学"
    },
    "sarInput": {
      "en": "SAR input",
      "zh": "SAR 输入"
    },
    "nirInput": {
      "en": "Near-infrared input",
      "zh": "近红外输入"
    },
    "generated": {
      "en": "Generated optical",
      "zh": "生成光学影像"
    },
    "truth": {
      "en": "Observed optical",
      "zh": "实测光学影像"
    },
    "harbor": {
      "en": "Harbor",
      "zh": "港口码头"
    },
    "urban": {
      "en": "Urban area",
      "zh": "城市场景"
    },
    "fields": {
      "en": "Farmland",
      "zh": "农田"
    },
    "examples": {
      "en": "Cross-modal generation examples",
      "zh": "跨模态生成示例"
    }
  },
  "applications": {
    "title": {
      "en": "Downstream Applications",
      "zh": "下游应用"
    },
    "body": {
      "en": "Generated observations provide additional training data and supervision for remote-sensing tasks.",
      "zh": "将生成观测用于模型训练与场景重建，改善下游任务表现。"
    },
    "detectionTitle": {
      "en": "Few-shot Detection & Recognition",
      "zh": "小样本检测识别"
    },
    "detectionBody": {
      "en": "Generated samples supplement scarce real training data.",
      "zh": "生成样本补充稀缺的实测训练数据。"
    },
    "detectionGain": {
      "en": "+17.07 points",
      "zh": "+17.07 个百分点"
    },
    "detectionMetric": {
      "en": "Average detection mAP50",
      "zh": "平均检测 mAP50"
    },
    "detectionNote": {
      "en": "Mean over four detectors on MAR20-11-FewShot, compared with training on real data alone.",
      "zh": "MAR20-11-FewShot 上四类检测器的平均结果，相较仅使用实测数据训练。"
    },
    "reconstructionTitle": {
      "en": "Clearer 3D Reconstructions",
      "zh": "三维重建质量提升"
    },
    "reconstructionBody": {
      "en": "Reduce ghosting and streaks to recover building detail in low-elevation views.",
      "zh": "抑制低视角下的重影与条纹，恢复建筑细节。"
    },
    "reconstructionMetric": {
      "en": "Lower FID-CLIP",
      "zh": "FID-CLIP 降低"
    },
    "reconstructionNote": {
      "en": "Low-elevation rendering quality relative to Skyfall-GS.",
      "zh": "相较 Skyfall-GS 的低视角渲染质量改善。"
    },
    "viewEvidence": {
      "en": "Results and evaluation",
      "zh": "查看实验依据"
    },
    "watchReconstruction": {
      "en": "Explore the 3D demo",
      "zh": "查看三维演示"
    }
  },
  "framework": {
    "title": {
      "en": "Framework",
      "zh": "整体框架"
    },
    "observations": {
      "en": "Sparse Earth observations",
      "zh": "稀疏遥感观测"
    },
    "observationsBody": {
      "en": "Reference images and image sequences",
      "zh": "参考影像与观测序列"
    },
    "requirements": {
      "en": "Generation requirements",
      "zh": "生成需求"
    },
    "requirementsBody": {
      "en": "Time, resolution, modality, objects and placement",
      "zh": "时相、分辨率、模态、目标与位置"
    },
    "modelLabel": {
      "en": "Spatiotemporal World Modeling Framework",
      "zh": "时空世界模型框架"
    },
    "conditionTitle": {
      "en": "Conditional Observation Generation",
      "zh": "多条件观测生成"
    },
    "conditionStep1": {
      "en": "Reference and task conditioning",
      "zh": "参考观测与任务条件"
    },
    "conditionStep2": {
      "en": "Conditional diffusion generation",
      "zh": "条件扩散生成"
    },
    "temporalTitle": {
      "en": "Temporal Representation and Prediction",
      "zh": "时序表征与预测"
    },
    "temporalStep1": {
      "en": "Spatiotemporal representation",
      "zh": "时空表征学习"
    },
    "temporalStep2": {
      "en": "Temporal generation",
      "zh": "时序生成"
    },
    "objectTitle": {
      "en": "Object Placement and Insertion",
      "zh": "目标规划与插入"
    },
    "objectStep1": {
      "en": "Placement planning",
      "zh": "目标位置规划"
    },
    "objectStep2": {
      "en": "Object insertion and harmonization",
      "zh": "目标插入与外观融合"
    },
    "completion": {
      "en": "Image completion",
      "zh": "空间补全"
    },
    "superresolution": {
      "en": "Super-resolution",
      "zh": "超分辨率"
    },
    "interpolation": {
      "en": "Temporal interpolation",
      "zh": "时序插帧"
    },
    "seasonal": {
      "en": "Cross-season generation",
      "zh": "跨季节生成"
    },
    "crossmodal": {
      "en": "Cross-modal generation",
      "zh": "跨模态生成"
    },
    "prediction": {
      "en": "Future prediction",
      "zh": "时序预测"
    },
    "insertion": {
      "en": "Object insertion",
      "zh": "目标插入"
    },
    "output": {
      "en": "Remote-sensing data on demand",
      "zh": "按需遥感数据"
    },
    "analysis": {
      "en": "Remote-sensing analysis",
      "zh": "遥感解译"
    },
    "reconstruction": {
      "en": "3D reconstruction",
      "zh": "三维重建"
    },
    "details": {
      "en": "Method details",
      "zh": "方法说明"
    },
    "conditionDetails": {
      "en": "TerraWorld uses reference imagery and task conditions to support image completion, super-resolution, cross-modal generation, temporal interpolation, and cross-season generation.",
      "zh": "TerraWorld 利用参考影像与任务条件生成所需观测，支持空间补全、超分辨率、跨模态生成、插帧及跨季节生成。"
    },
    "temporalDetails": {
      "en": "The RingMoWorld temporal component learns spatiotemporal representations with the WR-Model and uses the WG-Model for temporal interpolation and future prediction.",
      "zh": "RingMoWorld 的时序组件通过 WR-Model 学习时空表征，由 WG-Model 完成时序插帧与后续变化预测。"
    },
    "objectDetails": {
      "en": "The PDA methods plan object placement from the reference object and scene conditions, then insert the object and harmonize its appearance with the scene.",
      "zh": "PDA 系列方法根据参考目标与场景条件规划插入位置，通过目标插入与外观融合构建指定场景。"
    }
  }
};
