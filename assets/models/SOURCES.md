# Local inference assets

All runtime and weight requests use local project URLs. User photos and face descriptors are processed in browser memory. Models are loaded only when a user starts the corresponding experiment.

## Face comparison

- Runtime: [face-api.js 0.22.2](https://github.com/justadudewhohacks/face-api.js/tree/0.22.2), MIT. The upstream license is preserved at `face/LICENSE.txt`.
- Vendored bundle: https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/dist/face-api.min.js
- [Upstream model weights](https://github.com/justadudewhohacks/face-api.js/tree/0.22.2/weights): Tiny Face Detector, tiny 68-point face landmarks, and face recognition network (128-D). Manifests and referenced shards are unchanged.
- The recognition network is the upstream ResNet-based descriptor model. It is not named or presented as FaceNet, ArcFace or RetinaFace. Euclidean distance is a feature distance, not an identity probability. The illustrative threshold requires independent calibration for real use.
- CPU execution avoids requiring a specific GPU/backend. A fresh input canvas is supplied to each inference so display overlays cannot affect the model input.

## Pose estimation

- Runtime: [MediaPipe Tasks Vision 0.10.21](https://www.npmjs.com/package/@mediapipe/tasks-vision/v/0.10.21), Apache-2.0. Upstream documentation and license are preserved at `pose/README-upstream.md` and `pose/LICENSE.txt`.
- Bundle and SIMD/non-SIMD WebAssembly: https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21/
- [Google model documentation](https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker/index).
- Model: https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task
- Pose Landmarker Lite float16 v1; 33 landmarks per person, up to 4 people, IMAGE mode. Model outputs are distinguished from geometry rules used for static posture descriptions. Image-plane angles are not calibrated 3D joint measurements, and this is not I3D action inference or video tracking.

## Course examples

The face example uses the original `assets/evidence/retinaface-result.jpg`. The pose example selects the central image region (355, 8, 140, 187) from the original `assets/evidence/lab7-alphapose.jpg`. Original annotated screenshots remain unchanged. New model overlays are computed from these inputs, and examples are identified as course screenshots.

File sizes and SHA-256 digests are recorded in `manifest.json`.

## Algorithm comparison studio additions

- ImageNet classification: official EfficientNet-Lite0 and Lite2, float32/v1. Source pattern: `https://storage.googleapis.com/mediapipe-models/image_classifier/efficientnet_lite{0,2}/float32/1/efficientnet_lite{0,2}.tflite`. Documentation: https://ai.google.dev/edge/mediapipe/solutions/vision/image_classifier
- Segmentation: official DeepLabV3 and Selfie Multiclass 256×256, float32/v1, source pattern `https://storage.googleapis.com/mediapipe-models/image_segmenter/{deeplab_v3,selfie_multiclass_256x256}/float32/1/{deeplab_v3,selfie_multiclass_256x256}.tflite`. Documentation: https://ai.google.dev/edge/mediapipe/solutions/vision/image_segmenter
- Pose Full: `https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/1/pose_landmarker_full.task`, paired with the existing Lite model.
- Face detector ablation: face-api.js 0.22.2 SSD-MobileNetv1 manifests and shards from the same upstream weights directory as Tiny Face Detector. Alignment and the recognition network are held fixed.
- MediaPipe runtime and license are reused, not downloaded at runtime. A comparison LRU retains at most two MediaPipe instances.
- The 40-method catalog in `js/studio-data.js` includes original primary source links and explicit implementation boundaries. Mechanism studies, pretrained inference and numerical algorithms are separately labeled.
