# Cross-modal images from TerraWorld

These examples come from image objects embedded in the author-supplied manuscript **TerraWorld: A Conditional Generative Foundation Model for Sparse-to-Continuous Earth Observation**.

| Case | PDF page | Figure / row | Embedded image dimensions |
| --- | ---: | --- | --- |
| SAR → optical, harbor | 19 | Figure 10 / (a) | 256 × 256 |
| SAR → optical, urban | 19 | Figure 10 / (c) | 256 × 256 |
| NIR → optical, urban | 20 | Figure 11 / (a) | 512 × 512 |
| NIR → optical, farmland | 20 | Figure 11 / (d) | 512 × 512 |

Each scene contains the conditioning image, the generated optical image from the figure's “Ours” column, and the observed optical target.

## Extraction

SAR files preserve the PNG bytes returned by PyMuPDF's image extractor. The NIR image objects have a negative vertical display transform in the PDF, so their rows are reversed to match the page orientation. This permutation preserves the pixel values, including the source NIR inputs' dark, quantized appearance.

The dimensions above describe the embedded manuscript images. The website caps each comparison at those dimensions and provides enlargement controls for the source images.

[provenance.json](provenance.json) records the manuscript SHA-256, PDF page, image object identifiers, coordinates, orientation and output hashes.

## Related source figures

Complete comparison figures are stored in `modules/terraworld/docs/figures/`. The archive at `static/images/crossmodal-*.png` contains 137 × 137 SAR and 140 × 140 NIR crops from those figures. The current galleries and README use the extracted image objects in this directory.
