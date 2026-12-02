# 程序化微缩场景 · Codex Skill

用一句话描述一个地点和一件小事，让 Codex 把它做成可以旋转、拉近和互动的 3D 微缩场景。比如雨后溪谷里，一片蕨叶垂下来，水珠落进溪里；或傍晚的街角，书店亮灯，积水中也映出一小块暖光。[体验作为制作参考的微缩岛屿](https://huiyuanzhou.github.io/resin-island-pages/)

## 第一次使用

打开 Codex，发送下面这句话即可安装到个人技能目录。

```text
请用 $skill-installer 安装这个 GitHub 仓库里的 Skill：
https://github.com/huiyuanzhou/procedural-miniature-diorama/tree/main/.agents/skills/procedural-miniature-diorama
```

安装后，在你想放作品的目录打开 Codex，下一条消息就可以写：

```text
用 $procedural-miniature-diorama 做一个雨夜的街角书店。点橱窗时，店灯亮起，水洼里同时出现暖色倒影。做成可以在手机上旋转、双指缩放的网页，完成后给我本地预览的打开方式。
```

也可以直接克隆并在 Codex 中打开这个仓库。技能位于项目的 `.agents/skills` 下。在这个项目里使用同一句提示时，可以补上“请把新场景放在 scenes/bookshop 目录”。

```sh
git clone https://github.com/huiyuanzhou/procedural-miniature-diorama.git
```

## 换成自己的主题

把提示词里的**地点、动作、交付形式**换成自己的想法。先想看设计时，可以说“只给我构图和交互设计稿”。想直接试玩时，可以说“做成能运行的网页并验证交互”。有参考图也可以一起附上。

> 用 $procedural-miniature-diorama 做一个山顶天文台。冬夜里，一个孩子转动手轮，望远镜跟着抬起。先给我手机竖屏的构图和动作设计。

## 仓库内容

- 两个写到具体尺度与交互细节的示例，可以直接拿来改题材。[雨林与街角](.agents/skills/procedural-miniature-diorama/references/theme-studies.md)
- 网页制作、音画同步、移动端与透明桌面场景的实现经验。[制作笔记](.agents/skills/procedural-miniature-diorama/references/production.md)
- 新建 React Three Fiber 场景时可复用的相机与展示组件，支持旋转、缩放及横竖屏取景。[DioramaView.tsx](.agents/skills/procedural-miniature-diorama/assets/DioramaView.tsx)
