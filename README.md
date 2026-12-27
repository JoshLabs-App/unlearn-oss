# Unlearn English 别学英语 (open-source snapshot)

Story-driven English learning games: web client, Cloudflare worker, and native shells.

故事驱动的英语学习游戏：Web 客户端、Cloudflare Worker 与原生壳。

> This repository is a clean open-source snapshot: **code and empty content
> structure only**, with no commit history. Content data, internal documents
> and credentials are excluded.
>
> 本仓为干净开源快照：**只含代码与空内容结构**，无提交历史；内容数据、内部文档与凭证均已排除。

## Run / 运行

Web: `cd web && npm install && npx vite` (content sync is excluded with the content; `npx vite build` builds the client). Worker: `cd worker && npm install` with your own `wrangler` config. Shells under `shells/`. Game/story/audio content is loaded at runtime and is not in this repo — see `content/README.md`.

Web：`cd web && npm install && npx vite`（内容同步随内容一并排除；`npx vite build` 构建客户端）。Worker：`cd worker && npm install` 并自备 `wrangler` 配置。原生壳在 `shells/`。游戏/故事/音频内容运行时加载，不在本仓——见 `content/README.md`。

## Content & copyright / 内容与版权

**No game, story or audio content is included.** Game content data, story texts, covers and audio manifests are excluded; only app code and empty content structure are open-sourced. Supply your own content at runtime.

**本仓不含游戏、故事与音频内容。**游戏内容数据、故事文本、封面与音频清单已排除；开源的只是应用代码与空内容结构。运行时请提供你自己的内容。

## License / 许可证

Code is licensed under **MIT** — see [LICENSE](LICENSE).
代码以 **MIT** 许可证发布，见 [LICENSE](LICENSE)。

## Trademark / 商标

The project name, logos and brand artwork are trademarks of JoshLabs and are
**not** licensed under MIT. Forks must use a different name and branding.
项目名称、标志与品牌美术为 JoshLabs 商标，**不在** MIT 授权范围内；派生项目须改用其他名称与品牌。

## Contributing / Security

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).
