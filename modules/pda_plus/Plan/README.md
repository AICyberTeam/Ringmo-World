# Object Insertion: Planning

This directory provides scene-aware placement for optical Object Insertion using the SegEarthOV3 adapter and SAM3. Supply the input images, DOTA labels and SAM3 checkpoint at the local paths below.

## Directory Layout

```text
Plan/
├── batch_Seg_AAP.py
├── segearthov3_segmentor.py
├── configs/mar20_names.txt
├── sam3/
├── data/MAR20_seg/train_sub/images/
├── data/MAR20_seg/train_sub/labelTxt/
├── models/sam3.pt
└── outputs/generated_labels/
```

The contents of `data/`, `models/`, and `outputs/` are ignored by Git. Runtime paths are resolved relative to the `Plan` directory.

## Installation and Usage

Run these commands from `modules/pda_plus/Plan/`.

```bash
python -m pip install -r requirements.txt
python batch_Seg_AAP.py
```

Before running the module, place the SAM3 checkpoint at `models/sam3.pt` and organize the input images and DOTA labels according to the directory layout above. Class names are configured in `configs/mar20_names.txt`, and generated results are written to `outputs/generated_labels/`.

## Acknowledgements

This codebase is developed based on the SegEarth-OV-3 repository by Earth Insights, with additional modifications and extensions for our method.

Original repository: [SegEarth-OV-3](https://github.com/earth-insights/SegEarth-OV-3).
