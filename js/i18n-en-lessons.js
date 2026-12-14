/* English teaching text, paired with the canonical course topics without changing algorithm data. */
(function(){
const P=SitePreferences,topics=Object.fromEntries(KNOWLEDGE_CHAPTERS.flatMap(c=>c.topics.map(t=>[t.id,t])));
function t(id,title,lead,sections,depth,extra){const o=topics[id];P.add(o.title,title);P.add(o.lead,lead);o.sections.forEach((v,i)=>P.bind(v,sections.slice(i*2,i*2+2)));['goal','worked','evaluation','application'].forEach((k,i)=>P.add(o.depth[k],depth[i]));P.bind(o.depth.compare,depth.slice(4,6));P.add(o.depth.explain,depth[6]);P.add(o.observe,extra[0]);P.add(o.pitfall,extra[1]);P.add(o.quiz[0],extra[2]);P.bind(o.quiz[1],extra.slice(3,6));P.add(o.quiz[3],extra[6]);}
t('tasks','Visual tasks and output granularity','One road image can support classification, detection, segmentation and tracking. Each task requires a different output structure and annotation.',[
'Define the output from the question','Classification assigns image-level categories. Detection adds a location for each instance. Semantic segmentation labels every pixel; instance segmentation additionally separates individuals of the same class.',
'Supervision changes with the task','Image labels, bounding boxes, masks and identity-linked trajectories have different annotation costs. Finer outputs impose stronger spatial constraints. Classification accuracy alone cannot measure localization or boundary quality.',
'Extend a frame into time','Tracking maintains an object identity across frames. Independent detections do not form a trajectory until they are associated with stable IDs. The interactive overlays illustrate task definitions.'
],[
'Distinguish classification, detection, semantic and instance segmentation, and tracking by their outputs and supervision.',
'For a 640×480 image with three cars, scene classification returns one label, detection returns three class–box pairs, and segmentation returns 307,200 pixel labels. Tracking also associates the next frame with existing IDs.',
'Use task-specific metrics: classification accuracy, detection class and localization quality, per-class IoU/mIoU/Dice for segmentation, and localization plus identity continuity for tracking.',
'Specify the application question, annotation unit and output before selecting an algorithm. Traffic counting needs cross-frame deduplication; counting every frame independently repeats the same vehicles.',
'Choose classification and inspect the scene-level label.','Switch to segmentation and tracking; identify the added spatial and temporal information.',
'The changing overlays represent different annotation levels for the same input, rather than a different color for the same prediction.'
],[
'Switch tasks and compare image labels, boxes, masks and identity trajectories.','Semantic segmentation labels classes and need not separate instances of the same class.','What is essential for recording each vehicle’s complete path through an intersection?','Image-level labels','Cross-frame identity association','Only increasing brightness','Association joins detections from different times into the trajectory of the same object.'
]);
t('pipeline','Traditional vision and end-to-end learning','A vision system needs a representation that turns pixels into useful features. Traditional and deep pipelines differ in how features are designed, trained and deployed.',[
'How traditional pipelines encode knowledge','Hand-designed color, gradient, texture or local descriptors produce vectors for a classifier such as an SVM. Feature rules are relatively separate from the task objective, so a new task may require redesigned descriptors and normalization.',
'How end-to-end features are learned','A CNN places representation and prediction in one differentiable computation. Gradients from the task loss update early feature layers. Useful training still requires data, optimization and suitable inductive biases; depth alone does not guarantee generalization.',
'Compare under common conditions','Use the same training/test split and compare quality, compute, latency and model size. Handcrafted features can remain useful with limited data or hardware. The diagram shows information flow and learnable components, without invented performance scores.'
],[
'Identify which knowledge is designed and which parameters are learned, and trace the scope of backpropagation.',
'A traditional route may be SIFT → vocabulary quantization → histogram → SVM. The vocabulary and classifier are learned, while SIFT rules are designed. A CNN updates early filters using the task loss; inference does not run backpropagation.',
'Keep training, validation and test splits fixed. Tune on validation data and reserve the test set for final evaluation. Compare quality, parameter count, latency and memory.',
'Choose handcrafted methods when small datasets, strong priors or compute limits justify them. Assess end-to-end learning against the available data and training budget.',
'Expand the handcrafted pipeline to its classifier.','Switch to end-to-end learning and trace feedback from loss to representation.',
'Joint optimization by the final loss defines end-to-end training. Training has a feedback path; inference mainly follows the forward computation.'
],[
'Switch pipelines and inspect learnable stages and gradient reach.','End-to-end learning does not remove the need for preprocessing, data design or validation.','How are feature-extraction layers normally updated in end-to-end learning?','Gradients backpropagated from the final loss','They always remain randomly initialized','Only the displayed label changes','Gradients pass through differentiable operations to adapt representations to the task.'
]);
t('robustness','Lighting, occlusion and visual robustness','Lighting, rotation and occlusion may change pixels dramatically while leaving object meaning unchanged. These changes motivate feature invariance, augmentation and generalization analysis.',[
'Pixel changes versus semantic changes','Overexposure saturates highlights; low light weakens useful signal. Rotation changes contour orientation and occlusion removes evidence entirely. A system must use stable structure rather than memorize exact pixel arrangements.',
'Define invariance for the task','Classification often needs stable labels under small translations. Localization should move with the input: this is equivariance. Rotating a sign or digit can change its meaning, so augmentation must respect labels.',
'Turn challenges into controlled experiments','Change one parameter, record the input and output, then combine conditions. This illustration computes brightness and clipping on real thumbnails. Visible area after occlusion is a geometric quantity, not detection recall or model accuracy.'
],[
'Separate input perturbation, label invariance and position equivariance using controlled comparisons.',
'With I′=clip(αI), pixel 200 at α=1.8 becomes 360 and is clipped to 255; pixel 80 becomes 144. Saturation removes differences, so dividing by α cannot fully restore the input.',
'Fix the source image and random seed; change one condition and compare task metrics. Channel means and clipping fractions describe input changes, not model accuracy.',
'Inspect failures under low light, exposure, occlusion, rotation and scale. Rotating 6/9 or directional traffic signs may invalidate the label.',
'Set rotation and occlusion to zero and increase brightness.','Restore brightness, then add occlusion to distinguish clipping from missing spatial evidence.',
'Brightness changes statistics; occlusion removes evidence. Whether a label should remain unchanged depends on the task.'
],[
'Raise brightness to 180% and inspect clipping, then add occlusion separately.','Augmentation must preserve valid labels; extreme occlusion or rotation may not.','When an object moves and its predicted box should move with it, what property is required?','Position equivariance','Complete invariance','Data leakage','Equivariance links an input transformation with the corresponding output transformation.'
]);
t('color','RGB, HSV and grayscale','A color image is an H×W×3 numerical tensor. RGB describes three channels; HSV expresses hue, saturation and value.',[
'How digital images are stored','An 8-bit channel ranges from 0 to 255. RGB combines three light channels; equal channels produce gray. Change channels to compare numerical values, the mixed patch and separate channel patches.',
'Why grayscale is weighted','The slides use 0.30R+0.59G+0.11B, giving green more weight. Grayscale retains brightness structure with fewer channels, but different colors may map to similar gray values.',
'How HSV supports color analysis','Hue represents color direction, saturation the departure from gray, and value the maximum channel. For Δ=max−min, S=Δ/max, with S=0 when max=0. Hue is undefined at Δ=0; the diagram marks it as achromatic.'
],[
'Understand image tensors and channel values, and calculate grayscale and saturation.',
'For RGB=(100,190,80), Gray=30+112.1+8.8=150.9. max=190, min=80 and Δ=110, so V≈0.745 and S≈0.579. Grayscale and HSV value use different definitions.',
'This is deterministic conversion, not a classification problem. Check black, equal channels, rounding and 8-bit clipping; hue is not unique when Δ=0.',
'Color filtering, grayscale edges and normalization require consistent conventions. OpenCV commonly uses BGR; browser pixels use RGBA. Check channel order across environments.',
'Set R=G=B=120 and inspect saturation and hue.','Keep G fixed and increase R; compare RGB, grayscale and HSV.',
'Representations emphasize different factors. Grayscale loses hue; HSV reorganizes existing color information without adding information.'
],[
'Start with equal channels, then increase one and watch hue become meaningful.','HSV value is not the grayscale formula, and conversion alone does not solve lighting variation.','What is HSV saturation when R=G=B=120?','0','0.5','1','Equal channels give max−min=0, hence zero saturation and no unique hue.'
]);
t('camera','Lens imaging and apparent scale','Object distance, focal length and image-plane position jointly determine apparent size. The thin-lens model provides a quantitative explanation.',[
'Focal length is not image distance','The thin-lens equation links object distance Z, image distance z and focal length f. For finite object distances, the focused image plane is not generally at f. The diagram recomputes the plane and the principal ray.',
'Similar triangles explain magnification','The image-to-object height ratio equals the image-to-object distance ratio. Greater distance usually makes an object smaller; increasing focal length can enlarge its image when focus is adjusted. The real image is inverted; height is shown as a magnitude.',
'Connection to camera projection','The pinhole approximation uses u=fₓX/Z+cₓ and v=fᵧY/Z+cᵧ, with focal length in pixels and principal point c. Real cameras also have distortion, depth of field and sensor sampling, which this diagram omits.'
],[
'Derive image distance and magnification, and distinguish physical units from pixel units.',
'For f=45 mm, Z=600 mm and H=160 mm, z=fZ/(Z−f)=48.649 mm and |h|≈12.973 mm. At Z=1200 mm, recompute z rather than assume the same plane stays focused.',
'The thin-lens approximation assumes Z>f and ignores distortion and lens thickness. Converting millimeter focal length to fₓ in pixels requires sensor pixel pitch.',
'Calibration estimates intrinsics. Reconstruction also needs correspondences and geometric constraints. Unknown object height makes depth ambiguous in one image.',
'Fix f and H, then change Z from 600 to 1200.','Restore distance and increase f; explain changes in both image distance and image height.',
'Scale depends jointly on object size, distance and camera parameters. The diagram adjusts the focused plane rather than merely zooming an image.'
],[
'Double distance with focal length and object height fixed, then vary focal length.','Millimeter and pixel focal lengths are not interchangeable; image size alone does not uniquely determine depth.','Does an object’s size in pixels always determine its distance?','Yes, without other information','No; physical size or other geometry is needed','Only the filename is needed','Physical size, distance and camera parameters jointly affect projected size, creating scale ambiguity.'
]);
t('sift','SIFT: scale and orientation normalization','SIFT seeks repeatable local structure under scaling and rotation. Scale space selects observation scale, while dominant-orientation normalization aligns descriptors.',[
'Find extrema in scale space','A corner or blob changes apparent size across resolutions. Multiscale Gaussian smoothing and DoG approximate scale space. Candidates are compared with spatial and neighboring-scale samples, then unstable points are rejected.',
'Build a shared orientation frame','Weighted gradient votes define a dominant orientation. Rotate the descriptor region relative to it so equivalent rotated texture has a similar orientation distribution. The diagram uses analytic texture directions to show this geometry.',
'Description and matching follow detection','A 4×4 array of regions, each with eight direction bins, gives 128 dimensions. A nearest-neighbor ratio rejects ambiguous matches; RANSAC checks geometry. This illustration does not run a complete SIFT detector.'
],[
'Separate scale detection, orientation normalization, description and geometric verification.',
'The descriptor has 4×4×8=128 dimensions. DoG compares adjacent Gaussian scales rather than one gradient image. Orientation normalization expresses rotated gradients in a shared frame.',
'More matches do not imply better matches. Check distance ratios, RANSAC inlier fraction and reprojection errors. Strong perspective or weak texture can defeat repeatability.',
'Local features support stitching, localization and instance retrieval. This site’s live stitching workbench uses Harris points and a translation model, rather than complete SIFT homography estimation.',
'Keep σ fixed and rotate the local texture.','Restore rotation, then change σ to distinguish orientation normalization from scale-space behavior.',
'Orientation normalization handles rotation, while scale space selects observation scale. They address different sources of variation.'
],[
'Rotate texture and compare world-frame and normalized directions; then vary σ.','SIFT is robust to scale and rotation, but not perfectly invariant to perspective, blur or occlusion.','How many dimensions result from 4×4 regions with eight orientation bins?','32','64','128','Multiply spatial regions by orientation bins: 4×4×8=128.'
]);
t('bow','Visual words and feature quantization','Images contain variable numbers of local descriptors. A fixed visual vocabulary converts them into fixed-length word-frequency vectors.',[
'What is a visual word?','Extract local descriptors such as SIFT on training images and cluster them with K-Means. Each center represents an appearance pattern in numerical space, not automatically a semantic part such as an eye or wheel.',
'Encode an image at fixed length','Assign each descriptor to its nearest center and accumulate counts. The histogram length is K regardless of the number of keypoints. L1 or L2 normalization reduces dependence on the total feature count.',
'The compression trade-off','A basic histogram loses most spatial layout. A small vocabulary merges textures; a large one can be sparse and costly. This demo actually clusters and quantizes synthetic 2D descriptors; colors indicate numerical clusters.'
],[
'Connect local descriptors, learned vocabularies, quantization and fixed-length image representations.',
'Counts [2,1,3,0,4] become [0.2,0.1,0.3,0,0.4] after L1 normalization. Ten or 200 extracted features still produce a five-dimensional vector. Learn vocabulary centers only from training data.',
'K-Means minimizes within-cluster squared error. Lower quantization error does not directly imply higher classification accuracy; evaluate labels on independent data.',
'BoW aggregates variable numbers of features. Spatial pyramids can restore some layout information at the cost of more dimensions and computation.',
'Fix the sample count and record frequencies and error with K=3.','Change K to 6 and inspect finer partitions without interpreting colors as semantic classes.',
'A larger vocabulary can quantize training samples more finely, but may become sparse. Numerical centers are not automatically object parts.'
],[
'Vary K and compare partitions, word frequencies and quantization error.','Learn the vocabulary on training data only; using test images leaks information.','An image has 80 local features and a vocabulary of five words. What is histogram dimensionality?','5','80','400','The vocabulary size determines vector length, independent of the image’s keypoint count.'
]);
t('convolution','Convolution, shared weights and feature size','A local computation is repeated across an image. Slide a 3×3 kernel over a 5×5 input to study receptive fields, shared weights, stride and padding.',[
'Local connections reduce complexity','Each output observes a local window. Corresponding values are multiplied and summed, and the same kernel is reused at every location. CNN libraries usually implement cross-correlation without flipping the kernel, conventionally called convolution.',
'Derive the output size','Valid convolution uses only windows inside the input and reduces size. Zero padding adds boundary positions; a larger stride reduces sampling density. Selected windows wrap to valid indices if the output grid changes.',
'From one kernel to a CNN','One kernel produces one output channel; multiple kernels learn different local patterns. LeNet-style networks combine convolution, pooling and dense layers. The fixed teaching kernels illustrate filtering, not trained classification features.'
],[
'Calculate a convolution window, derive spatial size and separate output positions from trainable parameters.',
'The first 3×3 window with the vertical Sobel kernel sums to 4. With N=5, K=3, P=0 and S=1, O=3. For Cin=3 and Cout=16, parameters are (9×3+1)×16=448, independent of input width and height.',
'Check shapes, padding and channel definitions. Receptive fields obey rₗ=rₗ₋₁+(kₗ−1)jₗ₋₁ and jₗ=jₗ₋₁sₗ. Stride changes sampling density, not the number of kernel weights.',
'Locality and weight sharing are core CNN inductive biases. A fixed Sobel operator is signal processing; learned kernels require data and loss optimization.',
'Compute the nine highlighted products and their sum, then move the window.','Change only P to 1, then only S to 2, explaining each output shape.',
'The highlight is the current input window and the number is its response. Changing the kernel changes the response; changing stride changes sampled positions.'
],[
'Switch kernels and inspect the window sum. Change padding and stride separately and derive output size.','Output channel count is determined by the number of kernels, not image width or height.','For a 5×5 input, 3×3 kernel, stride 1 and no padding, what is output size?','5×5','3×3','1×1','(5−3)/1+1=3 along both spatial dimensions.'
]);
t('residual','Residual connections and gradient flow','Depth lengthens the optimization path. ResNet adds an identity shortcut so the learned branch can model a correction to the input.',[
'Why learn a difference?','If the target mapping is close to the identity, learning a small correction can be easier than refitting the whole mapping. F(x)=0 preserves the identity. A projection can match incompatible shapes or channels.',
'A direct gradient path','Differentiating y=x+F(x) adds the constant term 1 from the identity branch. Gradients have a direct path alongside the residual branch. The diagram simplifies each stage to a scalar derivative and compares gradient products.',
'Residuals do not guarantee stability','The plain chain uses derivatives of 0.7; the residual chain uses 1+a. Near-zero a preserves flow, persistent positive a can amplify it and negative a can attenuate it. Real training also depends on activations, normalization, initialization and data.'
],[
'Use the chain rule to explain identity shortcuts and state their shape constraints.',
'Six plain layers give 0.7⁶≈0.118. With residual derivative a=0, the product stays 1. With a=0.2, twelve layers give 1.2¹²≈8.916, so amplification is still possible.',
'Compare real training and validation curves under the same budget. A toy derivative plot is not accuracy. Addition requires compatible shapes or a projection/resampling path.',
'Residual blocks model corrections and improve propagation paths. Capacity, optimization and generalization still depend on the full network and dataset.',
'Set a=0 and increase depth.','Try a=±0.2 and explain why residual gradients may still grow or shrink.',
'The identity adds 1 to the local derivative. This scalar approximation explains propagation without guaranteeing real-network convergence.'
],[
'Increase depth at a=0, then test positive and negative residual derivatives.','Residual connections aid optimization but do not make unlimited depth or exploding gradients harmless.','With F(x)=0 and compatible dimensions, what does the block output?','0','x','A random number','The identity shortcut gives y=x+0=x.'
]);
window.registerEnglishLesson=t;
})();
