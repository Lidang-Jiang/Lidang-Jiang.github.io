import type { Project } from '@/types/project'
import { pullRequests } from '@/data/project-prs'
import { PROJECT_CATEGORIES } from '@/utils/project-groups'

export const aiInfraProjects: Project[] = [
  {
    id: 13,
    thumbnail: { src: '/images/projects/ai-infra/vllm-kunlun.webp', fit: 'contain' },
    title: {
      en: 'vLLM-Kunlun (Baidu Kunlun Chip Inference Framework)',
      zh: 'vLLM-Kunlun（百度昆仑芯大模型推理框架）',
    },
    period: '2025.08.18 — 2026.07.06',
    category: PROJECT_CATEGORIES.aiInfra,
    projectType: {
      en: 'Open-Source Contribution + Product Delivery',
      zh: '开源贡献 + 业务落地',
    },
    role: {
      en: 'Contributor / MLsys Engineer',
      zh: '贡献者 / MLsys 工程',
    },
    background: {
      en: 'vLLM inference framework for Kunlun XPU, used to bring high-performance LLM serving to Baidu Kunlun P800 hardware.',
      zh: '面向 Kunlun XPU 的 vLLM 推理框架，用于在百度昆仑 P800 上支撑高性能大模型服务。',
    },
    techStack: ['Python', 'PyTorch', 'vLLM', 'Kunlun XPU', 'LLM Inference'],
    contributions: {
      en: [
        'Helped narrow a Qwen2.5-7B Attention failure on P800 Float16 before open-sourcing.',
        'Landed 9 merged PRs across InternVL inference fixes, installation/tutorial docs, collect_env.py diagnostics, release alignment, Read the Docs cleanup, Docker documentation maintenance, and XProfiler benchmark documentation fixes.',
      ],
      zh: [
        '在开源前协助定位 Qwen2.5-7B 在 P800 Float16 下的 Attention 故障。',
        '开源后累计合入 9 个 PR，覆盖 InternVL 推理修复、安装与教程文档、collect_env.py 环境诊断、版本治理、Read the Docs 修复、Docker 文档维护与 XProfiler benchmark 文档修复。',
      ],
    },
    achievements: {
      en: 'Credited in the official acknowledgments after landing 9 merged PRs.',
      zh: '名字被收录进官方致谢，并已有 9 个已合并 PR。',
    },
    github: 'https://github.com/baidu/vLLM-Kunlun',
    githubStars: '461',
    pullRequests: pullRequests('https://github.com/baidu/vLLM-Kunlun', [
      108,
      136,
      218,
      249,
      251,
      253,
      327,
      328,
      341,
    ]),
  },
  {
    id: 35,
    thumbnail: { src: '/images/projects/ai-infra/funasr.webp', fit: 'contain' },
    title: {
      en: 'FunASR',
      zh: 'FunASR',
    },
    period: '2026.05.19',
    category: PROJECT_CATEGORIES.aiInfra,
    projectType: {
      en: 'Open-Source Contribution',
      zh: '开源贡献',
    },
    role: {
      en: 'Contributor',
      zh: '贡献者',
    },
    background: {
      en: 'End-to-end speech recognition toolkit and open-source pretrained model library.',
      zh: '端到端语音识别工具与开源预训练模型库。',
    },
    techStack: ['Python', 'ASR', 'VAD', 'Punctuation', 'Testing'],
    contributions: {
      en: [
        'Fixed an UnboundLocalError when VAD is enabled without punc_model by initializing punc_res.',
        'Added punc_model=None regression tests.',
      ],
      zh: [
        '修复 VAD 开启且未配置 punc_model 时 punc_res 未初始化导致的 UnboundLocalError。',
        '补充 punc_model=None 回归测试。',
      ],
    },
    github: 'https://github.com/modelscope/FunASR',
    githubStars: '19,728',
    pullRequests: pullRequests('https://github.com/modelscope/FunASR', [2840]),
  },
  {
    id: 36,
    thumbnail: { src: '/images/projects/ai-infra/vllm.webp', fit: 'contain' },
    title: {
      en: 'vLLM',
      zh: 'vLLM',
    },
    period: '2026.05.05',
    category: PROJECT_CATEGORIES.aiInfra,
    projectType: {
      en: 'Open-Source Contribution',
      zh: '开源贡献',
    },
    role: {
      en: 'Contributor',
      zh: '贡献者',
    },
    background: {
      en: 'High-throughput LLM inference and serving engine.',
      zh: '高吞吐大模型推理与服务框架。',
    },
    techStack: ['Python', 'vLLM', 'Tokenizers', 'Transformers'],
    contributions: {
      en: [
        'Improved tokenizer-class error handling by recommending Transformers upgrades when model tokenizers require newer library support.',
      ],
      zh: [
        '改进 tokenizer class 错误处理，当模型 tokenizer 需要新版库支持时提示用户升级 Transformers。',
      ],
    },
    github: 'https://github.com/vllm-project/vllm',
    githubStars: '88,561',
    pullRequests: pullRequests('https://github.com/vllm-project/vllm', [38099]),
  },
  {
    id: 34,
    thumbnail: { src: '/images/projects/ai-infra/openclaw.webp', fit: 'contain' },
    title: {
      en: 'OpenClaw',
      zh: 'OpenClaw',
    },
    period: '2026.04.28 — 2026.07.29',
    category: PROJECT_CATEGORIES.aiInfra,
    projectType: {
      en: 'Open-Source Contribution',
      zh: '开源贡献',
    },
    role: {
      en: 'Contributor',
      zh: '贡献者',
    },
    background: {
      en: 'Cross-platform personal AI assistant.',
      zh: '跨平台个人 AI 助手。',
    },
    techStack: ['TypeScript', 'AI Assistant', 'Schema', 'Testing'],
    contributions: {
      en: [
        'Added explicit chat type support for active-memory configuration and runtime gating with schema and execution regression coverage.',
        'Made the Gmail watcher exclude SPAM, TRASH, DRAFT, and SENT labels to prevent sent mail and drafts from entering inbound hook processing, with regression coverage.',
      ],
      zh: [
        '支持 active-memory 的 explicit chat type 配置与运行时判定，并补充 schema 与执行路径回归测试。',
        '为 Gmail watcher 固定排除 SPAM、TRASH、DRAFT、SENT 标签，避免已发送邮件和草稿进入入站 hook 处理流程，并补充回归测试。',
      ],
    },
    github: 'https://github.com/openclaw/openclaw',
    githubStars: '385,590',
    pullRequests: pullRequests('https://github.com/openclaw/openclaw', [
      66285,
      56720,
    ]),
  },
  {
    id: 29,
    thumbnail: { src: '/images/projects/ai-infra/executorch.webp', fit: 'contain' },
    title: {
      en: 'ExecuTorch',
      zh: 'ExecuTorch',
    },
    period: '2026.04.10 — 2026.05.08',
    category: PROJECT_CATEGORIES.aiInfra,
    projectType: {
      en: 'Open-Source Contribution',
      zh: '开源贡献',
    },
    role: {
      en: 'Contributor',
      zh: '贡献者',
    },
    background: {
      en: 'On-device AI runtime for PyTorch.',
      zh: 'PyTorch 端侧 AI 框架。',
    },
    techStack: ['PyTorch', 'ExecuTorch', 'XNNPACK', 'Dynamic Shapes', 'Testing'],
    contributions: {
      en: [
        'Landed 3 merged PRs adding dynamic-shape tests for xnnpack models, Linux Python runtime end-to-end XNNPACK tests, and a torch.split export fix for alias annotations.',
      ],
      zh: [
        '已合并 3 个 PR，新增 xnnpack 动态 shape 测试，补充 Linux 下 XNNPACK Python runtime 端到端测试，并修复 alias annotations 场景下 torch.split 导出失败。',
      ],
    },
    github: 'https://github.com/pytorch/executorch',
    githubStars: '4,876',
    pullRequests: pullRequests('https://github.com/pytorch/executorch', [
      18701,
      18703,
      18700,
    ]),
  },
  {
    id: 25,
    thumbnail: { src: '/images/projects/ai-infra/litserve.webp', fit: 'cover' },
    title: {
      en: 'LitServe',
      zh: 'LitServe',
    },
    period: '2026.04.07 — 2026.04.09',
    category: PROJECT_CATEGORIES.aiInfra,
    projectType: {
      en: 'Open-Source Contribution',
      zh: '开源贡献',
    },
    role: {
      en: 'Contributor',
      zh: '贡献者',
    },
    background: {
      en: 'AI inference serving framework maintained by Lightning AI for multi-API and multi-model deployments.',
      zh: 'Lightning AI 维护的 AI 推理服务框架，支持多 API 与多模型部署。',
    },
    techStack: ['Python', 'Model Serving', 'Authentication', 'Health Checks'],
    contributions: {
      en: [
        'Fixed an authentication bypass in multi-API deployments.',
        'Fixed health-check exception handling, stale state, and concurrency behavior.',
      ],
      zh: [
        '修复多 API 部署场景下的鉴权绕过问题。',
        '修复健康检查的异常处理、状态过期与并发一致性问题。',
      ],
    },
    github: 'https://github.com/Lightning-AI/LitServe',
    githubStars: '3,923',
    pullRequests: pullRequests('https://github.com/Lightning-AI/LitServe', [
      674,
      673,
    ]),
  },
  {
    id: 30,
    thumbnail: { src: '/images/projects/ai-infra/olive.webp', fit: 'contain' },
    title: {
      en: 'Olive',
      zh: 'Olive',
    },
    period: '2026.04.08',
    category: PROJECT_CATEGORIES.aiInfra,
    projectType: {
      en: 'Open-Source Contribution',
      zh: '开源贡献',
    },
    role: {
      en: 'Contributor',
      zh: '贡献者',
    },
    background: {
      en: 'Microsoft toolkit for model finetuning, conversion, quantization, and deployment optimization.',
      zh: '微软维护的模型微调、转换、量化与部署优化工具。',
    },
    techStack: ['Python', 'Olive', 'Quantization', 'HQQ', 'RTN'],
    contributions: {
      en: ['Fixed external data loading in the HQQ and RTN quantization workflows.'],
      zh: ['修复 HQQ 与 RTN 量化流程对外部数据文件的加载问题。'],
    },
    github: 'https://github.com/microsoft/Olive',
    githubStars: '2,377',
    pullRequests: pullRequests('https://github.com/microsoft/Olive', [2380]),
  },
  {
    id: 31,
    thumbnail: { src: '/images/projects/ai-infra/anomalib.webp', fit: 'contain' },
    title: {
      en: 'anomalib',
      zh: 'anomalib',
    },
    period: '2026.04.08',
    category: PROJECT_CATEGORIES.aiInfra,
    projectType: {
      en: 'Open-Source Contribution',
      zh: '开源贡献',
    },
    role: {
      en: 'Contributor',
      zh: '贡献者',
    },
    background: {
      en: 'Open-source anomaly detection library for industrial inspection and vision workloads.',
      zh: '面向工业检测与视觉任务的开源异常检测库。',
    },
    techStack: ['Python', 'anomalib', 'Pandas', 'DataFrame', 'Vision'],
    contributions: {
      en: [
        'Landed 3 merged PRs fixing pandas>=3.0 DataFrame enum compatibility, PatchCore coreset initial random point handling, and deprecated API / resource leak issues.',
      ],
      zh: [
        '已合并 3 个 PR，修复 pandas>=3.0 DataFrame 兼容、PatchCore coreset 初始随机点遗漏，以及弃用 API / 资源泄漏问题。',
      ],
    },
    github: 'https://github.com/open-edge-platform/anomalib',
    githubStars: '6,025',
    pullRequests: pullRequests('https://github.com/open-edge-platform/anomalib', [
      3512,
      3509,
      3508,
    ]),
  },
  {
    id: 28,
    thumbnail: { src: '/images/projects/ai-infra/pytorch-ao.webp', fit: 'contain' },
    title: {
      en: 'PyTorch AO',
      zh: 'PyTorch AO',
    },
    period: '2026.04.07',
    category: PROJECT_CATEGORIES.aiInfra,
    projectType: {
      en: 'Open-Source Contribution',
      zh: '开源贡献',
    },
    role: {
      en: 'Contributor',
      zh: '贡献者',
    },
    background: {
      en: 'PyTorch model optimization and quantization toolkit for compiler and inference workflows.',
      zh: 'PyTorch 模型优化与量化工具库，服务于编译与推理工作流。',
    },
    techStack: ['Python', 'PyTorch', 'PT2E', 'Quantization'],
    contributions: {
      en: ['Skipped linear+bn fusion for inputs above rank 2 in PT2E flows to prevent invalid graph rewrites.'],
      zh: ['在 PT2E 场景下为高于 2 维输入跳过 linear+bn 融合，避免错误图优化。'],
    },
    github: 'https://github.com/pytorch/ao',
    githubStars: '2,932',
    pullRequests: pullRequests('https://github.com/pytorch/ao', [4242]),
  },
  {
    id: 14,
    thumbnail: { src: '/images/projects/ai-infra/sglang.webp', fit: 'contain' },
    title: {
      en: 'SGLang',
      zh: 'SGLang',
    },
    period: '2026.04.06',
    category: PROJECT_CATEGORIES.aiInfra,
    projectType: {
      en: 'Open-Source Contribution',
      zh: '开源贡献',
    },
    role: {
      en: 'Contributor',
      zh: '贡献者',
    },
    background: {
      en: 'High-performance LLM and multimodal serving framework focused on optimized runtime and deployment.',
      zh: '面向大模型与多模态服务的高性能推理框架，聚焦运行时优化与部署能力。',
    },
    techStack: ['Python', 'PyTorch', 'LLM Serving', 'Authentication', 'Testing'],
    contributions: {
      en: [
        'Added auth and token validation unit tests for auth.py.',
        'Added regression coverage for Hermes, Llama32, and Mistral function_call detectors.',
      ],
      zh: [
        '为 auth.py 增补鉴权与 token 校验单元测试。',
        '为 Hermes、Llama32、Mistral 的 function_call detector 补充回归测试。',
      ],
    },
    github: 'https://github.com/sgl-project/sglang',
    githubStars: '31,555',
    pullRequests: pullRequests('https://github.com/sgl-project/sglang', [
      21400,
      21399,
    ]),
  },
  {
    id: 15,
    thumbnail: { src: '/images/projects/ai-infra/rllm.webp', fit: 'contain' },
    title: {
      en: 'RLLM',
      zh: 'RLLM',
    },
    period: '2026.04.04',
    category: PROJECT_CATEGORIES.aiInfra,
    projectType: {
      en: 'Open-Source Contribution',
      zh: '开源贡献',
    },
    role: {
      en: 'Contributor',
      zh: '贡献者',
    },
    background: {
      en: 'RL-for-LLM research framework with integrations such as verl for training workflows.',
      zh: '面向强化学习与大模型协同训练的研究框架，可与 verl 等组件集成。',
    },
    techStack: ['Python', 'RLHF', 'verl', 'Training'],
    contributions: {
      en: ['Updated import-path compatibility for verl 0.7.1+ after upstream path changes.'],
      zh: ['更新 verl 0.7.1+ 的 import path 兼容逻辑，修复上游路径变更导致的导入失败。'],
    },
    github: 'https://github.com/rllm-org/rllm',
    githubStars: '5,771',
    pullRequests: pullRequests('https://github.com/rllm-org/rllm', [480]),
  },
  {
    id: 16,
    thumbnail: { src: '/images/projects/ai-infra/vllm-omni.webp', fit: 'contain' },
    title: {
      en: 'vLLM-Omni',
      zh: 'vLLM-Omni',
    },
    period: '2026.03.05 — 2026.05.06',
    category: PROJECT_CATEGORIES.aiInfra,
    projectType: {
      en: 'Open-Source Contribution',
      zh: '开源贡献',
    },
    role: {
      en: 'Contributor',
      zh: '贡献者',
    },
    background: {
      en: 'Omni and multimodal inference extension built on vLLM.',
      zh: '基于 vLLM 的多模态推理扩展。',
    },
    techStack: ['Python', 'vLLM', 'Multimodal', 'Gradio', 'Logging'],
    contributions: {
      en: [
        'Landed 4 merged PRs covering error-response HTTP status handling, missing ANSI colors in piped CLI logo output, optional gradio packaging, and replacing bare print calls with structured logging.',
      ],
      zh: [
        '已合并 4 个 PR，修复 create_speech 错误状态码、piped output 下 CLI logo ANSI 颜色缺失、将 gradio 改为可选依赖并用 logger 替换 bare print。',
      ],
    },
    github: 'https://github.com/vllm-project/vllm-omni',
    githubStars: '5,976',
    pullRequests: pullRequests('https://github.com/vllm-project/vllm-omni', [
      1687,
      1636,
      2221,
      2228,
    ]),
  },
  {
    id: 17,
    thumbnail: { src: '/images/projects/ai-infra/openrlhf.webp', fit: 'contain' },
    title: {
      en: 'OpenRLHF',
      zh: 'OpenRLHF',
    },
    period: '2026.04.03',
    category: PROJECT_CATEGORIES.aiInfra,
    projectType: {
      en: 'Open-Source Contribution',
      zh: '开源贡献',
    },
    role: {
      en: 'Contributor',
      zh: '贡献者',
    },
    background: {
      en: 'Distributed RLHF training framework for alignment experiments on large models.',
      zh: '面向大模型对齐实验的分布式 RLHF 训练框架。',
    },
    techStack: ['Python', 'Ray', 'RLHF', 'NCCL'],
    contributions: {
      en: ['Ensured the Ray runtime respects user-defined NCCL_DEBUG values instead of overwriting them.'],
      zh: ['在 Ray runtime 中尊重用户显式设置的 NCCL_DEBUG 环境变量，避免配置被覆盖。'],
    },
    github: 'https://github.com/OpenRLHF/OpenRLHF',
    githubStars: '9,897',
    pullRequests: pullRequests('https://github.com/OpenRLHF/OpenRLHF', [1212]),
  },
  {
    id: 26,
    thumbnail: { src: '/images/projects/ai-infra/aiak-deployment.svg', fit: 'cover' },
    title: {
      en: 'Baidu AIAK-SGLang DeepSeek / GLM5 PD Deployment',
      zh: '百度 AIAK-SGLang DeepSeek / GLM5 PD 分离部署',
    },
    period: '2026.03.17 — 2026.07.06',
    category: PROJECT_CATEGORIES.aiInfra,
    projectType: {
      en: 'Closed-Source Baidu AI Inference System',
      zh: '百度闭源 AI 推理系统',
    },
    role: {
      en: 'MLsys / Inference Engineer',
      zh: 'MLsys / 推理工程',
    },
    module: {
      en: 'PD deployment, benchmarking, and operator-level performance debugging',
      zh: 'PD 分离部署、性能压测与算子级性能排查',
    },
    background: {
      en: 'Built and maintained Kubernetes FedDeployment-based Prefill/Decode-disaggregated deployments for DeepSeek-V4-Flash and GLM5 on Kunlun P800/P900 clusters with the AIAK-customized SGLang stack.',
      zh: '基于 AIAK 定制版 SGLang，在昆仑 P800/P900 集群上维护 DeepSeek-V4-Flash 与 GLM5 的 Kubernetes FedDeployment 与 Prefill/Decode 分离部署。',
    },
    techStack: [
      'SGLang',
      'AIAK',
      'Kunlun P800/P900',
      'Kubernetes FedDeployment',
      'aiakperf',
    ],
    contributions: {
      en: [
        'Split prefill, decode, and router launch flows for Prefill/Decode-disaggregated deployments.',
        'Tuned multi-node TP/DP/EP, DeepEP, chunked prefill, DP attention, and cache-report settings.',
        'Added XPU profiler / CPU-affinity runtime patching, per-rank profiler-device injection, bench_serving --pd-separated profiling, and aiakperf long-context benchmark scripts.',
      ],
      zh: [
        '拆分 prefill、decode 与 router 启动流程，支撑 Prefill/Decode 分离部署。',
        '覆盖多机多卡 TP/DP/EP、DeepEP、chunked prefill、DP attention 与 cache report 等部署参数调优。',
        '补充 XPU profiler/CPU 绑核运行时 patch、per-rank profiler device 注入、bench_serving --pd-separated 分段 profiling 与 aiakperf 长上下文压测脚本。',
      ],
    },
  },
  {
    id: 18,
    thumbnail: { src: '/images/projects/ai-infra/transformers.webp', fit: 'contain' },
    title: {
      en: 'Transformers',
      zh: 'Transformers',
    },
    period: '2026.03.30',
    category: PROJECT_CATEGORIES.aiInfra,
    projectType: {
      en: 'Open-Source Contribution',
      zh: '开源贡献',
    },
    role: {
      en: 'Contributor',
      zh: '贡献者',
    },
    background: {
      en: "Hugging Face's flagship model library for model implementations, training, and inference tooling.",
      zh: 'Hugging Face 的主流模型库，覆盖模型实现、训练与推理工具链。',
    },
    techStack: ['Python', 'Transformers', 'PIL', 'TorchVision'],
    contributions: {
      en: ['Removed an incorrect torchvision dependency from PIL backend image processors.'],
      zh: ['移除 PIL backend image processor 对 torchvision 的错误依赖，减少不必要安装与运行失败。'],
    },
    github: 'https://github.com/huggingface/transformers',
    githubStars: '163,484',
    pullRequests: pullRequests('https://github.com/huggingface/transformers', [
      45045,
    ]),
  },
]
