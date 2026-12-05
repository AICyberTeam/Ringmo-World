# Object Insertion: Generation

This directory provides FLUX.2 LoRA training and latent MATA inference for optical Object Insertion. Supply the input data, base model and task LoRA at local paths before running a launcher.

## Directory Layout

```text
generation/
├── scripts/gen_train/
├── scripts/gen_infer/
├── src/flux2/
├── data/
├── models/
├── checkpoints/
└── output/
```

Place the base model weights at the following default locations:

```text
models/FLUX.2-klein-base-4B/flux-2-klein-base-4b.safetensors
models/FLUX.2-ae/ae.safetensors
```

## Inference

Run the following command from `modules/pda_plus/generation/`. `CHECKPOINT_DIR` selects the task LoRA directory, `DATA_ROOT` selects the input data and `OUTPUT_DIR` selects the result directory.

```bash
CHECKPOINT_DIR=/path/to/insertion-lora \
DATA_ROOT=/path/to/insertion-data \
OUTPUT_DIR=/path/to/insertion-results \
bash scripts/gen_infer/run_inference_insertion_seg_mata_latent.sh
```

## Training

```bash
bash scripts/gen_train/run_train_insertion_seg.sh
```

All default paths are resolved relative to the `generation` directory. They can be overridden with command-line arguments or environment variables.

## Acknowledgements

This project is built upon the official FLUX.2 implementation developed by Black Forest Labs. We thank the authors for releasing their code and models.

Original repository: [FLUX.2](https://github.com/black-forest-labs/flux2).
