(function(){const t=registerEnglishLesson;
t('meanshift','Mean Shift and density modes','Mean Shift does not require a preset cluster count. It repeatedly moves each window toward the weighted mean of nearby samples until motion is small, seeking density modes.',[
'Clustering through mean updates','Collect samples in a window, compute their mean and move the window to it. Nonuniform samples pull the center toward denser regions. Different starts may converge to one mode; nearby modes are subsequently merged.',
'Bandwidth sets observation scale','Small bandwidths expose local detail and more modes. Large bandwidths combine more distant structure. No preset K does not mean no complexity control. This flat-kernel example computes trajectories on a fixed dataset.',
'From points to image regions','Joint color–position features avoid indiscriminately combining distant pixels of similar color. SLIC instead forms compact local clusters in Lab and spatial coordinates. Neither method obtains semantic categories from color alone.'
],[
'Understand bandwidth, mean updates, stopping and mode merging without confusing color regions with semantics.',
'If a flat-kernel neighborhood contains [2,3,4,8], its mean is 4.25. If bandwidth admits only [2,3,4], the update is 3. Joint image features need separate spatial and color scales because their units differ.',
'Record bandwidth, kernel and stopping rules. Merge nearby converged modes and inspect fragments and boundaries. Semantic mIoU requires semantic ground truth; color reconstruction MSE measures approximation only.',
'Mean Shift finds modes without a preset cluster count. SLIC uses target count and compactness to create basic regions for later processing.',
'Fix starts and samples; increase iterations at h=25.','Keep iterations fixed and change h to 90 to inspect merged neighborhoods.',
'Iterations determine convergence progress; bandwidth changes the density scale. The output still depends on parameters.'
],[
'Compare h=25 and h=90, increasing iterations first to inspect paths and endpoints.','Nearby endpoints still need a merging rule; their count is not a semantic class count.','Does not specifying a cluster count mean Mean Shift needs no tuning?','Yes','No; bandwidth strongly affects the result','Only label names are needed','Bandwidth controls the scale at which density is examined.'
]);
t('canny','Canny: gradients to connected edges','A strong gradient is not always a stable edge. Smoothing, gradients, nonmaximum suppression and hysteresis turn wide responses into thin, connected boundaries.',[
'Smooth before differentiation','Differences amplify high-frequency noise. Gaussian smoothing suppresses it, but excessive smoothing removes small structure. Horizontal and vertical derivatives yield magnitude and direction, initially with wide edge responses.',
'Thin the response','Compare each pixel with neighbors along its gradient direction and retain local maxima. This demo computes NMS with four quantized directions on one synthetic pattern.',
'Connect weak and strong responses','Values above the high threshold are strong edges. Intermediate values survive only when connected to a strong edge. If the selected low threshold exceeds the high one, the effective low threshold is clamped to avoid reversed ordering.'
],[
'Match smoothing, gradients, thinning and connectivity to their visible effects.',
'For Tlow=35 and Thigh=90, magnitude 120 is strong, 60 is weak and 20 is discarded. Weak responses survive only through a path to a strong edge. NMS finds local directional maxima, not one global maximum.',
'Thresholds and σ trade noise against detail. With boundary ground truth, report precision/recall at a defined localization tolerance. More edge pixels do not automatically mean a better result.',
'Contours support measurement, preprocessing and geometry. They contain no class labels and may not close; they are not complete semantic segmentation.',
'Inspect gradient, NMS and connected-edge outputs in order.','Fix σ and vary thresholds to distinguish isolated weak responses from connected ones.',
'Thinning controls response width; hysteresis uses connectivity between strong and weak responses.'
],[
'Switch stages and inspect line width, then raise the high threshold and inspect lost weak connections.','Canny yields edges, not road/vehicle semantics, and does not guarantee closed contours.','When can a weak response below the high threshold survive?','Whenever it is bright','When connected to a strong edge','Whenever it is near the center','Hysteresis retains connected weak evidence and rejects isolated responses.'
]);
t('fcn','FCN, upsampling and skip fusion','Classification compresses space into categories, while segmentation predicts every pixel. FCN retains spatial features and combines upsampling with multilevel fusion.',[
'From image-level to pixel-level classification','Replacing fully connected operations with convolution produces spatial class-score grids. Deep features carry semantics and larger receptive fields, but repeated pooling reduces localization detail.',
'Size restoration is not information recovery','Interpolation or learned transposed convolution enlarges a coarse grid, without exactly inverting downsampling. This demo actually downsamples an analytic response and applies bilinear interpolation.',
'Fuse semantics and detail','FCN combines coarse deep semantics with shallow spatial cues. This illustration blends a known synthetic detail map using λ. It explains numerical fusion without claiming trained FCN predictions or real accuracy gains.'
],[
'Explain complementary deep semantics and shallow localization, separating upsampling from mathematical inversion.',
'For transposed convolution N=2, S=2, P=0 and K=3, O=(2−1)×2+3=5; implementations may add output_padding. Skip fusion combines class responses after spatial alignment.',
'Per-class IoU=TP/(TP+FP+FN), with mIoU averaging classes. Pixel accuracy can hide missing small objects under imbalance. The analytic illustration does not calculate model accuracy.',
'FCN extends classification into dense prediction. Enlarging a grid alone cannot ensure correct semantics or recovered detail.',
'Set detail weight to zero and compare 4×, 8× and 16× coarse scales.','Fix the coarse scale and increase detail weight, tracing boundary changes to the added response.',
'Coarse grids lose detail; the supplied detail response changes boundaries. This explains fusion rather than proving a real FCN improvement.'
],[
'Increase the coarse scale from 4× to 16×, then vary fusion weight and inspect thin structures.','Transposed convolution is not a true inverse; resolution alone does not establish localization accuracy.','Why combine shallow features after upsampling?','They retain richer spatial detail','They always know every semantic class','Only to enlarge the file','Deep features supply semantics while shallow features can recover boundary localization cues.'
]);
t('hog','HOG, sliding windows and multiscale search','HOG describes local gradient orientations; sliding windows search locations. Separating representation and search explains traditional object detection.',[
'Describe contours with gradient statistics','Color may change while contour orientation remains relatively stable. HOG aggregates weighted orientation votes in cells and normalizes neighboring cells in blocks, emphasizing shape while reducing some contrast sensitivity.',
'Cells, blocks and window descriptors','A common unsigned HOG uses nine bins over 0–180°. Practical implementations interpolate orientation and spatial votes. This diagram performs two-bin linear voting on analytic gradients and shows window coverage.',
'Search density versus compute','Each position and scale produces a feature vector and classifier score. Smaller stride increases search coverage and cost; varying apparent object size requires a pyramid. The window count here is geometric, not accuracy.'
],[
'Construct orientation votes and separate descriptor quality from search coverage.',
'Nine unsigned bins are 20° apart. A 30° gradient votes equally into 20° and 40°. A 320×192 region, 64×64 window and stride 32 give (8+1)×(4+1)=45 windows.',
'Block normalization reduces contrast effects. Evaluate detection with fixed pyramids, stride, thresholds and NMS, rather than substitute cropped-patch classification accuracy.',
'HOG+SVM separates a hand-designed shape representation from a learned classifier. Occlusion, pose and weak texture remain challenges, and dense scanning is costly.',
'Set the direction to 30° and verify equal neighboring-bin votes.','Hold direction fixed and vary stride to inspect the number of search positions.',
'Orientation changes the descriptor; stride changes search density. They affect different stages.'
],[
'Rotate the contour and inspect votes, then reduce stride and count windows.','Patch classification accuracy does not measure full-video recall; coverage, scale and postprocessing also matter.','What usually happens when sliding-window stride decreases?','Fewer positions','More positions and computation','The object class changes directly','Denser search evaluates more locations but still does not guarantee complete recall.'
]);
t('detectors','Two-stage and one-stage detection','Faster R-CNN proposes regions before refinement; YOLO predicts directly on feature maps. The distinction concerns information flow and objectives, rather than an absolute accuracy–speed split.',[
'Shared computation in two-stage systems','Early R-CNN repeatedly ran a network on individual proposals. Faster R-CNN shares backbone features, predicts proposals with RPN, then extracts regional features for classification and box refinement. Proposal generation is learned.',
'Direct dense prediction','YOLO-style heads jointly organize position, objectness and class outputs. YOLO v1 illustrates grids and shared class probabilities; later versions change scale, box parameterization and training. Their output structures are not interchangeable.',
'Region alignment and instance masks','Mask R-CNN adds a pixel-mask branch and uses RoIAlign to reduce quantization misalignment. A box gives a rectangular extent; an instance mask describes shape. This diagram shows architecture without running deep weights.'
],[
'Distinguish shared backbones, proposals, regional features and dense prediction.',
'Classic YOLO v1 with S=7, B=2 and C=20 outputs 7×7×(2×5+20)=7×7×30. Each cell shares class probabilities. Later anchor-based or anchor-free multiscale parameterizations differ.',
'Compare AP, latency, throughput and memory on the same split, resolution and hardware. Backbone and postprocessing choices matter; stage count alone does not determine speed or quality.',
'Faster R-CNN illustrates RPN and feature sharing; Mask R-CNN adds masks. RoIAlign interpolates continuous coordinates to preserve spatial alignment.',
'Choose two-stage detection and locate RPN and RoI processing.','Switch to one-stage prediction and identify direct spatial box/class outputs.',
'The architectures organize proposals and classification/regression differently, but both need features, training objectives and postprocessing.'
],[
'Switch architectures and expand stages to identify proposals and shared computation.','Actual speed and accuracy also depend on backbone, input size, training and hardware.','What does Faster R-CNN’s RPN primarily output?','Proposals and objectness','A final per-pixel semantic map','The image file format','RPN predicts candidate regions and objectness for second-stage processing.'
]);
t('metrics','IoU, precision/recall and AP','A high-scoring box can be poorly localized, and several boxes may duplicate one object. Evaluation needs class, localization, one-to-one matching and score ranking.',[
'IoU constrains localization','Intersection divided by union measures overlap. A same-class prediction must meet the IoU threshold to match. Each ground-truth instance matches once; extra duplicates are false positives and unmatched truths are false negatives.',
'Score threshold selects a working point','Raising the score cutoff changes retained candidates and precision/recall. This demo actually matches five preset candidates to two artificial truths; it is not a model test-set evaluation.',
'AP uses the complete ranking','Add predictions in descending score order, form a precision envelope and integrate over recall. This example uses interpolated integration over the full recall range. The display cutoff moves the working point without changing complete-ranking AP.'
],[
'Calculate TP/FP/FN under one-to-one matching and distinguish a threshold working point from AP.',
'For two truths and three retained predictions, two distinct matches plus one duplicate give TP=2, FP=1, FN=0, Precision=2/3 and Recall=1. A well-localized duplicate is not another TP.',
'Specify class, IoU threshold and AP integration protocol. mAP averages classes and some protocols also average IoU thresholds. Changing the displayed score cutoff does not change this complete ranking.',
'Analyze localization, misses, false detections and duplicates separately. Select operating thresholds on validation data, then report held-out test performance.',
'Fix IoU and change confidence to move the P/R point.','Fix confidence and raise IoU to reject coarse localization.',
'Score thresholds select candidates, IoU defines acceptable localization and AP summarizes the ranking.'
],[
'Raise IoU to turn loosely localized boxes into FP, then separate score working points from AP.','Training loss, an illustrative image AP and independent test-set mAP are different quantities.','After one truth is matched, how is a later duplicate normally counted?','Another TP','FP','An extra ground-truth object','One-to-one evaluation cannot award multiple true positives for the same object.'
]);
t('fingerprint','Fingerprint ridges, minutiae and orientation','Fingerprint recognition compares where ridges end or branch, and whether minutia positions, directions and structural relationships agree.',[
'Enhance before extraction','Poor contrast, damage, breaks and deformation corrupt local structure. A typical pipeline estimates orientation and valid regions, enhances ridges with filters such as Gabor, then binarizes and thins before extracting minutiae.',
'Minutiae are more than coordinates','Endings and bifurcations have position, direction and type. Finger rotation changes coordinates, so matching needs alignment and deformation handling. Orientation and neighborhood structure help reject coincidental proximity.',
'What this illustration computes','Analytic ridges and artificial minutiae illustrate rotation and tolerance. The right template rotates the left one; the count measures unaligned points within a positional tolerance. It is neither extraction nor recognition accuracy.'
],[
'Understand minutia position, orientation and type, together with alignment and tolerance.',
'A rotation gives x′=xcosθ−ysinθ and y′=xsinθ+ycosθ. At θ=90°, (10,0) becomes (0,10). The same minutia can therefore have a large coordinate difference before alignment.',
'Real recognition evaluates FAR/FRR and sample quality. Larger tolerance may admit both true and accidental correspondences, so validate orientation, type and local structure.',
'Ridge enhancement uses orientation and frequency. Moisture, pressure and elastic deformation can create false minutiae. This diagram uses artificial points only.',
'Record the unaligned match count at zero rotation.','Increase rotation, then tolerance, separating geometric mismatch from a looser rule.',
'Capture pose changes coordinates even for the same identity. Relaxing tolerance does not replace alignment.'
],[
'Rotate the template and inspect matching, then increase tolerance and consider false matches.','Larger positional tolerance is not always better; ignoring direction and deformation can create accidental matches.','What should be considered first when rotation changes coordinates of the same fingerprint?','Alignment and orientation relationships','Treat every point as wrong','Only rename the identity','Coordinates should be compared in an aligned reference frame with structural constraints.'
]);
t('iris','Iris normalization, coding and Hamming distance','Iris texture lies in a ring. Unwrapping the region between inner and outer boundaries into a fixed grid helps compare different pupil sizes and capture scales.',[
'From a ring to a rectangle','Locate pupil and iris boundaries, then sample radially between them at each angle. Rubber-sheet normalization creates standard radial/angular coordinates for comparable texture locations.',
'From texture to code','Gabor-like filters describe local frequency, orientation and phase before coding. Eyelids, eyelashes and reflections need masks. Occluded bits should be excluded rather than automatically counted as identity mismatches.',
'Distance and decision thresholds','Masked Hamming distance measures the fraction of unequal valid bits. This demo computes it on a synthetic 64-bit code, illustrating an equal-weight case. Real systems also compensate rotation, screen quality and calibrate thresholds.'
],[
'Connect ring normalization, binary coding, masks and valid-bit distance.',
'If eight of 64 bits are masked, 56 bits remain. Seven disagreements give HD=7/56=0.125, not 7/64. A position participates only if both codes are reliable there.',
'Lower distance thresholds generally reduce false accepts but may increase false rejects. Calibrate FAR/FRR and reject samples with too few valid bits.',
'Rubber-sheet normalization reduces pupil-scale effects but does not remove eyelid, reflection or rotation problems. Weighted Hamming distance can weight regions or reliability; the demo uses equal weights.',
'Hold flipped bits fixed and vary pupil radius.','Then vary flips and masks, checking both numerator and valid denominator.',
'Normalization addresses geometry, masking excludes unreliable evidence and distance measures remaining differences.'
],[
'Change pupil radius to inspect unwrapping, then verify distances after bit flips and masking.','Removing masked bits can raise or lower distance; too few valid bits should trigger quality rejection.','How should eyelash-occluded code bits be handled?','Always count them as mismatches','Exclude them with a validity mask','Copy every bit to 1','Compare only positions reliable in both codes to avoid confusing occlusion with identity.'
]);
t('embedding','FaceNet, ArcFace and open-set recognition','Detection locates faces; recognition compares identity features. Distances and calibrated thresholds in normalized embedding space determine acceptance, rejection and unknown identities.',[
'Detection, alignment and embeddings','RetinaFace can predict a box and five landmarks. Alignment stabilizes face crops before FaceNet or ArcFace encodes them. Identity embeddings differ from a detector’s objectness score.',
'How training objectives shape space','FaceNet’s triplet objective separates same-person and different-person distances by a margin. ArcFace adds an angular margin to the normalized target-class logit. This diagram computes 2D unit-vector cosine and target logits.',
'Separate training margin from inference threshold','The training margin m alters the target logit. Inference generally compares embeddings, while τ decides whether the nearest identity is accepted. Open-set systems must permit unknown people and calibrate thresholds on validation pairs.'
],[
'Distinguish detector confidence, embedding similarity, ArcFace’s training margin and verification threshold.',
'Two unit vectors at 60° have cosine 0.5 and squared Euclidean distance 2−2cosθ=1. Normalization links these metrics. ArcFace’s m changes the training logit, not the inference similarity.',
'Evaluate same/different identity pairs with ROC, FAR/FRR or acceptance at a specified FAR. Closed-set accuracy does not establish unknown rejection; image histogram similarity cannot prove identity.',
'Use detection → landmark alignment → embedding → gallery search → threshold rejection, calibrated on in-domain data and tested for pose, occlusion and quality.',
'Fix θ and vary m, comparing target logits with inference cosine.','Keep embeddings fixed and raise τ to change acceptance into unknown.',
'Training shapes the space; thresholds select an operating point. Changing embeddings directly changes their cosine.'
],[
'Fix θ and change m: the training target changes while inference cosine stays fixed. Then raise τ.','ArcFace’s angular margin is not an inference similarity threshold.','With the query embedding fixed, does changing training margin m directly change its inference cosine?','Yes','No','It always becomes zero','Cosine depends on embeddings; the training margin and inference threshold have separate roles.'
]);
})();
