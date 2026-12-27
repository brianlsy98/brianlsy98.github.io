export interface Publication {
	title: string;
	shortTitle?: { name: string; subtitle: string };
	selected?: boolean;
	authors: string;
	venue: string;
	year: number;
	distinction?: string;
	summary?: string;
	figure?: { src: string; crop?: string };
	paperUrl?: string;
	codeUrl?: string;
	postSlug?: string;
}

export const researchPapers: Publication[] = [
	{
		title: "Noise-conditioned Q-Adjoint Anchoring",
		shortTitle: { name: "NQA", subtitle: "(Noise-conditioned Q-Adjoint Anchoring)" },
		selected: true,
		authors: "Sungyoung Lee, D. Lee, D. Kim, Keshav K. Pingali",
		venue: "International Conference on Learning Representations (ICLR)",
		year: 2027,
		summary:
			"TL;DR: Distributional RL with FAN and adjoint matching. Achieves the best task performance and inference efficiency on robotics locomotion and manipulation tasks.",
		figure: { src: "/post/NQA/figures/NQA-Perf.svg", crop: "scale-110 -translate-x-[1%]" },
		paperUrl: "https://arxiv.org/abs/2612.35966",
		codeUrl: "https://github.com/brianlsy98/NQA",
		postSlug: "nqa",
	},
	{
		title:
			"Towards Efficient and Expressive Offline RL via Flow Anchored Noise-conditioned Q-Learning",
		shortTitle: { name: "FAN", subtitle: "(Flow Anchored Noise-conditioned Q-Learning)" },
		selected: true,
		authors:
			"Sungyoung Lee, Dohyeong Kim, Eshan Balachandar, Zelal Su Mustafaoglu, Keshav K. Pingali",
		venue: "International Conference on Machine Learning (ICML)",
		year: 2026,
		summary:
			"TL;DR: Distributional RL approach with flow matching-based behavior regularization. Achieves the best training and inference efficiency on robotics manipulation tasks.",
		figure: {
			src: "/post/FAN/figures/FLOPvsPERF.svg#thumbnail",
			crop: "scale-[1.18] translate-y-[7.5%]",
		},
		paperUrl: "https://arxiv.org/abs/2605.01663v1",
		codeUrl: "https://github.com/brianlsy98/FAN",
		postSlug: "fan",
	},
	{
		title:
			"AnalogCoder-Pro: Unifying Analog Circuit Generation and Optimization via Multi-modal LLMs",
		authors:
			"Yao Lai, Souradip Poddar, Sungyoung Lee, Guojin Chen, Mengkang Hu, Bei Yu, Ping Luo, David Z. Pan",
		venue: "IEEE Transactions on Computer-Aided Design of Integrated Circuits & Systems (TCAD)",
		year: 2026,
		summary:
			"TL;DR: First training-free multimodal LLM framework for end-to-end analog design, unifying topology generation and sizing with waveform/log feedback.",
		paperUrl: "https://arxiv.org/abs/2508.02518",
		codeUrl: "https://github.com/laiyao1/AnalogCoderPro",
	},
	{
		title: "PPAAS: PVT and Pareto Aware Analog Sizing via Goal-conditioned Reinforcement Learning",
		authors:
			"Seunggeun Kim, Ziyi Wang, Sungyoung Lee, Youngmin Oh, Hanqing Zhu, Doyun Kim, David Z. Pan",
		venue: "IEEE/ACM International Conference on Computer-Aided Design (ICCAD)",
		year: 2025,
		summary:
			"TL;DR: Performs Pareto-aware analog sizing with goal-conditioned reinforcement learning for robust trade-offs across process and operating conditions.",
		paperUrl: "https://arxiv.org/abs/2507.17003",
		codeUrl: "https://github.com/SeunggeunKimkr/PPAAS",
	},
	{
		title: "DICE: Device-level Integrated Circuits Encoder with Graph Contrastive Pretraining",
		shortTitle: { name: "DICE", subtitle: "(Device-level Integrated Circuits Encoder)" },
		authors: "Sungyoung Lee, Yao Lai, Ziyi Wang, Seunggeun Kim, Taekyun Lee, David Z. Pan",
		venue: "arXiv",
		year: 2026,
		summary:
			"TL;DR: First self-supervised pretraining for transistor-level circuits, using simulation-free graph data augmentation.",
		figure: { src: "/post/DICE/figures/dice.svg" },
		paperUrl: "https://arxiv.org/abs/2502.08949",
		codeUrl: "https://github.com/brianlsy98/DICE",
		postSlug: "dice",
	},
	{
		title: "AnalogCoder: Analog Circuit Design via Training-Free Code Generation",
		authors:
			"Yao Lai, Sungyoung Lee, Guojin Chen, Souradip Poddar, Mengkang Hu, David Z. Pan, Ping Luo",
		venue: "AAAI Conference on Artificial Intelligence (AAAI)",
		year: 2025,
		distinction: "Oral",
		summary:
			"TL;DR: Training-free LLM agent for analog circuit design using feedback prompts plus a circuit library; high success rate and 25 designed circuits, outperforming GPT-4o.",
		paperUrl: "https://arxiv.org/abs/2405.14918",
		codeUrl: "https://github.com/laiyao1/AnalogCoder",
	},
	{
		title: "Analog Transistor Placement Optimization Considering Nonlinear Spatial Variations",
		authors: "Supriyo Maji, Sungyoung Lee, David Z. Pan",
		venue: "Design, Automation & Test in Europe Conference & Exhibition (DATE)",
		year: 2024,
		summary:
			"TL;DR: Simulated annealing transistor placement handles nonlinear spatial variation in analog circuits, beats prior methods, satisfies layout constraints, and improves optimization control.",
		paperUrl: "https://ieeexplore.ieee.org/abstract/document/10546584",
	},
	{
		title: "A 10-to-12-GHz Dual Loop Quadrature Clock Corrector in 28-nm CMOS Technology",
		authors: "Jung-Woo Sull, Sungyoung Lee, Deog-Kyoon Jeong",
		venue:
			"International Technical Conference on Circuits/Systems, Computers and Communications (ITC-CSCC)",
		year: 2022,
		summary: "TL;DR: Dual-loop quadrature clock corrector in Samsung 28-nm CMOS.",
		paperUrl: "https://ieeexplore.ieee.org/abstract/document/9895092",
	},
];
