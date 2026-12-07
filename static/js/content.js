// Bilingual RingMo-World showcase content.
window.RINGMO_CONTENT = {
  "project": "RingMo-World",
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
      "en": "RingMo-World is a spatiotemporal world model that generates high-quality multimodal remote sensing samples on demand, filling gaps in sparse Earth observations to provide more continuous coverage.",
      "zh": "RingMo-World时空世界模型，面向多模态遥感数据按需生成高质量样本，实现对地观测从稀疏向连续的能力提升。"
    }
  },
  "spatial": {
    "cloudNote": {
      "en": "Clouds are illustrative. Completion results come from the original masked scenes.",
      "zh": "云层为示意，补全结果来自同一场景的遮挡实验。"
    },
    "title": {
      "en": "Spatial Completion",
      "zh": "空间补全"
    },
    "body": {
      "en": "Recover missing regions from partial observations.",
      "zh": "从局部观测中恢复缺失区域的影像。"
    },
    "tabGroup": {
      "en": "Spatial completion examples",
      "zh": "空间补全案例"
    },
    "cloudTab": {
      "en": "Cloud cover",
      "zh": "云层遮挡"
    },
    "pastisTab": {
      "en": "10 m reconstruction",
      "zh": "10 米重建"
    },
    "jilinTab": {
      "en": "0.75 m reconstruction",
      "zh": "0.75 米重建"
    },
    "pastisBody": {
      "en": "A shared 10 m representation helps recover field boundaries in the missing parts of a PASTIS-R image.",
      "zh": "利用统一地表表征，结合影像的可见区域，补全 PASTIS-R 十米影像中缺失的田块边界。"
    },
    "jilinBody": {
      "en": "A 10 m representation built from Sentinel and Landsat observations guides completion of a 0.75 m Jilin-1 image alongside its visible pixels.",
      "zh": "利用 Sentinel 和 Landsat 观测形成的 10 米表征，结合吉林一号影像的可见区域，补全 0.75 米影像中的缺失区域。"
    },
    "masked": {
      "en": "Masked input",
      "zh": "遮挡输入"
    },
    "baseline": {
      "en": "RGB only",
      "zh": "仅用 RGB"
    },
    "assisted": {
      "en": "With embedding",
      "zh": "加入表征"
    },
    "observed": {
      "en": "Observed image",
      "zh": "实测参考"
    },
    "reveal": {
      "en": "Compare reconstruction with and without the shared representation",
      "zh": "拖动对比加入表征前后的重建结果"
    },
    "pastisScore": {
      "en": "PASTIS-R · Test-set PSNR in masked regions: 20.43 dB with RGB alone, 27.90 dB with the embedding.",
      "zh": "PASTIS-R 测试集遮挡区域 PSNR 从 20.43 dB 提升至 27.90 dB。"
    },
    "jilinScore": {
      "en": "Jilin-1 · Test-set PSNR in masked regions: 15.86 dB with RGB alone, 22.37 dB with the embedding.",
      "zh": "吉林一号测试集遮挡区域 PSNR 从 15.86 dB 提升至 22.37 dB。"
    },
    "reconstruction": {
      "en": "Reconstruction",
      "zh": "重建结果"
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
      "en": "Generate observations for a specified resolution, modality, or object placement.",
      "zh": "按分辨率、模态或目标插入需求生成影像。"
    },
    "caption": {
      "en": "Object Insertion",
      "zh": "目标插入"
    },
    "insertionModalities": {
      "en": "Object insertion examples",
      "zh": "目标插入案例"
    },
    "opticalInsertion": {
      "en": "Optical",
      "zh": "光学"
    },
    "sarInsertion": {
      "en": "SAR",
      "zh": "SAR"
    },
    "sarBeforeAlt": {
      "en": "SAR scene before ship insertion",
      "zh": "舰船插入前的 SAR 场景"
    },
    "sarAfterAlt": {
      "en": "SAR scene after ship insertion",
      "zh": "同一 SAR 场景插入舰船后的结果"
    },
    "sarCase1Reveal": {
      "en": "Compare before and after SAR ship insertion in case 1",
      "zh": "拖动对比 SAR 案例 1 中舰船插入前后的场景"
    },
    "sarCase2Reveal": {
      "en": "Compare before and after SAR ship insertion in case 2",
      "zh": "拖动对比 SAR 案例 2 中舰船插入前后的场景"
    },
    "sarCase3Reveal": {
      "en": "Compare before and after SAR ship insertion in case 3",
      "zh": "拖动对比 SAR 案例 3 中舰船插入前后的场景"
    },
    "sarCase4Reveal": {
      "en": "Compare before and after SAR ship insertion in case 4",
      "zh": "拖动对比 SAR 案例 4 中舰船插入前后的场景"
    },
    "objects": {
      "en": "Objects",
      "zh": "目标"
    },
    "scenes": {
      "en": "Scenes",
      "zh": "场景"
    },
    "times": {
      "en": "Acquisition time",
      "zh": "时相"
    },
    "resolutions": {
      "en": "Resolution",
      "zh": "分辨率"
    },
    "modalities": {
      "en": "Modality",
      "zh": "模态"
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
      "en": "Compare baseball field insertion in case 1",
      "zh": "拖动对比案例 1 中棒球场插入前后的场景"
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
      "en": "Compare baseball field insertion in case 4",
      "zh": "拖动对比案例 4 中棒球场插入前后的场景"
    },
    "production": {
      "title": {
        "en": "On-demand production of remote sensing data",
        "zh": "遥感数据按需生产"
      },
      "body": {
        "en": "Starting from reference imagery, RingMo-World generates batches of samples for the objects, scenes and observation conditions a task requires.",
        "zh": "从参考影像出发，按任务指定目标、场景和观测条件，批量生成所需的遥感样本。"
      },
      "label": {
        "en": "Estimated production capacity",
        "zh": "预计产能"
      },
      "capacity": {
        "en": "About 1.2 million images in two weeks on one server with 8 A100 GPUs",
        "zh": "单台 8 卡 A100，约两周可生成 120 万张影像"
      }
    },
    "fieldBefore": {
      "en": "Park before baseball field insertion",
      "zh": "棒球场插入前的公园"
    },
    "fieldAfter": {
      "en": "Park after baseball field insertion",
      "zh": "棒球场插入后的公园"
    },
    "layoutInsertion": {
      "en": "Layout-guided",
      "zh": "按布局生成"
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
        "name": "RingMo-World",
        "status": {
          "en": "IEEE Transactions on Geoscience and Remote Sensing (accepted)",
          "zh": "IEEE Transactions on Geoscience and Remote Sensing（已接收）"
        }
      },
      {
        "id": "paper-1",
        "title": "TerraWorld: A Conditional Generative Foundation Model for Sparse-to-Continuous Earth Observation",
        "url": null,
        "name": "TerraWorld",
        "status": {
          "en": "IEEE Geoscience and Remote Sensing Magazine (accepted)",
          "zh": "IEEE Geoscience and Remote Sensing Magazine（已接收）"
        }
      },
      {
        "id": "paper-3",
        "title": "Plan, Decouple, Assimilate: Physics-Aware Object Insertion in Remote Sensing Imagery",
        "url": "https://proceedings.mlr.press/v306/hou26a.html",
        "name": "PDA",
        "status": {
          "en": "Proceedings of the 43rd International Conference on Machine Learning (ICML 2026), PMLR 306, pp. 44067–44086",
          "zh": "第 43 届国际机器学习大会（ICML 2026），PMLR 第 306 卷，44067–44086 页"
        },
        "resourceUrl": "https://github.com/AICyberTeam/Ringmo-World/tree/main/modules/pda_plus",
        "resourceLabel": {
          "en": "Code and extended version",
          "zh": "代码与扩展版本"
        }
      },
      {
        "id": "paper-4",
        "name": "CityRecast",
        "title": "CityRecast: Suppressing Persistent Artifacts in Generative Satellite 3D Reconstruction",
        "status": {
          "en": "arXiv:2611.32863 (2026), preprint",
          "zh": "arXiv:2611.32863（2026），预印本"
        },
        "url": "https://arxiv.org/abs/2611.32863"
      },
      {
        "id": "paper-embedding",
        "name": "RingMo-Embedding",
        "title": "RingMo-Embedding: Structured Spatiotemporal Representation Learning for Earth Observation",
        "url": null,
        "status": {
          "en": "Research manuscript",
          "zh": "研究手稿"
        }
      },
      {
        "id": "paper-fair-sar-2m",
        "name": "FAIR-SAR-2M",
        "title": "FAIR-SAR-2M: A Measured-Generated Full-Aspect SAR Dataset for Automatic Target Recognition",
        "url": null,
        "resourceUrl": "https://huggingface.co/datasets/SolrenLenira/FAIR_SAR_2M",
        "resourceLabel": {
          "en": "Dataset",
          "zh": "数据集"
        },
        "status": {
          "en": "Submitted to IEEE Transactions on Pattern Analysis and Machine Intelligence",
          "zh": "已投稿至 IEEE Transactions on Pattern Analysis and Machine Intelligence"
        }
      }
    ]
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
      "en": "10 m (A)",
      "zh": "十米（A）"
    },
    "case1": {
      "en": "10 m (B)",
      "zh": "十米（B）"
    },
    "case2": {
      "en": "Sub-meter (A)",
      "zh": "亚米（A）"
    },
    "case3": {
      "en": "Sub-meter (B)",
      "zh": "亚米（B）"
    },
    "allMethods": {
      "en": "Compare methods",
      "zh": "方法对比"
    },
    "prediction": {
      "en": "Future Prediction",
      "zh": "未来预测"
    },
    "completion": {
      "en": "Temporal Interpolation",
      "zh": "时序插帧"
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
      "en": "Video playback failed.",
      "zh": "视频播放失败。"
    },
    "openVideo": {
      "en": "Open video",
      "zh": "打开视频"
    },
    "spatialExamples": {
      "en": "Spatial completion examples",
      "zh": "空间补全案例"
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
      "en": "RingMo-World overview in English",
      "zh": "RingMo-World 概览视频（中文）"
    },
    "hefeiLabel": {
      "en": "Hefei 3D reconstruction and spatial analysis in English",
      "zh": "合肥三维重建与空间分析（中文）"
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
    },
    "codeLicense": {
      "en": "Code licensing",
      "zh": "代码许可说明"
    },
    "generationExamples": {
      "en": "Generation examples",
      "zh": "生成案例导航"
    },
    "experimentDetails": {
      "en": "Experiment details",
      "zh": "实验详情"
    },
    "points": {
      "en": "percentage points",
      "zh": "个百分点"
    },
    "measured": {
      "en": "Measured",
      "zh": "实测"
    },
    "generated": {
      "en": "Generated",
      "zh": "生成"
    },
    "downloadData": {
      "en": "Dataset",
      "zh": "数据集"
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
      "en": "Generated remote-sensing data support downstream applications.",
      "zh": "按需生成的遥感数据支撑下游应用。"
    },
    "spatial": {
      "en": "Recover missing spatial observations.",
      "zh": "恢复缺失区域的空间观测。"
    },
    "temporal": {
      "en": "Temporal Interpolation, Future Prediction and Cross-season Generation",
      "zh": "时序插帧、未来预测、跨季节生成"
    },
    "synthesis": {
      "en": "Object Insertion, Cross-modal Generation, Super-resolution and SAR Angle & Polarization",
      "zh": "目标插入、跨模态生成、超分辨率、SAR 角度与极化"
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
    "marina": {
      "en": "Marina",
      "zh": "游艇码头"
    },
    "village": {
      "en": "Village roads",
      "zh": "村镇道路"
    },
    "river": {
      "en": "River valley",
      "zh": "河谷"
    },
    "farmland": {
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
    "detectionTitle": {
      "en": "Few-shot object detection",
      "zh": "小样本目标检测"
    },
    "classificationTitle": {
      "en": "Few-shot SAR classification",
      "zh": "小样本 SAR 分类"
    },
    "reconstructionTitle": {
      "en": "Satellite 3D reconstruction",
      "zh": "卫星影像三维重建"
    },
    "reconstructionBody": {
      "en": "CityRecast reduces ghosting and streaks around buildings in low-elevation views. Compared with Skyfall-GS, FID-CLIP fell by 25.3% on DFC2019 and 51.8% on IARPA.",
      "zh": "CityRecast 减少了低视角下建筑边缘的重影与条纹。与 Skyfall-GS 相比，DFC2019 和 IARPA 上的 FID-CLIP 分别降低了 25.3% 和 51.8%。"
    },
    "detectionCaption": {
      "en": "MAR20-11-FewShot detection, mAP50 (%)",
      "zh": "MAR20-11-FewShot 检测结果（mAP50，%）"
    },
    "classificationCaption": {
      "en": "FAIR-SAR-2M classification, mean accuracy (%)",
      "zh": "FAIR-SAR-2M 分类结果（平均准确率，%）"
    },
    "reconstructionCaption": {
      "en": "Low-elevation rendering on four DFC2019 scenes and two IARPA scenes",
      "zh": "低视角渲染结果（DFC2019 共 4 个场景，IARPA 共 2 个场景）"
    },
    "detector": {
      "en": "Detector",
      "zh": "检测器"
    },
    "measuredOnly": {
      "en": "Measured only",
      "zh": "仅实测"
    },
    "plusGenerated": {
      "en": "Measured + generated",
      "zh": "实测＋生成"
    },
    "average": {
      "en": "Mean",
      "zh": "平均"
    },
    "subset": {
      "en": "Subset",
      "zh": "子集"
    },
    "protocol": {
      "en": "Angle setting",
      "zh": "角度设置"
    },
    "interpolation": {
      "en": "Interpolation",
      "zh": "内插"
    },
    "extrapolation": {
      "en": "Extrapolation",
      "zh": "外推"
    },
    "dataset": {
      "en": "Dataset",
      "zh": "数据集"
    },
    "method": {
      "en": "Method",
      "zh": "方法"
    },
    "detectionSource": {
      "en": "PDA · ICML 2026, Tables 3 and 10",
      "zh": "PDA 论文（ICML 2026），表 3、表 10"
    },
    "classSource": {
      "en": "Classification protocol and results",
      "zh": "分类实验设置与结果"
    },
    "citySource": {
      "en": "CityRecast, Figures 1 and 4 and Table 1",
      "zh": "CityRecast 论文图 1、图 4 和表 1"
    },
    "cityFigure": {
      "en": "Building façade",
      "zh": "建筑立面"
    },
    "skyAlt": {
      "en": "Skyfall-GS rendering of the building façade",
      "zh": "Skyfall-GS 的建筑立面渲染结果"
    },
    "cityAlt": {
      "en": "CityRecast rendering of the same façade",
      "zh": "CityRecast 在相同视角下的建筑立面渲染结果"
    },
    "cityReveal": {
      "en": "Compare Skyfall-GS and CityRecast renderings of the same building",
      "zh": "拖动对比 Skyfall-GS 与 CityRecast 对同一建筑的重建结果"
    },
    "detectionGain": {
      "en": "Adding PDA samples raised mean mAP50 by 17.07 percentage points.",
      "zh": "加入 PDA 生成样本后，平均 mAP50 提升 17.07 个百分点。"
    },
    "classificationGain": {
      "en": "Adding generated samples raised mean accuracy by 23.72 percentage points across 72 settings.",
      "zh": "加入生成样本后，72 组设置的平均准确率提升 23.72 个百分点。"
    },
    "resultsTable": {
      "en": "Experiment data",
      "zh": "实验数据"
    },
    "detectionFig": {
      "en": "PDA, Fig. 5",
      "zh": "PDA 图 5"
    },
    "classificationFig": {
      "en": "FAIR-SAR-2M, Fig. 10 (MR subset)",
      "zh": "FAIR-SAR-2M 图 10（MR 子集）"
    },
    "detectionPlot": {
      "en": "Four detectors on MAR20-11-FewShot: mAP50 for measured-only training and five measured-to-generated sample ratios.",
      "zh": "四种检测器在 MAR20-11-FewShot 上的 mAP50，从仅用实测影像到五种实测与生成样本配比。"
    },
    "classificationPlot": {
      "en": "Accuracy and Kappa for 12 classifiers on FAIR-SAR-MR, with and without generated samples, under angle interpolation and extrapolation.",
      "zh": "FAIR-SAR-MR 子集上，12 种分类器在加入生成样本前后的准确率和 Kappa，左图为角度内插，右图为外推。"
    },
    "classificationOpen": {
      "en": "Open full Figure 10 with all three subsets",
      "zh": "查看图 10 原图，含三个子集"
    },
    "detectionOpen": {
      "en": "Enlarge the original detection figure",
      "zh": "放大检测实验原图"
    },
    "districtFigure": {
      "en": "IARPA 002 residential district",
      "zh": "IARPA 002 住宅街区"
    },
    "districtReveal": {
      "en": "Compare Skyfall-GS and CityRecast renderings of the IARPA 002 residential district",
      "zh": "拖动对比 Skyfall-GS 与 CityRecast 对 IARPA 002 住宅街区的重建结果"
    },
    "cityDistrictAlt": {
      "en": "CityRecast rendering of the IARPA 002 residential district",
      "zh": "CityRecast 对 IARPA 002 住宅街区的重建结果"
    },
    "skyDistrictAlt": {
      "en": "Skyfall-GS rendering of the IARPA 002 residential district",
      "zh": "Skyfall-GS 对 IARPA 002 住宅街区的重建结果"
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
      "en": "Observations from multiple satellites are encoded into a shared representation of the land surface. Classification and segmentation use it directly, without processing each sensor’s imagery separately.",
      "zh": "将多颗卫星对同一地区的观测编码为统一的地表时空表征。分类、分割可直接使用这份表征，无需分别处理各传感器的原始影像。"
    },
    "requirements": {
      "en": "Generation requirements",
      "zh": "生成需求"
    },
    "requirementsBody": {
      "en": "Time, resolution, modality, objects and scenes",
      "zh": "时相、分辨率、模态、目标、场景"
    },
    "sarRequirements": {
      "en": "Viewing angle and polarization",
      "zh": "观测角度、极化方式"
    },
    "modelLabel": {
      "en": "Built on unified generation across space, time and spectrum",
      "zh": "以统一时空谱生成为核心"
    },
    "completion": {
      "en": "Spatial Completion",
      "zh": "空间补全"
    },
    "superresolution": {
      "en": "Super-resolution",
      "zh": "超分辨率"
    },
    "interpolation": {
      "en": "Temporal Interpolation",
      "zh": "时序插帧"
    },
    "seasonal": {
      "en": "Cross-season Generation",
      "zh": "跨季节生成"
    },
    "crossmodal": {
      "en": "Cross-modal Generation",
      "zh": "跨模态生成"
    },
    "prediction": {
      "en": "Future Prediction",
      "zh": "未来预测"
    },
    "insertion": {
      "en": "Object Insertion",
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
    "name": {
      "en": "RingMo-World Framework",
      "zh": "RingMo-World 框架"
    },
    "body": {
      "en": "RingMo-World uses unified generation across space, time and spectrum to produce remote-sensing data on demand.",
      "zh": "RingMo-World 以统一时空谱生成为核心，实现遥感数据按需生成。"
    },
    "embeddingLink": {
      "en": "How the representation guides image completion",
      "zh": "查看表征如何辅助影像补全"
    }
  },
  "seasonal": {
    "title": {
      "en": "Cross-season Generation",
      "zh": "跨季节生成"
    },
    "body": {
      "en": "Generate the appearance of a target season from a reference observation.",
      "zh": "以参考观测为条件，生成指定季节的场景外观。"
    }
  },
  "superresolution": {
    "title": {
      "en": "Super-resolution",
      "zh": "超分辨率"
    },
    "body": {
      "en": "Recover finer spatial detail at ×2 and ×4 resolution.",
      "zh": "通过 ×2 与 ×4 超分辨率生成，恢复更精细的空间细节。"
    }
  },
  "sar": {
    "title": {
      "en": "SAR Angle & Polarization",
      "zh": "SAR 角度与极化"
    },
    "azimuth": {
      "en": "Azimuth",
      "zh": "方位角"
    },
    "polarization": {
      "en": "Full polarization",
      "zh": "全极化"
    }
  }
};
