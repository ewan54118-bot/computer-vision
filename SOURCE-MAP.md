# 课程内容与原始资料映射

文件名均指用户提供的课程材料。网站将它们作为课程知识和成果证据，不执行文档内的环境安装、发布或其他操作说明。

| 网站内容 | 课程依据 | 本网站实现 |
|---|---|---|
| 图像处理 | 上机1、上机2；第二章 | 真实像素变换、滤波、几何变换、指标 |
| 特征与拼接 | 上机2；第二章、拼接专题 | 真实 Harris，构造平移对应点，真实 RANSAC；SIFT 原报告单列 |
| 分类与卷积 | 上机3；第三章 | 固定核响应、结构尺寸/参数消融、原 LeNet 训练证据 |
| 图像分割 | 上机4；第四章 | Mean Shift 选做实现、SLIC Lab 联合聚类 |
| 目标检测 | 上机5；第五章 | YOLO v1 网格原理、可拖动预设框、真实 IoU/NMS |
| 身份识别 | 上机6；第六章 | RetinaFace 与特征嵌入系统设计、合成二维度量实验、原人脸结果 |
| 跟踪与动作 | 上机7；第七、八份课件 | 真实 Kalman、合成噪声/遮挡序列、解析骨架示意 |

上机任务 PDF 共 7 份，课件 8 份、拼接专题 1 份，原文复制到 `assets/references/`。

## 实验报告图片来源

| 网站资源 | 原始 Word 报告 | 提取内容 |
|---|---|---|
| road.jpg | 上机六/上机六.docx | 车辆位置与热力图对比中左侧道路图的裁剪，去除坐标轴 |
| tower.jpg | 上机二/上机实验二.1.docx | 原 SIFT 匹配图左侧建筑裁剪，仍保留少量原匹配标记 |
| evidence/lenet-curves.jpg | 上机三/上机三.docx | 训练曲线与导出说明截图 |
| evidence/lenet-confusion.jpg | 上机三/上机三.docx | 原混淆矩阵 |
| evidence/lenet-predictions.jpg | 上机三/上机三.docx | 手写数字预测拼图 |
| evidence/sift-matching.jpg | 上机二/上机实验二.1.docx | 完整 SIFT 匹配结果 |
| evidence/segmentation-result.jpg | 上机二/上机实验二.1.docx | 灰度、阈值、梯度与边缘对比 |
| evidence/yolo-result.jpg | 上机五/上机五.docx | 原 YOLO 检测输出 |
| evidence/retinaface-result.jpg | 上机六/上机六.docx | 人脸框、置信度与五点输出 |
| evidence/facenet-result.jpg | 上机六/上机六.docx | FaceNet 距离控制台输出 |

原报告截图不作为本站实时模型推理的证据，也不由截图估算后填写未经核验的训练精度。网站不包含这批模型的权重文件。

## 原理论文

