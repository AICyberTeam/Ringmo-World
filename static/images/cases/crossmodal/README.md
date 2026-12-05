# Cross-modal examples from the TerraWorld manuscript

The active website and repository examples use image objects extracted from the author-supplied manuscript **TerraWorld: A Conditional Generative Foundation Model for Sparse-to-Continuous Earth Observation**. They show the same four scenes as the earlier website crops.

| Case | PDF page | Figure / row | Embedded image dimensions |
| --- | ---: | --- | --- |
| SAR → optical, harbor | 19 | Figure 10 / (a) | 256 × 256 |
| SAR → optical, urban | 19 | Figure 10 / (c) | 256 × 256 |
| NIR → optical, urban | 20 | Figure 11 / (a) | 512 × 512 |
| NIR → optical, farmland | 20 | Figure 11 / (d) | 512 × 512 |

Each scene includes the original conditioning image, the generated optical image (the figure's “Ours” column), and the observed optical target. SAR files preserve the PNG bytes returned by PyMuPDF's image extractor. NIR image objects have a negative vertical display transform in the PDF; their rows are flipped to match the displayed page. This is a lossless pixel permutation. No resizing, interpolation, recoloring, or detail synthesis is applied.

These dimensions describe embedded manuscript images, not sensor resolution. The NIR inputs' dark and quantized appearance is present in the source. The webpage caps each comparison at the source dimensions and offers separate enlargement controls.

`provenance.json` records the source manuscript's SHA-256, PDF page and image object identifiers, image coordinates, orientation, and output hashes. The original 137 × 137 SAR and 140 × 140 NIR crops remain archived under `static/images/crossmodal-*.png`; they are no longer used by the website or README. The complete comparison figures remain in `modules/terraworld/docs/figures/` for context.
