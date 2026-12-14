(function(){const t=registerEnglishLesson;
t('kalman','Kalman: prediction, observation and uncertainty','A motion model predicts location; an observation reports what a sensor sees. Kalman updates balance the two according to their uncertainty.',[
'Prediction forms a prior','A constant-velocity model predicts position and velocity, propagates covariance and adds process noise for unmodeled acceleration or turns. Full models use matrices; this illustration isolates a one-dimensional H=1 position update.',
'The gain determines trust','Larger observation variance R generally reduces gain and favors prediction. Greater prediction variance favors observation. The residual sets correction direction and gain sets its magnitude. All Gaussian curves and readouts use current parameters.',
'Prediction through occlusion','With no reliable observation, a track can predict while uncertainty grows. Association and updates resume after reappearance. Model mismatch, sudden motion or wrong measurements can degrade estimates; a smooth path alone does not establish reliability.'
],[
'Use variance and innovation to calculate a one-dimensional update.',
'For μ⁻=100, z=155, P⁻=100 and R=144, K=100/244≈0.410, μ≈122.541 and P≈59.016. The measurement pulls prediction partway toward 155 according to relative uncertainty.',
'True RMSE needs ground truth. Without it, inspect innovations, missing observations and covariance; small residuals do not guarantee small true errors. Use consistent units.',
'A constant-velocity state [x,v] uses F=[[1,Δt],[0,1]] and predicted covariance FPFᵀ+Q. Missing measurements cause prediction-only steps and usually growing position uncertainty.',
'Fix μ⁻ and z and raise R from 30 to 400.','Restore R and increase prior variance to see which source is trusted more.',
'Gain measures observation influence. Larger R means less reliable measurements, rather than more violent target motion.'
],[
'Keep the observation fixed and increase R from 30 to 400; inspect movement toward the prior.','Q is process noise and R is observation noise. Making both small does not guarantee accuracy.','With reliable prediction and noisy observations, which value should the update favor?','Observation','Prediction','A fixed origin','The gain is small, so the observation only weakly corrects the prior.'
]);
t('association','SORT, Deep SORT and data association','Multi-object tracking must preserve identity as well as location. Motion and appearance provide complementary evidence for assigning detections to trajectories.',[
'Keep identities after detection','SORT predicts tracks with Kalman and associates detections using geometric evidence such as box overlap. Matched tracks update, unmatched tracks survive temporarily, and new detections can initialize tracks. Nearest-position decisions are ambiguous at crossings.',
'Appearance supplements motion','Deep SORT adds re-identification features, motion gating and a matching cascade. Similar-looking objects can still be confused. The demo uses fixed synthetic costs to separate motion and appearance effects.',
'Global assignment is not row-wise greed','Choosing each row’s minimum can block good later matches. This demo enumerates all six one-to-one assignments of three objects and finds minimum total cost. It shares the linear-assignment objective without implementing full Deep SORT.'
],[
'Separate prediction, costs, gating and one-to-one assignment to explain ID switches.',
'For costs [[1,2],[2,100]], greedily selecting the first diagonal entry yields total 101. The cross assignment costs 4. Global assignment minimizes the total rather than independently optimizing rows.',
'Check geometric gates, unmatched tracks and identity continuity. Deep SORT includes appearance models, motion gating and a matching cascade, not merely one fixed weighted matrix.',
'Crossing objects make motion ambiguous; appearance can help. A wrong association updates an existing track with someone else’s measurement, coupling association quality to filtering.',
'At λ=0, increase crossing ambiguity.','Keep crossing fixed and increase appearance weight, checking assignment and total cost.',
'Weights change the evidence priority. A solver optimizes supplied costs, not the truth of those costs.'
],[
'Increase crossing and compare λ=0 with λ=0.8, checking costs and links.','A track ID is not a category: two cars still require distinct identities.','Why must two tracks not claim one detection in the same frame?','One-to-one association prevents duplicate ownership','It would change image colors','Class names must be unique','A detected instance should belong to one current track identity.'
]);
t('tracking-metrics','Position precision, success rate and full curves','Accurate centers can coexist with incorrect box sizes. A tracker can also perform well briefly but fail under occlusion. Evaluate location, overlap and temporal stability separately.',[
'Correct centers do not guarantee correct boxes','Center distance ignores much of scale and aspect-ratio error, while IoU depends on both location and size. State the metric, pixel tolerance and dataset rather than select one favorable number.',
'Curves reveal more than one threshold','Sweep center-distance tolerances for precision and IoU thresholds for success. Success AUC summarizes overlap requirements. This demo computes both curves on 80 fixed synthetic boxes and numerically integrates the illustrative AUC.',
'Analyze conditions and identities','Occlusion, fast motion, scale changes and similar appearance produce different failures. Multi-object evaluation also needs identity metrics; these single-target curves do not replace a complete MOT benchmark.'
],[
'Distinguish center error, IoU and success AUC, and separate threshold changes from changed predictions.',
'If a centered prediction fully contains the truth and has four times its area, IoU=1/4 while center error is zero. One position metric cannot capture scale quality.',
'Sweep Success(τ) over 0≤τ≤1. For fixed IoU q, the integral of 1[q≥τ] equals q, so continuous success AUC equals mean IoU. The diagram approximates it numerically.',
'Single-target metrics study position and overlap. Multi-target analysis also needs identity continuity and detection/association errors, ideally broken down by failure conditions.',
'Keep error scale fixed and move evaluation thresholds.','Then increase error scale and inspect changes to whole curves.',
'An evaluation threshold changes the acceptance criterion; error scale changes the synthetic predictions. They are different operations.'
],[
'Keep predictions fixed while changing thresholds, then change error scale and compare curves.','Changing an evaluation threshold does not improve predictions; only error scale changes this synthetic sequence.','Do coincident box centers necessarily imply IoU=1?','Yes','No; size and aspect ratio may differ','IoU is unrelated to boxes','IoU compares whole regions, so centered boxes can still differ in scale.'
]);
t('flow','Optical flow and brightness constancy','Optical flow is a pixel-displacement field between frames. It describes apparent image motion and supports action analysis, but does not directly equal physical 3D motion.',[
'Correspondence provides motion evidence','Stable translating texture can be related by pixel displacement. Camera motion also produces flow; missing texture, occlusion and out-of-frame motion complicate correspondence. This diagram uses known synthetic translation rather than a flow solver.',
'One constraint is insufficient','First-order brightness constancy gives one scalar equation for two unknowns u and v. Neighborhood consistency or global smoothness supplies more constraints. Near an edge, only normal motion is well constrained: the aperture problem.',
'Connection to action recognition','RGB supplies appearance and context; flow emphasizes image motion. Course action methods combine them. Adding brightness offsets breaks constancy; this demo reports residuals at known correspondences, not estimated-flow errors.'
],[
'Derive the flow constraint and explain the aperture problem and apparent versus physical motion.',
'A first-order expansion gives Ix·u+Iy·v+It≈0. If Ix=2, Iy=0 and It=−4, u=2 is constrained but v remains undetermined.',
'With flow truth, EPE=mean√((u−u*)²+(v−v*)²). This diagram knows translation and reports constancy residuals; it does not present a supplied displacement field as an estimated result.',
'Lucas–Kanade uses neighborhood consistency; other methods add global smoothing or learning. Lighting changes, occlusion and large displacement challenge basic assumptions.',
'Keep brightness change at zero and vary displacement direction.','Fix displacement and add brightness, showing that correspondence can exist while constancy fails.',
'Displacement expresses correspondence; brightness constancy is one assumption used to solve it. Residuals need not mean additional object movement.'
],[
'Vary u and v, then increase next-frame brightness and inspect correspondence residuals.','Flow is apparent motion; lighting and camera motion prevent direct interpretation as body velocity.','Why are extra assumptions needed for pixel flow?','One brightness equation cannot uniquely determine u and v','Images cannot contain color','Only arrow colors need changing','Shared local motion or smoothness adds constraints to an underdetermined problem.'
]);
t('temporal','2D/3D convolution and temporal receptive fields','One frame shows appearance but may not identify motion direction. A 3D kernel spans time and space to represent local video changes.',[
'Frame-wise versus sequence representations','A 2D network can share weights across frames and aggregate features. Simple averaging loses ordering: reversed frames may yield the same mean despite opposite actions such as sitting down and standing up.',
'Temporal kernels capture order','A 3D kernel slides through time and two spatial axes. This diagram shows nine analytic frames and the current temporal window, computing synthetic speed from position differences. It illustrates input coverage rather than I3D predictions.',
'C3D, I3D and two-stream ideas','C3D models space-time convolution; I3D extends 2D convolution into time. RGB and flow can form separate appearance and motion streams. Longer temporal kernels add coverage, parameters and cost, without guaranteeing better recognition.'
],[
'Understand temporal kernels, ordering, frame rate and receptive fields without equating pose with action.',
'For Cin=3 and Cout=16, a 3×3×3 kernel has 3×3×3×3×16+16=1,312 parameters; temporal size 1 has 448. More temporal coverage does not automatically improve recognition.',
'Split by people or video source to avoid neighboring-frame leakage. Video classification evaluates sequence labels; temporal localization must also evaluate action intervals.',
'C3D/I3D model local space-time changes. The same frame count at different sampling rates covers different durations, so specify sampling.',
'Set the temporal kernel to 1 and explain why one frame gives no motion direction.','Increase temporal coverage and reverse the same frames to separate order from the frame set.',
'Order-sensitive temporal operations distinguish opposite processes; simple averaging usually preserves only statistics of the frame set.'
],[
'Change temporal size from 1 to 5 and reverse the sequence to inspect motion direction.','More frames and a higher frame rate are different; order-insensitive aggregation can miss direction.','Must the mean of frame-wise features change when the same frames are reversed?','Always','Not necessarily; the mean can stay identical','The frame count must increase','A mean is order-insensitive, motivating explicit temporal modeling.'
]);
t('pose','Keypoints, joint angles and human actions','Pose represents joints and bone connections. Angles describe single-frame geometry; action recognition needs how those shapes evolve over time.',[
'From images to sparse geometry','AlphaPose can detect people before keypoints, while OpenPose uses a different multi-person assembly strategy. Keypoints form sparse structure. A local confidence score is not an action probability.',
'Calculate joint angles','At a knee, form vectors toward hip and ankle and calculate their angle with a dot product. Check nonzero lengths and clamp cosine to [−1,1] before arccos to avoid numerical failures.',
'From pose to action','A bent knee may occur during squatting, rising or standing still. Angular velocity, skeleton sequences and temporal relationships explain the process. This controllable synthetic skeleton illustrates reliability handling without running a pose model.'
],[
'Build joint vectors and angles while separating keypoint confidence, 2D geometry and action evidence.',
'For a=(0,−1) and b=(1,0), dot product zero gives 90°. Check vector lengths and clamp cosine. Coincident or low-confidence joints should be marked invalid rather than given a reliable-looking angle.',
'Pose evaluation measures keypoint localization; action evaluation measures sequence semantics. An uncalibrated 2D angle varies with camera viewpoint and is not precise 3D biomechanics.',
'Skeleton sequences can use angular velocity, relative positions and connectivity. A single bent-knee frame cannot distinguish downwards from upwards motion.',
'Change knee angle and inspect the two vectors.','Keep geometry fixed and lower confidence to decide when interpretation should be deferred.',
'Coordinates yield exact geometric calculations, but precise decimals do not make unreliable coordinates trustworthy.'
],[
'Change knee angle, then lower confidence and inspect why the joint should not be overinterpreted.','Uncalibrated 2D joint angles depend on view and perspective, rather than directly measuring 3D biomechanics.','Can one bent-knee frame reliably distinguish squatting from rising?','Always','Usually not; temporal evidence is needed','It only depends on image dimensions','Opposite actions can pass through the same pose, requiring motion direction and temporal context.'
]);
})();