- [YOLO v1, CVPR 2016](https://www.cv-foundation.org/openaccess/content_cvpr_2016/html/Redmon_You_Only_Look_CVPR_2016_paper.html)：网格负责预测、每格共享类别概率的解释。
- [ArcFace, CVPR 2019](https://openaccess.thecvf.com/content_CVPR_2019/html/Deng_ArcFace_Additive_Angular_Margin_Loss_for_Deep_Face_Recognition_CVPR_2019_paper.html)：归一化角度空间与加性角度间隔。网站将训练间隔与推理相似度阈值分开解释。

## 指标与计算约定

- PSNR 相对干净原图，按三个 RGB 通道计算 MSE；输入和输出均在工作分辨率下计算。
- 分割颜色 MSE 作用于未叠加边界的结果，不是语义准确率。Mean Shift 边界使用 RGB 跳变阈值 25，SLIC 边界来自聚类标签。
- Harris 平移实验使用像素单位；RANSAC 误差为估计平移与构造真值的欧氏距离，普通均值误差为水平方向绝对偏差。
- 卡尔曼状态为每轴位置和速度，常速度状态转移，Q 为加速度噪声尺度对应的离散协方差。观测是固定种子的含噪合成数据。
- RMSE 使用二维位置的欧氏平方误差。观测误差只统计有观测的帧，估计误差包含全部 180 帧。
- LeNet 风格教学结构使用完整通道连接，基础参数量 61,706；不将其称为原版稀疏连接 LeNet-5 的精确复刻。


## 新增第七次上机报告

来源：用户目录 `上机七/上机七.docx`。复制保存原文件，并提取报告内 20 张嵌入图。`assets/lab7/source-manifest.json` 保存原文件 SHA-256 与原图名称映射。所有运行记录、参数和分析依据报告正文，不作为本网站重新运行模型的结果。

- `lab7-alphapose.jpg`：报告内提取编号 02，AlphaPose 姿态与遮挡对照，网站分项 `/#lab7/alphapose`。
- `lab7-openpose.jpg`：报告内提取编号 05，OpenPose 输入高度对照，网站分项 `/#lab7/openpose`。
- `lab7-i3d.jpg`：报告内提取编号 08，I3D 动作片段对照，网站分项 `/#lab7/i3d`。
- `lab7-flow.jpg`：报告内提取编号 18，Farneback 窗口对照，网站分项 `/#lab7/flow`。
- `lab7-kalman.jpg`：报告内提取编号 11，Kalman 测量噪声对照，网站分项 `/#lab7/kalman`。
- `lab7-joints.jpg`：报告内提取编号 13，人体关节点滤波对照，网站分项 `/#lab7/joints`。
- `lab7-deepsort.jpg`：报告内提取编号 16，YOLOv5 与 Deep SORT 编号，网站分项 `/#lab7/deepsort`。


## 完整七次上机成果归档（2026-12-05）

`assets/practicals/manifest.json` 以原报告顺序记录每张图片的来源、尺寸、所在段落、原始嵌入图名称与报告 SHA-256。`js/practicals-data.js` 将全部 217 张原图无重复地归入 36 个专题。原文件夹内容为 Word 与 PDF，没有单独结果视频、模型权重或 CSV。

| 归档 | 原报告 | 图数 |
| --- | --- | --- |
| r01 | 上机一/第一次实验.docx | 42 |
| r02 | 上机二/上机实验二.1.docx | 17 |
| r03 | 上机二/上机实验二.2.docx | 2 |
| r04 | 上机三/上机三.docx | 10 |
| r05 | 上机三/上机三（1）.docx | 18 |
| r06 | 上机四/上机4.docx | 68 |
| r07 | 上机五/GitHub代码修改对照说明（供参考）.docx | 0；参考说明 |
| r08 | 上机五/上机五.docx | 18 |
| r09 | 上机六/上机六.docx | 22 |
| r10 | 上机七/上机七.docx | 20 |

新增图像按文档顺序提取，与旧 `assets/lab7/` 按文件名提取的编号体系不同；不能交叉套用编号。新版七次成果使用 `assets/practicals/` 的原顺序图像。旧第七次地址兼容到 `/#results/7/...`。

可量化图表的出处：LeNet 两网络 5 轮测试准确率 98.56% / 97.92%、约 6.2 / 11.4 万参数、约 20 / 35 秒训练总时长来自 r05 正文；FCN 两轮指标来自 r06/064；级联分类器指标来自 r09/014；FaceNet 距离 0.7742 来自 r09/015。I3D、光流及连续 ID 区间沿用第七次正文。未提供完整数列的图不补造中间点。

Gamma、核响应、均值漂移、SLIC 距离、Canny 连通、转置卷积、坐标变换、输出张量、HOG 投票和 Kalman 增益等教学计算使用显式公式；合成输入单独说明。其中均值漂移二维点使用 r06 正文提供的 X。YOLO v1 仅凭输出末维 15 不能唯一反推 B、C，演示明确区分教学配置和原项目配置。

## 用户照片的本地模型推理

新增独立的实际推理模式：face-api.js 0.22.2（Tiny Face Detector、tiny 68-point landmarks、128维人脸特征），以及 MediaPipe Tasks Vision 0.10.21 / Pose Landmarker Lite float16 v1（33点）。它们不冒用 RetinaFace、FaceNet、ArcFace、AlphaPose、OpenPose 或 I3D 的名称和成果。模型与运行库来源、许可证和SHA-256见 `assets/models/SOURCES.md`、`assets/models/manifest.json`。
