# Temporal Modeling Pipeline

`scripts/run_all.sh` processes source imagery into a monthly image sequence and video. Run commands from `modules/ringmoworld/` with the local resources described in [Data preparation](datasets.md) and [Model weights](../README.md#model-weights).

## Monthly image sequence

| Stage | Entry point | Output |
| --- | --- | --- |
| Resample and tile GeoTIFFs | `scripts/preprocess/step1_downsample.py` | `work/<date>_1024.png`, `work/<date>_2048.png` |
| Inspect imagery | `scripts/preprocess/step2_diagnose.py` | `work/report_diagnose.txt` |
| Harmonize observations | `scripts/preprocess/step3_harmonize.py` | `work/<date>_2048h.png` |
| Stage anchors | `scripts/run_all.sh` | `src/<date>.png` copied from the 1024-pixel working images |
| Interpolate | `scripts/inference/run_months.py` | `out/<segment>/f00.png` through `f44.png` |
| Select monthly frames | `scripts/postprocess/select_frames.py` | `gen/<segment>_<index>.png` |
| Assemble monthly images | `scripts/postprocess/step4_assemble.py` | `outputs/monthly_optical/2024-XX.png` |
| Export video | `scripts/postprocess/step5_video.py`, `scripts/postprocess/step6_raw.py` | Annotated and image-only MP4 files under `outputs/` |

The monthly assembly uses 2048-pixel harmonized anchors, produced with `WORK_SIZE=1024`. `configs/months_plan.json` records anchor assignments and interpolation intervals. Generated frame indices use:

```text
index = floor((month - start_month) / (end_month - start_month) * (frame_count - 1) + 0.5)
```

`select_frames.py --verify-step4` checks the selected filenames against the assembly script. The product's 2024 month labels are nominal labels for the demonstration; anchor filenames retain their acquisition dates.

```bash
bash scripts/run_all.sh --dry-run
bash scripts/run_all.sh
```

Use `--skip-preprocess` to reuse `work/` and `--with-prediction` to run the prediction branch as well.

## Future Prediction

`run_prediction.py` reads sequences grouped under `SOSB_<resolution>/`, `DOSB_<resolution>/` and `DODB_<resolution>/`. Each sequence has numbered JPG frames and a corresponding WR-Model feature array.

| Protocol | Resolution | Input and output | Expert selection |
| --- | --- | --- | --- |
| `paper` | 256 × 256 | Four input frames, four predicted frames | Motion index by default |
| `i2v512` | 512 × 512 | Four input frames, five predicted frames per group; four groups from a 32-frame clip | `--routing dirname` selects by regime directory |

The generated videos are named `predict_<group>.mp4` under the configured output directory. Commands and checkpoint requirements are in [Future Prediction](../README.md#future-prediction-wg-model).

## Temporal Interpolation

`run_months.py` conditions generation on observed anchor pairs. The built-in Chengdu example uses two configured intervals and generates 45 frames per interval. For another area, supply square PNG observations and a segments JSON file using the format in `configs/segments_example.json`.

The urban expansion experiment uses the inpainting protocol described in Section IV-D of the RingMo-World paper. Its 300-city image collection and task checkpoints are configured as local research resources. The repository provides the processing and inference code; resource access is listed in [Code and model access](../../../docs/release-status.md).
