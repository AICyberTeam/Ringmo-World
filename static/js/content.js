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
    },
    "laboratory": {
      "en": "",
      "zh": "目标认知与应用技术国家级重点实验室"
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
    "cloudTab": {
      "en": "Cloud Removal",
      "zh": "去云"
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
      "en": "Generate imagery for specified objects, layouts, SAR viewing angles or polarizations.",
      "zh": "按指定目标、布局、SAR 观测角度或极化方式生成影像。"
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
      "en": "Layout-guided Generation",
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
        "status": "IEEE Transactions on Geoscience and Remote Sensing (accepted)"
      },
      {
        "id": "paper-1",
        "title": "TerraWorld: A Conditional Generative Foundation Model for Sparse-to-Continuous Earth Observation",
        "url": null,
        "name": "TerraWorld",
        "status": "IEEE Geoscience and Remote Sensing Magazine (accepted)"
      },
      {
        "id": "paper-3",
        "title": "Plan, Decouple, Assimilate: Physics-Aware Object Insertion in Remote Sensing Imagery",
        "url": "https://proceedings.mlr.press/v306/hou26a.html",
        "name": "PDA",
        "status": "Proceedings of the 43rd International Conference on Machine Learning (ICML 2026), PMLR 306, pp. 44067–44086",
        "resourceUrl": "https://arxiv.org/abs/2609.18329",
        "resourceLabel": {
          "en": "Extended version",
          "zh": "扩展版本"
        }
      },
      {
        "id": "paper-4",
        "name": "CityRecast",
        "title": "CityRecast: Suppressing Persistent Artifacts in Generative Satellite 3D Reconstruction",
        "status": "arXiv:2611.32863 (2026), preprint",
        "url": "https://arxiv.org/abs/2611.32863"
      },
      {
        "id": "paper-embedding",
        "name": "RingMo-Embedding",
        "title": "RingMo-Embedding: Structured Spatiotemporal Representation Learning for Earth Observation",
        "url": null,
        "status": "Research manuscript"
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
        "status": "arXiv"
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
      "en": "Object insertion, layout-guided generation, SAR viewing angle and SAR polarization",
      "zh": "目标插入、按布局生成、SAR 角度与 SAR 极化"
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
      "en": "CityRecast combines satellite observations with generated views to reconstruct building façades and residential blocks.",
      "zh": "CityRecast 结合卫星观测与生成的多视角影像，重建建筑立面和住宅街区。"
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
      "en": "CityRecast low-elevation rendering scores",
      "zh": "CityRecast 低视角渲染指标"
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
      "en": "View the matched-view comparisons in Figure 4",
      "zh": "查看论文图 4 的同视角对比"
    },
    "cityFigure": {
      "en": "Building façade",
      "zh": "建筑立面"
    },
    "cityAlt": {
      "en": "CityRecast rendering of the building façade",
      "zh": "CityRecast 重建的建筑立面"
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
    "cityDistrictAlt": {
      "en": "CityRecast rendering of the IARPA 002 residential district",
      "zh": "CityRecast 对 IARPA 002 住宅街区的重建结果"
    },
    "baselineLabel": {
      "en": "Baseline",
      "zh": "对比方法"
    },
    "baselineFacadeAlt": {
      "en": "Baseline rendering of the building façade",
      "zh": "对比方法重建的建筑立面"
    },
    "baselineDistrictAlt": {
      "en": "Baseline rendering of the IARPA 002 residential district",
      "zh": "对比方法重建的 IARPA 002 住宅街区"
    },
    "compareFacade": {
      "en": "Compare the building façade from the same viewpoint",
      "zh": "滑动对比同一视角下的建筑立面"
    },
    "compareDistrict": {
      "en": "Compare the IARPA 002 residential district from the same viewpoint",
      "zh": "滑动对比同一视角下的 IARPA 002 住宅街区"
    },
    "segmentation": {
      "title": {
        "en": "Crop type segmentation",
        "zh": "作物类型分割"
      },
      "body": {
        "en": "A segmentation head reads the land-surface representation to map crop types. RingMo-Embedding achieves 33.91% mIoU on m-SA-Crop-Type.",
        "zh": "利用地表时空表征识别每个像素的作物类型。RingMo-Embedding 在 m-SA-Crop-Type 上的 mIoU 为 33.91%。"
      },
      "source": {
        "en": "RingMo-Embedding, Fig. 7 and Table II",
        "zh": "RingMo-Embedding 图 7、表 II"
      },
      "input": {
        "en": "Input (evaluation area in red)",
        "zh": "输入影像（红框为评估区域）"
      },
      "prediction": {
        "en": "Prediction",
        "zh": "分割结果"
      },
      "reference": {
        "en": "Ground truth",
        "zh": "真实标注"
      },
      "inputAlt": {
        "en": "Satellite image of agricultural fields with the evaluation area outlined in red.",
        "zh": "农田卫星影像，红框标出分割评估区域。"
      },
      "predictionAlt": {
        "en": "Crop types predicted by RingMo-Embedding in the outlined area.",
        "zh": "RingMo-Embedding 对红框区域内作物类型的预测。"
      },
      "referenceAlt": {
        "en": "Reference crop type labels for the same area.",
        "zh": "同一区域的作物类型标注。"
      }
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
      "en": "Joint generation across space, time and spectrum",
      "zh": "时空谱联合生成"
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
    "representation": {
      "en": "Shared spatiotemporal representation of the land surface",
      "zh": "统一地表时空表征"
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
    }
  },
  "sar": {
    "azimuth": {
      "en": "Azimuth",
      "zh": "方位角"
    },
    "polarization": {
      "en": "Full polarization",
      "zh": "全极化"
    },
    "angleTab": {
      "en": "SAR Viewing Angle",
      "zh": "SAR 角度"
    },
    "polarizationTab": {
      "en": "SAR Polarization",
      "zh": "SAR 极化"
    }
  },
  "imageReconstruction": {
    "history": {
      "en": "Historical optical and SAR observations",
      "zh": "历史光学与 SAR 观测"
    },
    "representation": {
      "en": "10 m land-surface representation",
      "zh": "10 米地表时空表征"
    },
    "pastisTab": {
      "en": "10 m reconstruction",
      "zh": "10 米重建"
    },
    "jilinTab": {
      "en": "0.75 m reconstruction",
      "zh": "0.75 米重建"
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
      "en": "RGB + history",
      "zh": "RGB + 历史表征"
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
      "en": "PASTIS-R test set, masked regions: PSNR rises from 20.43 to 27.90 dB with historical features.",
      "zh": "PASTIS-R 测试集遮挡区域 PSNR 由 20.43 dB 提升至 27.90 dB。"
    },
    "jilinScore": {
      "en": "Jilin-1 test set, masked regions: PSNR rises from 15.86 to 22.37 dB with historical features.",
      "zh": "吉林一号测试集遮挡区域 PSNR 由 15.86 dB 提升至 22.37 dB。"
    },
    "reconstruction": {
      "en": "Reconstruction",
      "zh": "重建结果"
    },
    "jilinBody": {
      "en": "The shared representation and visible pixels in a 0.75 m Jilin-1 image guide reconstruction of the missing waterfront.",
      "zh": "结合这份表征与吉林一号 0.75 米影像中的可见像素，重建缺失的港口岸线。"
    },
    "pastisBody": {
      "en": "The same representation guides reconstruction of missing field boundaries using the visible pixels in a 10 m PASTIS-R image.",
      "zh": "结合这份表征与 PASTIS-R 十米影像中的可见像素，重建缺失的田块边界。"
    }
  },
  "sensorDecoupled": {
    "title": {
      "en": "Sensor-Decoupled Generation",
      "zh": "传感器解耦生成"
    }
  }
};
