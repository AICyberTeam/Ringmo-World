# Anchor images

Store observed anchor frames as square PNG files named by acquisition date. The built-in Chengdu configuration expects:

```text
src/
  20200229.png
  20220116.png
  20231127.png
  20250113.png
  20250525.png
```

Supply the images locally before running `scripts/inference/run_months.py`. Set `DATA_DIR` to use another input directory. A custom anchor sequence is configured with `--segments` and the format in `configs/segments_example.json`.

Data formats and the distinction between acquisition dates and product month labels are described in [Data preparation](../docs/datasets.md).
