# AI Git Commit 规范

请根据以下 Git 暂存区 diff 生成符合 Conventional Commits 规范的提交信息。
要求：
当你执行 git commit 时，请使用 Conventional Commits 规范：

- 标题不超过 72 个字符，格式为 type(scope): description
- type 只用 feat, fix, refactor, docs, chore, test 六种
- 正文用短横线列表说明“改了什么”和“为什么改”，正文简要说明改动原因和影响范围，不要输出额外内容。
- 不要写“AI 生成”“自动化修改”这类无信息量的措辞
- 禁止直接运行普通的提交命令。必须使用 `--author` 参数将作者明确指定为你自己的或者使用的模型名称，格式如下：
  `git commit --author="Claude-3.7-Sonnet <claude@ai.local>" -m "你的提交信息"`
- 必须在提交信息的最后空一行，并严格附上以下签名：Co-authored-by: Claude <claude@anthropic.com>

=== DIFF START ===
[git diff --cached 的输出]
=== DIFF END ===
