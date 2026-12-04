// Editable bilingual copy. All research figures and videos use English labels.
window.RINGMO_CONTENT = {
  "project": "RingMo-World",
  "default_language": "en",
  "hero": {
    "subtitle": {
      "en": "Spatiotemporal World Modeling for Remote Sensing",
      "zh": "面向遥感观测的时空世界模型"
    },
    "institute": {
      "en": "Aerospace Information Research Institute, Chinese Academy of Sciences",
      "zh": "中国科学院空天信息创新研究院"
    },
    "laboratory": {
      "en": "National Key Laboratory of Target Cognition and Application Technology",
      "zh": "目标认知与应用技术国家级重点实验室"
    }
  },
  "overview": {
    "title": {
      "en": "TL;DR",
      "zh": "研究概述"
    },
    "body": {
      "en": "RingMo-World learns from sparse Earth observations to generate missing imagery and model how the surface changes.",
      "zh": "RingMo-World从离散观测中学习地表变化，生成缺失时空条件下的遥感影像。"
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
      "en": "Scene Generation",
      "zh": "场景生成"
    },
    "body": {
      "en": "Generate targets in new environments while preserving their structure.",
      "zh": "保留目标结构，生成适配新环境的遥感场景。"
    }
  },
  "hefei": {
    "title": {
      "en": "Hefei in 3D",
      "zh": "合肥三维重建"
    },
    "body": {
      "en": "From satellite imagery to urban reconstruction and spatial analysis.",
      "zh": "从遥感影像生成到城市三维重建与空间分析。"
    }
  },
  "method": {
    "title": {
      "en": "Method",
      "zh": "方法"
    },
    "body": {
      "en": "Global and local reference observations guide generation under specified acquisition conditions.",
      "zh": "通过全局与局部参考观测，约束指定成像条件下的影像生成。"
    }
  },
  "evaluation": {
    "title": {
      "en": "Quantitative Results",
      "zh": "实验结果"
    },
    "note": {
      "en": "FVD / FID: lower is better. mAP50: higher is better; mean over four detectors.",
      "zh": "FVD、FID越低越好；mAP50越高越好，取四种检测器的均值。"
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
        "type": "research_paper",
        "links": [],
        "url": null,
        "venue": null,
        "venue_zh": null,
        "year": null,
        "topic": {
          "zh": "遥感状态学习、预测与生成",
          "en": "State representation, prediction, and generation for remote sensing"
        },
        "authors": "Yingyan Hou, Yi Jiang, Wanxuan Lu, Liangyu Xu, Yilong Zhang, Chao Ren, Hongfeng Yu, Yixiao Wang, Xian Sun"
      },
      {
        "id": "paper-1",
        "title": "TerraWorld: A Conditional Generative Foundation Model for Sparse-to-Continuous Earth Observation",
        "type": "research_paper",
        "links": [],
        "url": null,
        "venue": null,
        "venue_zh": null,
        "year": null,
        "topic": {
          "zh": "由稀疏观测到连续观测的条件生成",
          "en": "Conditional generation from sparse Earth observations"
        },
        "authors": "Yingyan Hou, Xianchi Dong, Fangjie Tan, Boqian Lin, Jinzhao Zhu, Wanxuan Lu, Chao Ren, Yixiao Wang, Hongfeng Yu, Peijin Wang, Xian Sun"
      },
      {
        "id": "paper-3",
        "title": "Plan, Decouple, Assimilate: Physics-Aware Object Insertion in Remote Sensing Imagery",
        "venue": "Proceedings of the 43rd International Conference on Machine Learning",
        "venue_zh": "第43届国际机器学习大会论文集",
        "year": 2026,
        "volume": "306",
        "pages": "44067–44086",
        "type": "conference",
        "links": [
          {
            "label": "Paper",
            "url": "https://proceedings.mlr.press/v306/hou26a.html"
          }
        ],
        "url": "https://proceedings.mlr.press/v306/hou26a.html",
        "topic": {
          "zh": "遥感场景中的物理感知目标插入",
          "en": "Physics-aware object insertion in remote-sensing scenes"
        },
        "authors": "Yingyan Hou, Xianchi Dong, Chao Ren, Wanxuan Lu, Zihan Wei, Hongfeng Yu, Yixiao Wang, Xian Sun"
      }
    ]
  },
  "future_work": {
    "title": {
      "en": "Toward a Holographic Digital Earth",
      "zh": "走向全息数字地球"
    },
    "body": {
      "en": "Our next step is a continuously updated Earth model that connects imagery with 3D structure and physical properties, and answers quantitative questions about geographic change.",
      "zh": "下一步，将影像与三维结构、物理属性对应到持续更新的地球模型，针对地理变化给出有观测依据的定量结果。"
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
      "zh": "时间补全"
    },
    "task": {
      "en": "Task",
      "zh": "任务"
    },
    "metric": {
      "en": "Metric",
      "zh": "指标"
    },
    "baseline": {
      "en": "Baseline",
      "zh": "基准"
    },
    "source": {
      "en": "Source",
      "zh": "来源"
    },
    "videoTask": {
      "en": "Video prediction · 4 → 4 frames",
      "zh": "视频预测 · 4帧 → 4帧"
    },
    "objectTask": {
      "en": "Object insertion",
      "zh": "目标插入"
    },
    "detectTask": {
      "en": "Data augmentation",
      "zh": "数据增广"
    },
    "realOnly": {
      "en": "Real data",
      "zh": "真实数据"
    },
    "worldTable": {
      "en": "Table VII",
      "zh": "表 VII"
    },
    "insertTable": {
      "en": "Table 1",
      "zh": "表 1"
    },
    "detectTable": {
      "en": "Table 3",
      "zh": "表 3"
    },
    "paperLink": {
      "en": "Paper",
      "zh": "论文链接"
    },
    "authors": {
      "en": "Authors",
      "zh": "作者"
    },
    "citation": {
      "en": "BibTeX",
      "zh": "引用"
    },
    "copy": {
      "en": "Copy",
      "zh": "复制"
    },
    "copied": {
      "en": "Copied",
      "zh": "已复制"
    },
    "copyFallback": {
      "en": "Select and copy the citation.",
      "zh": "请选中并复制引用。"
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
    }
  },
  "media": {
    "overviewVideo": "static/videos/overview/playlist.m3u8",
    "overviewPoster": "static/images/overview-poster.jpg",
    "hefeiVideo": "static/videos/hefei-en/playlist.m3u8",
    "hefeiPoster": "static/images/hefei-poster-en.jpg",
    "prediction": "static/images/prediction-comparison-en.png",
    "completion": "static/images/temporal-completion-en.png",
    "synthesis": "static/images/image23.jpeg",
    "method": "static/images/image24.png"
  },
  "bibtex": "@InProceedings{pmlr-v306-hou26a,\n  title = {Plan, Decouple, Assimilate: Physics-Aware Object Insertion in Remote Sensing Imagery},\n  author = {Hou, Yingyan and Dong, Xianchi and Ren, Chao and Lu, Wanxuan and Wei, Zihan and Yu, Hongfeng and Wang, Yixiao and Sun, Xian},\n  booktitle = {Proceedings of the 43rd International Conference on Machine Learning},\n  pages = {44067--44086},\n  year = {2026},\n  volume = {306},\n  series = {Proceedings of Machine Learning Research},\n  publisher = {PMLR},\n  url = {https://proceedings.mlr.press/v306/hou26a.html}\n}"
};
