# 新鲜 GitHub 仓库

> 这一页是这两年里冒出来、已经有人在用的项目。它们和[优质 GitHub 仓库](repositories.md)那份清单的区别是：更新快，作者隔三差五就换 README、改命令。所以每条都把安装步骤和容易踩的坑写在一起，对不上的地方以仓库当前页面为准。

<p class="repo-guide">卡片底部有个「详细看看」，点开是它解决什么问题、怎么装、哪里容易出问题。卡片上的星数和许可证是 2026-12-05 抓的，之后还会变；正文里各条另标了写作时看到的数字，两边对不上很正常。</p>

<div class="repos-page">
  <div class="repos-search">
    <div class="search-box" id="searchBox">
      <span class="search-icon" aria-hidden="true">⌕</span>
      <input id="searchInput" type="search" placeholder="搜索仓库、关键词…" autocomplete="off" spellcheck="false" aria-label="搜索仓库">
      <span class="search-count" id="searchCount"></span>
      <button type="button" id="searchClear" aria-label="清空搜索">✕</button>
    </div>
  </div>
<div class="app">
    <aside class="region region-sidebar">
      <nav class="side-nav" id="sideNav" aria-label="仓库分类">
        <div class="side-block" id="recentBlock">
          <button type="button" class="side-head" id="recentToggle" aria-expanded="true" aria-controls="recentBody">
            <span class="head-title">最新冒头</span>
            <span class="caret">▾</span>
          </button>
          <div class="block-body" id="recentBody">
            <ul class="recent-list">
              <li><a class="recent-item" href="#r-tencent-loopforge" data-jump>Tencent/LoopForge</a></li>
              <li><a class="recent-item" href="#r-graphify-labs-graphify" data-jump>Graphify-Labs/graphify</a></li>
              <li><a class="recent-item" href="#r-hkuds-cli-anything" data-jump>HKUDS/CLI-Anything</a></li>
              <li><a class="recent-item" href="#r-obra-superpowers" data-jump>obra/superpowers</a></li>
              <li><a class="recent-item" href="#r-github-spec-kit" data-jump>github/spec-kit</a></li>
            </ul>
          </div>
        </div>
        <div class="side-block" id="allBlock">
          <button type="button" class="side-head" id="allToggle" aria-expanded="true" aria-controls="allBody">
            <span class="head-title">全部</span>
            <span class="reset-count" id="resetCount">15 个仓库</span>
            <span class="caret">▾</span>
          </button>
          <div class="block-body all-body" id="allBody">
        <div class="side-group" data-cat="daily">
          <button type="button" class="cat-toggle" data-cat="daily" aria-expanded="true">
            <span class="cat-num">Ⅰ</span>
            <span class="cat-name">装上就能用</span>
            <span class="caret">▾</span>
          </button>
          <ul class="sub-list">
            <li><button type="button" class="sub-item" data-sub="pytool">Python 环境与代码质量<span class="sub-n">2</span></button></li>
            <li><button type="button" class="sub-item" data-sub="gitedit">Git 与编辑器<span class="sub-n">2</span></button></li>
            <li><button type="button" class="sub-item" data-sub="material">资料转换与下载<span class="sub-n">2</span></button></li>
          </ul>
        </div>
        <div class="side-group" data-cat="aiwork">
          <button type="button" class="cat-toggle" data-cat="aiwork" aria-expanded="true">
            <span class="cat-num">Ⅱ</span>
            <span class="cat-name">让 AI 按流程干活</span>
            <span class="caret">▾</span>
          </button>
          <ul class="sub-list">
            <li><button type="button" class="sub-item" data-sub="flow">流程与规范<span class="sub-n">2</span></button></li>
            <li><button type="button" class="sub-item" data-sub="chain">工具链与读码<span class="sub-n">2</span></button></li>
            <li><button type="button" class="sub-item" data-sub="framework">模型应用框架<span class="sub-n">1</span></button></li>
          </ul>
        </div>
        <div class="side-group" data-cat="build">
          <button type="button" class="cat-toggle" data-cat="build" aria-expanded="true">
            <span class="cat-num">Ⅲ</span>
            <span class="cat-name">动手做东西</span>
            <span class="caret">▾</span>
          </button>
          <ul class="sub-list">
            <li><button type="button" class="sub-item" data-sub="front">前端与图形<span class="sub-n">2</span></button></li>
            <li><button type="button" class="sub-item" data-sub="train">从零训练模型<span class="sub-n">1</span></button></li>
          </ul>
        </div>
        <div class="side-group" data-cat="ship">
          <button type="button" class="cat-toggle" data-cat="ship" aria-expanded="true">
            <span class="cat-num">Ⅳ</span>
            <span class="cat-name">团队与交付</span>
            <span class="caret">▾</span>
          </button>
          <ul class="sub-list">
            <li><button type="button" class="sub-item" data-sub="delivery">自托管交付流程<span class="sub-n">1</span></button></li>
          </ul>
        </div>
          </div>
        </div>
      </nav>
    </aside>

    <main class="region region-main" id="repos-main">
      <div class="no-result" id="noResult" hidden>没有匹配的仓库，换个关键词试试。</div>
      <section class="cat" data-cat="daily">
        <h2 class="cat-head"><span class="cat-num">Ⅰ</span>装上就能用</h2>
        <p class="cat-note">这几样装完当天就能用上，跟课程作业、写论文直接相关，是整页里性价比最高的一组。</p>

        <section class="sub" data-sub="pytool">
          <h3 class="sub-head">Python 环境与代码质量<span class="sub-count">2</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-astral-sh-uv">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">A</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/astral-sh.png&amp;w=80&amp;h=80&amp;fit=cover&amp;output=png&amp;maxage=7d" data-fallback="https://github.com/astral-sh.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/astral-sh/uv" target="_blank" rel="noopener">astral-sh/uv</a>
                  <span class="repo-stars">★ 93.0k</span>
                </div>
                <p class="repo-desc">极快的 Python 包和环境管理器</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#dea584"></i>Rust</span><span class="meta-item">⑂ 4.0k</span><span class="meta-item">Apache-2.0 / MIT</span><span class="meta-item">难度 · 低</span></div>
                <ul class="repo-topics"><li>Python 课程和项目</li></ul>
                <details class="repo-detail">
                  <summary><span class="detail-label">详细看看</span><span class="detail-hint">它是什么 · 怎么上手 · 要注意什么</span><span class="detail-caret" aria-hidden="true">▾</span></summary>
                  <div class="detail-body">
                    <p class="dp-meta">链接：<a href="https://github.com/astral-sh/uv" target="_blank" rel="noopener">https://github.com/astral-sh/uv</a> · 快照 Star：约 92.0k（2026-11-15 的页面存档）</p>
                    <h4 class="dp-h">它是什么</h4>
                    <p>用 Rust 写的 Python 包和项目管理器。README 的亮点是：一个工具顶替 <code>pip</code>、<code>pip-tools</code>、<code>pipx</code>、<code>poetry</code>、<code>pyenv</code>、<code>twine</code>、<code>virtualenv</code> 等一堆工具，速度比 pip 快 10 到 100 倍。背后是做 Ruff 和 ty 的 Astral 公司。</p>
                    <h4 class="dp-h">主要能力</h4>
                    <ul><li><strong>项目管理</strong>：<code>uv init</code>、<code>uv add</code>、<code>uv run</code>、<code>uv lock</code>、<code>uv sync</code>，有通用锁文件，支持类似 Cargo 的工作区。</li><li><strong>脚本</strong>：单文件脚本可以在文件里声明依赖，<code>uv run</code> 会自动建隔离环境运行。</li><li><strong>工具</strong>：<code>uvx</code> 临时运行 Python 命令行工具，<code>uv tool install</code> 永久安装，类似 pipx。</li><li><strong>Python 版本</strong>：<code>uv python install 3.12</code> 就能装多个版本，<code>uv python pin</code> 固定当前目录的版本。</li><li><strong>兼容 pip 的接口</strong>：<code>uv pip install</code>、<code>uv pip compile</code> 这些命令可以直接替换旧流程。</li><li>全局缓存去重，节省磁盘空间。支持 macOS、Linux、Windows。</li></ul>
                    <h4 class="dp-h">快速上手</h4>
                    <pre class="dp-pre"><code class="language-bash"># macOS / Linux
                    curl -LsSf https://astral.sh/uv/install.sh | sh
                    # 或者
                    pip install uv

                    uv init example
                    cd example
                    uv add requests
                    uv run python -c &quot;import requests; print(requests.__version__)&quot;</code></pre>
                    <h4 class="dp-h">值得注意</h4>
                    <ul><li>许可证是 Apache-2.0 或 MIT 二选一。</li><li>README 的 FAQ 说它已经足够稳定，可以用在生产环境。</li><li>刚学 Python 时，可以先理解"虚拟环境""依赖"是什么，再用 uv 加速，这样遇到问题更容易排查。</li></ul>
                    <h4 class="dp-h">为什么适合你们</h4>
                    <ul><li>课程作业、小项目要装依赖、切换 Python 版本时，uv 比 pip 加 venv 省事很多。</li><li>你们清单里的 Ruff 和 MarkItDown 的文档里都用到了 uv，可以一起学。</li></ul>
                    <p class="dp-note"><strong>资料完整度</strong>：读到了完整的 README，信息比较全。</p>
                  </div>
                </details>
              </div>
            </li>
            <li class="repo-item" id="r-astral-sh-ruff">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">A</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/astral-sh.png&amp;w=80&amp;h=80&amp;fit=cover&amp;output=png&amp;maxage=7d" data-fallback="https://github.com/astral-sh.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/astral-sh/ruff" target="_blank" rel="noopener">astral-sh/ruff</a>
                  <span class="repo-stars">★ 51.8k</span>
                </div>
                <p class="repo-desc">极快的 Python 代码检查和格式化工具</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#dea584"></i>Rust</span><span class="meta-item">⑂ 2.9k</span><span class="meta-item">MIT</span><span class="meta-item">难度 · 低</span></div>
                <ul class="repo-topics"><li>Python 课程和项目</li></ul>
                <details class="repo-detail">
                  <summary><span class="detail-label">详细看看</span><span class="detail-hint">它是什么 · 怎么上手 · 要注意什么</span><span class="detail-caret" aria-hidden="true">▾</span></summary>
                  <div class="detail-body">
                    <p class="dp-meta">链接：<a href="https://github.com/astral-sh/ruff" target="_blank" rel="noopener">https://github.com/astral-sh/ruff</a> · 快照 Star：约 51.6k（2026-11-30 的页面存档）</p>
                    <h4 class="dp-h">它是什么</h4>
                    <p>用 Rust 写的 Python 代码检查（linter）和格式化工具，和 uv 同出自 Astral 公司。README 的核心卖点是速度：比 Flake8 这类检查工具和 Black 这类格式化工具快 10 到 100 倍，并且把很多工具的功能合到同一个命令行里。</p>
                    <h4 class="dp-h">主要特点</h4>
                    <ul><li>可以替代 Flake8（以及一大堆插件）、Black、isort、pydocstyle、pyupgrade、autoflake 等。</li><li>内置 900 多条规则，很多是对流行 Flake8 插件的 Rust 重新实现。</li><li>支持自动修复，比如自动删掉没用到的 import。</li><li>通过 <code>pyproject.toml</code>、<code>ruff.toml</code> 或 <code>.ruff.toml</code> 配置；自带缓存，不重复分析没改动的文件。</li><li>有 VS Code 官方扩展，也能接入 pre-commit 和 GitHub Actions。</li><li>默认规则集不用配置就能抓到常见错误，README 建议新手直接从默认规则开始。</li><li>预览模式（<code>--preview</code>）会启用不稳定的新功能，规则行为后续可能变化。</li></ul>
                    <h4 class="dp-h">快速上手</h4>
                    <pre class="dp-pre"><code class="language-bash">uv tool install ruff@latest     # 或 pip install ruff

                    ruff check          # 检查当前目录下所有文件
                    ruff check --fix    # 检查并自动修复
                    ruff format         # 格式化代码</code></pre>
                    <p>默认配置里，行宽是 88、缩进 4 个空格、字符串用双引号，和 Black 的风格一致。想改的话，在 <code>pyproject.toml</code> 里用 <code>[tool.ruff]</code> 开头的段落配置。</p>
                    <h4 class="dp-h">值得注意</h4>
                    <ul><li>自动修复会直接改你的文件，提交前最好先用版本控制保存一份，改完看一眼 diff。</li><li>README 提到，一些规则更新会带来行为变化，升级大版本前看一下更新日志。</li><li>MIT 许可证。README 说 Airflow、FastAPI、Pandas、SciPy 等大项目在用。</li></ul>
                    <h4 class="dp-h">为什么适合你们</h4>
                    <ul><li>写 Python 作业时，它能帮你发现未使用的变量和 import，格式也能统一，养成好习惯。</li><li>配合 uv 一起用，Python 环境和代码质量这两件事就都有顺手的工具了。</li></ul>
                    <p class="dp-note"><strong>资料完整度</strong>：读到了完整的 README，信息比较全。</p>
                  </div>
                </details>
              </div>
            </li>
          </ul>
        </section>
        <section class="sub" data-sub="gitedit">
          <h3 class="sub-head">Git 与编辑器<span class="sub-count">2</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-jesseduffield-lazygit">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">J</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/jesseduffield.png&amp;w=80&amp;h=80&amp;fit=cover&amp;output=png&amp;maxage=7d" data-fallback="https://github.com/jesseduffield.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/jesseduffield/lazygit" target="_blank" rel="noopener">jesseduffield/lazygit</a>
                  <span class="repo-stars">★ 84.3k</span>
                </div>
                <p class="repo-desc">终端里的 Git 图形界面</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#00ADD8"></i>Go</span><span class="meta-item">⑂ 3.3k</span><span class="meta-item">MIT</span><span class="meta-item">难度 · 低</span></div>
                <ul class="repo-topics"><li>学 Git</li><li>日常开发</li></ul>
                <details class="repo-detail">
                  <summary><span class="detail-label">详细看看</span><span class="detail-hint">它是什么 · 怎么上手 · 要注意什么</span><span class="detail-caret" aria-hidden="true">▾</span></summary>
                  <div class="detail-body">
                    <p class="dp-meta">链接：<a href="https://github.com/jesseduffield/lazygit" target="_blank" rel="noopener">https://github.com/jesseduffield/lazygit</a> · 快照 Star：约 84.1k（2026-11-24 的页面存档）</p>
                    <h4 class="dp-h">它是什么</h4>
                    <p>一个在终端里运行的 Git 界面，用 Go 编写。README 的开场白很有个性：作者吐槽 Git 虽然强大，但交互式变基要手改 TODO 文件、只暂存部分代码要一块块手动选，日常使用很痛苦，所以做了这个工具。</p>
                    <h4 class="dp-h">主要功能</h4>
                    <ul><li><strong>按块或按行暂存</strong>：对着改动的文件按 <code>0</code> 查看 diff，空格暂存当前块，按 <code>a</code> 进入逐行选择，<code>v</code> 选一段范围。</li><li><strong>交互式变基</strong>：按 <code>i</code> 开始，然后对提交做压缩（squash）、合并修正（fixup）、丢弃、编辑、上下移动。</li><li><strong>Cherry-pick</strong>：<code>shift+c</code> 复制提交，<code>shift+v</code> 粘贴。</li><li><strong>二分查找 Bug（bisect）</strong>：在提交列表里标记好坏提交。</li><li><strong>修改旧提交</strong>：<code>shift+a</code> 把暂存的改动并入选中的旧提交。</li><li><strong>工作树（worktree）</strong>、<strong>提交图</strong>、<strong>比较两个提交</strong>、<strong>过滤视图</strong>、<strong>自定义命令</strong>。</li><li><strong>撤销 / 重做</strong>：<code>z</code> 和 <code>shift+z</code>。注意撤销基于 reflog，只能撤销提交和分支层面的操作，<strong>不能</strong>撤销工作区改动或 stash。</li><li><strong>显示 GitHub PR</strong>：需要安装 <code>gh</code> 并登录一次。</li></ul>
                    <h4 class="dp-h">快速上手</h4>
                    <pre class="dp-pre"><code class="language-bash"># macOS（Linux 上也能用 Homebrew）
                    brew install lazygit
                    # Windows
                    winget install -e --id=JesseDuffield.lazygit
                    # 或者用 Go
                    go install github.com/jesseduffield/lazygit@latest

                    cd your-git-repo
                    lazygit</code></pre>
                    <p>README 还建议加个别名 <code>lg</code>，并给出了退出时让 shell 切换到当前仓库目录的配置。</p>
                    <h4 class="dp-h">值得注意</h4>
                    <ul><li>它里面有"清空工作区"（nuke）这类破坏性操作，没搞懂含义之前不要乱按，重要的改动先提交或备份。</li><li>先弄清楚 Git 的基本概念（暂存区、提交、分支）再用，不然界面再友好也不知道自己在干什么。</li><li>项目有 MIT 许可证，作者靠赞助维护。</li></ul>
                    <h4 class="dp-h">为什么适合你们</h4>
                    <ul><li>学 Git 时能同时看到文件、分支、提交、diff，比死记命令直观。</li><li>交互式变基和 cherry-pick 这些高级操作，在这里都有清晰的演示视频可以对照。</li></ul>
                    <p class="dp-note"><strong>资料完整度</strong>：读到了完整的 README，信息比较全。</p>
                  </div>
                </details>
              </div>
            </li>
            <li class="repo-item" id="r-zed-industries-zed">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">Z</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/zed-industries.png&amp;w=80&amp;h=80&amp;fit=cover&amp;output=png&amp;maxage=7d" data-fallback="https://github.com/zed-industries.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/zed-industries/zed" target="_blank" rel="noopener">zed-industries/zed</a>
                  <span class="repo-stars">★ 96.4k</span>
                </div>
                <p class="repo-desc">注重性能和多人协作的代码编辑器</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#dea584"></i>Rust</span><span class="meta-item">⑂ 12.0k</span><span class="meta-item">GPL-3.0-or-later</span><span class="meta-item">难度 · 低</span></div>
                <ul class="repo-topics"><li>日常开发</li><li>编辑器工程</li></ul>
                <details class="repo-detail">
                  <summary><span class="detail-label">详细看看</span><span class="detail-hint">它是什么 · 怎么上手 · 要注意什么</span><span class="detail-caret" aria-hidden="true">▾</span></summary>
                  <div class="detail-body">
                    <p class="dp-meta">链接：<a href="https://github.com/zed-industries/zed" target="_blank" rel="noopener">https://github.com/zed-industries/zed</a> · README 来源：<a href="https://github.com/zed-industries/zed/blob/main/README.md" target="_blank" rel="noopener">官方 main 分支</a> · 读取日期：2026-12-05；README blob：<code>9f641fb3841909e9e1f6dbfb947f953c0a0c5ebf</code> · Star 参考：约 96.4k（本次对话前序 GitHub API 核对值 96,418） · 近期维护证据：<a href="https://github.com/zed-industries/zed/releases/tag/v1.32.0-pre" target="_blank" rel="noopener">v1.32.0-pre</a>，2026-12-02 UTC 发布，<strong>预发布版</strong>，不等同稳定版。</p>
                    <h4 class="dp-h">它是什么</h4>
                    <p>由 Atom 和 Tree-sitter 的创作者开发的代码编辑器，官方 README 的定位强调性能和多人协作。可以作为 VS Code 之外的编辑器选择，也可以用来研究编辑器工程。</p>
                    <h4 class="dp-h">安装与平台</h4>
                    <ul><li>官方 README 确认支持 <strong>macOS、Linux 和 Windows</strong>。</li><li>从 <a href="https://zed.dev/download" target="_blank" rel="noopener">官方下载页</a> 下载，或按 <a href="https://zed.dev/docs/installation" target="_blank" rel="noopener">安装文档</a> 使用对应平台的包管理器。</li><li>Web 版本尚不可用，README 链到的是跟踪讨论，不是可用的网页版。</li><li>想参与开发，可以阅读 README 链接的三个平台构建指南和 CONTRIBUTING.md。</li></ul>
                    <h4 class="dp-h">为什么适合学生</h4>
                    <p>先拿一个小型课程项目试用，比较编辑、导航和协作体验，再决定是否用于日常开发。对 Rust、桌面应用和编辑器实现感兴趣的同学，可以进一步读源码。</p>
                    <h4 class="dp-h">许可证与资料完整度</h4>
                    <p>源码主要采用 <strong>GPL-3.0-or-later</strong>，标明的组件采用 Apache-2.0。完整读取了官方 README，但正文很短，主要说明定位、平台、贡献和许可证，不能仅凭这份 README 宣称它兼容所有 VS Code 扩展，或断言具体 AI 功能、价格和性能优势。本次未安装测试。</p>
                  </div>
                </details>
              </div>
            </li>
          </ul>
        </section>
        <section class="sub" data-sub="material">
          <h3 class="sub-head">资料转换与下载<span class="sub-count">2</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-microsoft-markitdown">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">M</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/microsoft.png&amp;w=80&amp;h=80&amp;fit=cover&amp;output=png&amp;maxage=7d" data-fallback="https://github.com/microsoft.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/microsoft/markitdown" target="_blank" rel="noopener">microsoft/markitdown</a>
                  <span class="repo-stars">★ 199.8k</span>
                </div>
                <p class="repo-desc">把 PDF、Word、PPT 等转成 Markdown</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 15.2k</span><span class="meta-item">MIT</span><span class="meta-item">难度 · 低</span></div>
                <ul class="repo-topics"><li>笔记整理</li><li>给 AI 喂资料</li></ul>
                <details class="repo-detail">
                  <summary><span class="detail-label">详细看看</span><span class="detail-hint">它是什么 · 怎么上手 · 要注意什么</span><span class="detail-caret" aria-hidden="true">▾</span></summary>
                  <div class="detail-body">
                    <p class="dp-meta">链接：<a href="https://github.com/microsoft/markitdown" target="_blank" rel="noopener">https://github.com/microsoft/markitdown</a> · 快照 Star：约 198.4k（2026-11-25 的页面存档）</p>
                    <h4 class="dp-h">它是什么</h4>
                    <p>微软开源的轻量 Python 工具，把各种文件转成 Markdown，供大模型和文本分析流程使用。README 把它和 textract 做了对比：它更注重保留标题、列表、表格、链接这类文档结构。输出读起来通常也不错，但它的目标是给程序消费，不适合要求高保真排版的人工阅读场景。</p>
                    <h4 class="dp-h">支持的格式</h4>
                    <p>PDF、PowerPoint、Word、Excel、图片（EXIF 信息和图片描述）、音频（EXIF 信息和语音转写）、HTML、CSV / JSON / XML 等文本格式、ZIP（会遍历里面的文件）、YouTube 链接、EPUB 等。其中图片描述和语音转写依赖网络上的托管服务。</p>
                    <h4 class="dp-h">为什么用 Markdown</h4>
                    <p>README 的理由是：Markdown 接近纯文本，又能表达文档结构，主流大模型对它很熟悉，而且 Token 开销也比较省。</p>
                    <h4 class="dp-h">快速上手</h4>
                    <p>需要 Python 3.10 到 3.14，建议先建虚拟环境：</p>
                    <pre class="dp-pre"><code class="language-bash">pip install &#x27;markitdown[all]&#x27;
                    markitdown path-to-file.pdf -o document.md</code></pre>
                    <p>也可以只装需要的格式依赖，例如 <code>pip install 'markitdown[pdf,docx,pptx]'</code>。</p>
                    <p>在 Python 里调用：</p>
                    <pre class="dp-pre"><code class="language-python">from markitdown import MarkItDown
                    md = MarkItDown()
                    result = md.convert(&quot;test.xlsx&quot;)
                    print(result.markdown)</code></pre>
                    <h4 class="dp-h">进阶功能</h4>
                    <ul><li><strong>插件</strong>：第三方插件默认关闭，用 <code>--use-plugins</code> 打开。官方有个 <code>markitdown-ocr</code> 插件，用大模型的视觉能力识别 PDF、Word、PPT、Excel 里嵌入的图片文字。</li><li><strong>Azure 服务</strong>：可以接 Azure Document Intelligence 或 Content Understanding，处理扫描件、复杂表格、音视频，但这些是<strong>收费</strong>的云调用。</li><li><strong>Docker</strong>：README 提供了构建和运行镜像的命令。</li></ul>
                    <h4 class="dp-h">值得注意</h4>
                    <ul><li>README 的安全提示写得很明确：它以当前进程的权限读文件、访问网络。如果输入可能来自不可信的人，必须先过滤；只处理本地文件时，用更窄的 <code>convert_local()</code>，不要用什么都能吃的 <code>convert()</code>。</li><li>仓库定位是 Python 库，网页服务、桌面应用这类东西不接收贡献。</li><li>MIT 许可证。</li></ul>
                    <h4 class="dp-h">为什么适合你们</h4>
                    <ul><li>把课件 PDF、PPT 转成 Markdown 后，导入笔记软件或喂给 AI 做总结，非常顺手。</li><li>代码量不大，也适合当"文件解析类项目"的参考。</li></ul>
                    <p class="dp-note"><strong>资料完整度</strong>：读到了完整的 README，信息比较全。</p>
                  </div>
                </details>
              </div>
            </li>
            <li class="repo-item" id="r-yt-dlp-yt-dlp">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">Y</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/yt-dlp.png&amp;w=80&amp;h=80&amp;fit=cover&amp;output=png&amp;maxage=7d" data-fallback="https://github.com/yt-dlp.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/yt-dlp/yt-dlp" target="_blank" rel="noopener">yt-dlp/yt-dlp</a>
                  <span class="repo-stars">★ 212.9k</span>
                </div>
                <p class="repo-desc">命令行音视频下载工具</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 18.9k</span><span class="meta-item">Unlicense</span><span class="meta-item">难度 · 低到中</span></div>
                <ul class="repo-topics"><li>素材整理</li><li>命令行实践</li></ul>
                <details class="repo-detail">
                  <summary><span class="detail-label">详细看看</span><span class="detail-hint">它是什么 · 怎么上手 · 要注意什么</span><span class="detail-caret" aria-hidden="true">▾</span></summary>
                  <div class="detail-body">
                    <p class="dp-meta">链接：<a href="https://github.com/yt-dlp/yt-dlp" target="_blank" rel="noopener">https://github.com/yt-dlp/yt-dlp</a> · README 来源：<a href="https://github.com/yt-dlp/yt-dlp/blob/master/README.md" target="_blank" rel="noopener">官方 master 分支</a> · 读取日期：2026-12-05；README blob：<code>9bbddf94e1546ef1d2df946a7a81e6f2c3e4ea91</code> · Star 参考：约 213.0k（本次对话前序 GitHub API 核对值 212,999，非永久实时值） · 近期维护证据：<a href="https://github.com/yt-dlp/yt-dlp/releases/tag/2026.11.23" target="_blank" rel="noopener">2026.11.23 正式发布</a></p>
                    <h4 class="dp-h">它是什么</h4>
                    <p>支持数千个站点的命令行音视频下载工具，源自 youtube-dl / youtube-dlc。它不仅能下载文件，还能选择音视频格式、处理字幕、保存元数据，以及借助外部工具完成合并和转码。</p>
                    <h4 class="dp-h">主要能力</h4>
                    <ul><li>查看可用格式、选择画质，下载单条视频或播放列表。</li><li>下载网站提供的字幕或自动字幕，按语言筛选。</li><li>使用输出模板整理文件名和目录，保存封面及元数据。</li><li>按时间段下载、按章节拆分，以及在 Python 程序中调用。</li><li>通过独立的站点提取器适配网站；网站变化可能导致旧版本失效。</li></ul>
                    <h4 class="dp-h">快速上手</h4>
                    <p>Python 安装方式需要 Python 3.11+：</p>
                    <pre class="dp-pre"><code class="language-bash">python -m pip install -U &quot;yt-dlp[default]&quot;
                    yt-dlp --version
                    yt-dlp --no-playlist &quot;VIDEO_URL&quot;
                    yt-dlp -F &quot;VIDEO_URL&quot;
                    yt-dlp --list-subs &quot;VIDEO_URL&quot;</code></pre>
                    <p>把 <code>VIDEO_URL</code> 替换为实际视频地址。Windows 用户也可以从官方 Release 下载独立的 <code>yt-dlp.exe</code>。</p>
                    <h4 class="dp-h">依赖与更新</h4>
                    <ul><li>合并分离的音视频轨、提取音频及其他后处理通常需要 <strong>ffmpeg 和 ffprobe 可执行程序</strong>，不是同名 Python 包。</li><li>README 说明完整的 YouTube 支持还需要 yt-dlp-ejs 和受支持的 JavaScript 运行时，推荐 Deno；其他运行时的配置见官方 EJS 指南。</li><li>独立发布的可执行文件可以用 <code>yt-dlp -U</code> 更新；pip 安装则重新执行上面的安装命令。</li><li>README 推荐普通用户使用 nightly 通道来更快获得站点修复；它与正式版是不同通道，不能把 nightly 当作新正式版。</li></ul>
                    <h4 class="dp-h">为什么适合学生</h4>
                    <p>适合整理可下载的公开课程和自己有权保存的素材，也能作为学习命令行参数、文件命名模板、Python 工具封装的案例。下载能力取决于站点支持及访问权限。</p>
                    <h4 class="dp-h">许可证与资料完整度</h4>
                    <p>源码采用 Unlicense；部分打包产物包含其他许可证的组件，尤其 PyInstaller 打包产物包含 GPLv3+ 代码，分发时应看对应说明。已获取完整官方 README，本文仅转述安装、依赖、功能及更新重点；没有实际安装或下载测试。</p>
                  </div>
                </details>
              </div>
            </li>
          </ul>
        </section>
      </section>

      <section class="cat" data-cat="aiwork">
        <h2 class="cat-head"><span class="cat-num">Ⅱ</span>让 AI 按流程干活</h2>
        <p class="cat-note">这些项目想解决的都不是“让 AI 帮我写一段”，而是“让 AI 在流程里稳定地干活”。</p>

        <section class="sub" data-sub="flow">
          <h3 class="sub-head">流程与规范<span class="sub-count">2</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-obra-superpowers">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">O</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/obra.png&amp;w=80&amp;h=80&amp;fit=cover&amp;output=png&amp;maxage=7d" data-fallback="https://github.com/obra.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/obra/superpowers" target="_blank" rel="noopener">obra/superpowers</a>
                  <span class="repo-stars">★ 332.9k</span>
                </div>
                <p class="repo-desc">给 AI 编程助手装"技能"和开发流程</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#89e051"></i>Shell</span><span class="meta-item">⑂ 29.8k</span><span class="meta-item">MIT</span><span class="meta-item">难度 · 低</span></div>
                <ul class="repo-topics"><li>日常开发</li><li>团队协作</li></ul>
                <details class="repo-detail">
                  <summary><span class="detail-label">详细看看</span><span class="detail-hint">它是什么 · 怎么上手 · 要注意什么</span><span class="detail-caret" aria-hidden="true">▾</span></summary>
                  <div class="detail-body">
                    <p class="dp-meta">链接：<a href="https://github.com/obra/superpowers" target="_blank" rel="noopener">https://github.com/obra/superpowers</a></p>
                    <h4 class="dp-h">它是什么</h4>
                    <p>一套给 AI 编程助手使用的"技能框架"，同时附带一种软件开发方法。装上之后，助手会按规定的流程做事，比如先讨论需求、再写测试、再实现、再审查，而不是上来就写代码。</p>
                    <p>README 列出的支持平台很多：Claude Code、Codex（App 和 CLI）、Cursor、Gemini CLI、GitHub Copilot CLI、Factory Droid、Kimi Code、OpenCode、Antigravity、Pi 等。</p>
                    <h4 class="dp-h">怎么安装（以 Claude Code 为例）</h4>
                    <pre class="dp-pre"><code class="language-text">/plugin install superpowers@claude-plugins-official</code></pre>
                    <p>也可以先注册 Superpowers 自己的插件市场，再安装：</p>
                    <pre class="dp-pre"><code class="language-text">/plugin marketplace add obra/superpowers-marketplace
                    /plugin install superpowers@superpowers-marketplace</code></pre>
                    <p>其他平台的命令各不相同，例如 Cursor 里用 <code>/add-plugin superpowers</code>，Gemini CLI 用 <code>gemini extensions install <a href="https://github.com/obra/superpowers" target="_blank" rel="noopener">https://github.com/obra/superpowers</a></code>。具体以 README 为准。</p>
                    <h4 class="dp-h">从资料里能看到的特点</h4>
                    <ul><li>它提供的流程包括头脑风暴、测试驱动开发（TDD）、子代理驱动开发和代码审查，这是 Spec Kit 社区里一个桥接扩展对它的描述。</li><li>安装后可以用 <code>/superpowers:brainstorm</code> 这样的命令（来自 Factory Droid 适配的 PR 说明）。</li><li>README 提到它会发送匿名的使用统计，完全可选，设置环境变量 <code>SUPERPOWERS_DISABLE_TELEMETRY</code> 就能关掉。</li><li>Spec Kit 社区目录里已经有把两者结合起来的扩展，说明它和"先写规格再写代码"的路线很搭。</li></ul>
                    <h4 class="dp-h">为什么适合你们</h4>
                    <ul><li>做小组项目时，可以用它约束 AI 助手"先想清楚再动手"，减少乱改代码。</li><li>它本身就是一份"怎么让 AI 稳定干活"的方法论，读 Skill 文件也能学到不少软件工程习惯。</li><li>和你们清单里的 GitHub Spec Kit 可以放在同一个分类里推荐。</li></ul>
                    <p class="dp-note"><strong>资料完整度</strong>：<strong>偏低</strong>。我只读到了安装部分和一些相关 PR 页面，没拿到完整的 README 正文，所以上面的"特点"是从这些片段拼出来的。收录前请通读一遍原文。</p>
                  </div>
                </details>
              </div>
            </li>
            <li class="repo-item" id="r-github-spec-kit">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">G</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/github.png&amp;w=80&amp;h=80&amp;fit=cover&amp;output=png&amp;maxage=7d" data-fallback="https://github.com/github.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/github/spec-kit" target="_blank" rel="noopener">github/spec-kit</a>
                  <span class="repo-stars">★ 153.9k</span>
                </div>
                <p class="repo-desc">先写规格再让 AI 写代码的工具包</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 13.8k</span><span class="meta-item">MIT</span><span class="meta-item">难度 · 低到中</span></div>
                <ul class="repo-topics"><li>小组项目</li><li>软件工程</li></ul>
                <details class="repo-detail">
                  <summary><span class="detail-label">详细看看</span><span class="detail-hint">它是什么 · 怎么上手 · 要注意什么</span><span class="detail-caret" aria-hidden="true">▾</span></summary>
                  <div class="detail-body">
                    <p class="dp-meta">链接：<a href="https://github.com/github/spec-kit" target="_blank" rel="noopener">https://github.com/github/spec-kit</a> · 快照 Star：约 145.5k（2026-11-03 的页面存档）</p>
                    <h4 class="dp-h">它是什么</h4>
                    <p>GitHub 官方的开源工具包，给 AI 编程助手提供结构化的流程、可复用的模板和有记录的产出。README 的标题是"用规格开发、修 Bug 或评估想法，都和你的编程助手一起完成"。</p>
                    <h4 class="dp-h">四种流程</h4>
                    <table class="dp-table"><thead><tr><th>需求</th><th>流程</th><th>产出</th></tr></thead><tbody><tr><td>做功能或应用</td><td>规格驱动开发（SDD）</td><td>规格文档，经过计划、实现、收敛</td></tr><tr><td>排查并修复故障</td><td>Bug 修复</td><td>原因评估、范围明确的修复、验证记录</td></tr><tr><td>判断想法值不值得做</td><td>想法评估</td><td>有证据支撑的"做 / 先澄清 / 放弃"结论</td></tr><tr><td>用自己的流程</td><td>自定义</td><td>用现成的组件拼装</td></tr></tbody></table>
                    <p>这几条是独立的入口，不是必须依次走完的阶段。SDD 在核心包里，Bug 修复和想法评估是需要时再装的扩展。</p>
                    <h4 class="dp-h">快速上手</h4>
                    <p>需要 Python 3.11+、uv，以及一个受支持的 AI 编程助手：</p>
                    <pre class="dp-pre"><code class="language-bash">uv tool install specify-cli
                    specify init my-project --integration copilot
                    cd my-project</code></pre>
                    <p>然后在助手的聊天窗口里（不是终端）依次运行 SDD 的步骤：先建"项目原则"，再描述要做什么、技术方案、拆任务、实现，最后做收敛检查，反复"实现再收敛"直到结果显示已收敛。每一步都建议先看结果再继续。</p>
                    <h4 class="dp-h">可定制的部分</h4>
                    <p>README 把能力拆成几类组件：集成（接入不同的编程助手）、扩展（加命令、质量关卡、外部工具）、预设（调整模板和术语，或落实组织规范）、工作流（自动化提示、命令、关卡）、整合包（给某个角色或团队打包一套配置）、目录（发现社区组件，也能自建私有目录）。</p>
                    <h4 class="dp-h">值得注意</h4>
                    <ul><li>社区目录里的内容不等于经过审计或背书，安装前要看源码。</li><li>每一步让 AI 写出的规格、计划都需要你认真读，不能只点"继续"。</li><li>MIT 许可证。有简体中文、日文、韩文 README。</li></ul>
                    <h4 class="dp-h">为什么适合你们</h4>
                    <ul><li>小组项目里最容易吵架的就是"到底要做什么"，先写规格再写代码，能让分工和验收更清楚。</li><li>它也算一份现成的"软件工程流程"教材，可以对应着软件工程课程来看。</li></ul>
                    <p class="dp-note"><strong>资料完整度</strong>：读到了完整的 README，信息比较全。</p>
                  </div>
                </details>
              </div>
            </li>
          </ul>
        </section>
        <section class="sub" data-sub="chain">
          <h3 class="sub-head">工具链与读码<span class="sub-count">2</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-hkuds-cli-anything">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">H</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/HKUDS.png&amp;w=80&amp;h=80&amp;fit=cover&amp;output=png&amp;maxage=7d" data-fallback="https://github.com/HKUDS.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/HKUDS/CLI-Anything" target="_blank" rel="noopener">HKUDS/CLI-Anything</a>
                  <span class="repo-stars">★ 71.1k</span>
                </div>
                <p class="repo-desc">把各种软件包装成 Agent 能调用的命令行</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 6.7k</span><span class="meta-item">Apache-2.0</span><span class="meta-item">难度 · 中</span></div>
                <ul class="repo-topics"><li>Agent 工具链</li><li>Python</li></ul>
                <details class="repo-detail">
                  <summary><span class="detail-label">详细看看</span><span class="detail-hint">它是什么 · 怎么上手 · 要注意什么</span><span class="detail-caret" aria-hidden="true">▾</span></summary>
                  <div class="detail-body">
                    <p class="dp-meta">链接：<a href="https://github.com/HKUDS/CLI-Anything" target="_blank" rel="noopener">https://github.com/HKUDS/CLI-Anything</a></p>
                    <h4 class="dp-h">它是什么</h4>
                    <p>项目的核心想法是：今天的软件是给人用的，以后的用户会有很多是 Agent。与其让 Agent 截图、猜坐标去点界面，不如给软件生成一个结构化的命令行接口，让 Agent 直接通过终端调用软件的真实后端。README 的口号是"让所有软件都对 Agent 友好"。</p>
                    <h4 class="dp-h">两条使用路线</h4>
                    <p><strong>路线 A：直接用现成的命令行</strong></p>
                    <p>CLI-Hub 是社区维护的 Agent 命令行目录，用 pip 安装管理器，再按需安装各软件的命令行：</p>
                    <pre class="dp-pre"><code class="language-bash">pip install cli-anything-hub
                    cli-hub search video
                    cli-hub install gimp</code></pre>
                    <p>每个命令行都是独立的 pip 包，名字形如 <code>cli-anything-gimp</code>，都支持 <code>--json</code> 参数输出机器可读的结果。覆盖的领域包括图像编辑、3D 建模、视频制作、音频处理、办公工具等。</p>
                    <p><strong>路线 B：给自己的软件生成命令行</strong></p>
                    <p>在 Agent 里安装 CLI-Anything 的插件或 Skill，对着一个代码库运行 <code>/cli-anything</code>，它会按分阶段的流程生成一个完整的命令行工具。</p>
                    <h4 class="dp-h">支持的 Agent</h4>
                    <p>README 里点名的有 Claude Code、Cursor、Codex、Pi、OpenClaw、nanobot 等，只要 Agent 能执行 shell 命令就能用。</p>
                    <h4 class="dp-h">值得注意</h4>
                    <ul><li>需要 Python 3.10 或更高版本。</li><li>项目更新很快（README 里的新闻按日期滚动），目录里的 CLI 质量由社区贡献，使用前要自己试。</li><li>想贡献自己的 CLI，可以提交 PR，README 里有贡献指南和愿望清单入口。</li></ul>
                    <h4 class="dp-h">为什么适合你们</h4>
                    <ul><li>Python 和命令行基础好的同学可以直接参与社区贡献，写一个 CLI harness 是不错的实战项目。</li><li>可以借它理解 Agent 工具链里 CLI、MCP、Skill 各自扮演什么角色。</li></ul>
                    <p class="dp-note"><strong>资料完整度</strong>：读到了英文和德文 README 的片段、Hub 说明和一篇介绍文章，核心理念和安装方式比较清楚，但具体支持哪些软件请以 CLI-Hub 目录为准。</p>
                  </div>
                </details>
              </div>
            </li>
            <li class="repo-item" id="r-graphify-labs-graphify">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">G</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/Graphify-Labs.png&amp;w=80&amp;h=80&amp;fit=cover&amp;output=png&amp;maxage=7d" data-fallback="https://github.com/Graphify-Labs.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/Graphify-Labs/graphify" target="_blank" rel="noopener">Graphify-Labs/graphify</a>
                  <span class="repo-stars">★ 157.1k</span>
                </div>
                <p class="repo-desc">把代码库变成可查询的知识图谱</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 15.1k</span><span class="meta-item">Apache-2.0 / MIT</span><span class="meta-item">难度 · 中</span></div>
                <ul class="repo-topics"><li>读源码</li><li>AI 辅助开发</li></ul>
                <details class="repo-detail">
                  <summary><span class="detail-label">详细看看</span><span class="detail-hint">它是什么 · 怎么上手 · 要注意什么</span><span class="detail-caret" aria-hidden="true">▾</span></summary>
                  <div class="detail-body">
                    <p class="dp-meta">链接：<a href="https://github.com/Graphify-Labs/graphify" target="_blank" rel="noopener">https://github.com/Graphify-Labs/graphify</a> · 快照 Star：约 156.7k（2026-12-04 的页面存档）</p>
                    <h4 class="dp-h">它是什么</h4>
                    <p>一个能把整个代码库（连同文档、SQL 结构、配置、PDF）变成"可查询的知识图谱"的工具，以技能（skill）的形式装进 Claude Code、Cursor、Codex、Gemini CLI 等 AI 编程助手里。README 的说法是：在助手里输入 <code>/graphify .</code>，它就会把整个项目映射成一张图，之后你可以直接查询，不用再一个文件一个文件地 grep。</p>
                    <h4 class="dp-h">三个核心设计</h4>
                    <ul><li><strong>代码部分完全本地</strong>：用 tree-sitter 做语法树解析，结果确定、不用大模型、数据不会离开你的电脑，支持约 40 种语言。文档、PDF、图片、视频这类内容的语义提取才会用到你的助手模型或你配置的 API Key。</li><li><strong>每条连接都有解释</strong>：图里的边会标 <code>EXTRACTED</code>（源码里明确写着）或 <code>INFERRED</code>（由工具推断出来），你能分清哪些是直接读到的，哪些是推断的。</li><li><strong>不是向量库</strong>：没有 embedding，也没有向量数据库，是一张可以遍历的真正的图。</li></ul>
                    <h4 class="dp-h">输出和使用</h4>
                    <p>运行后会生成三个文件：<code>graph.html</code>（浏览器里点击、过滤、搜索）、<code>GRAPH_REPORT.md</code>（关键概念和意外的连接）、<code>graph.json</code>（完整的图，之后查询不用重读文件）。</p>
                    <p>常用命令：</p>
                    <pre class="dp-pre"><code class="language-text">/graphify .                              # 为当前目录建图
                    /graphify query &quot;what connects auth to the database?&quot;
                    /graphify path &quot;UserService&quot; &quot;DatabasePool&quot;
                    /graphify explain &quot;RateLimiter&quot;</code></pre>
                    <p>README 里举的使用场景：接手陌生项目时问"主要组件怎么连接"，改共享组件前追踪调用方和依赖，查 Bug 时看某个接口到存储层的路径。</p>
                    <h4 class="dp-h">快速上手</h4>
                    <p>需要 Python 3.11.5 到 3.14，推荐用 uv：</p>
                    <pre class="dp-pre"><code class="language-bash">uv tool install graphifyy      # 注意包名是两个 y
                    graphify install               # 默认给 Claude Code 装技能</code></pre>
                    <p>用别的助手，要指定平台，例如 Cursor 用 <code>graphify cursor install</code>，Codex 用 <code>graphify install --platform codex</code>（调用时用 <code>$graphify</code>）。README 称支持 20 多种助手。</p>
                    <h4 class="dp-h">值得注意</h4>
                    <ul><li><strong>包名是 <code>graphifyy</code>（两个 y）</strong>，README 特别提醒 PyPI 上其他名字带 graphify 的包和官方没有关系，别装错。</li><li>文档、PDF、图片会被发给你的 AI 助手做语义提取。如果有数据驻留的要求，README 建议用本地的 Ollama 后端，或者加 <code>--code-only</code> 只索引代码。</li><li>README 说没有遥测，但查询记录会默认写在本地的 <code>~/.cache/graphify-queries.log</code>，可以用环境变量关掉。</li><li>README 里有不少推广内容，指向他们的商业托管产品（持续运行、跨仓库、与 Sentry / Jira 联动等），开源 CLI 本身可以单独用。</li><li>基准测试数据是项目方自己跑的结果，参考就好。</li><li>许可证是 Apache-2.0 和 MIT 两种。</li></ul>
                    <h4 class="dp-h">为什么适合你们</h4>
                    <ul><li>读大型开源项目的源码时，能快速看清模块之间的关系，比光靠搜索效率高。</li><li>想理解"知识图谱""AST 解析""社区发现"这些概念，可以拿它的 ARCHITECTURE 文档当参考。</li><li>它比较新，更新很快，适合有一定基础、想读源码的同学，不一定要放进主推。</li></ul>
                    <p class="dp-note"><strong>资料完整度</strong>：读到了完整的 README，信息比较全，只是 README 很长，上面是挑重点转述的。</p>
                  </div>
                </details>
              </div>
            </li>
          </ul>
        </section>
        <section class="sub" data-sub="framework">
          <h3 class="sub-head">模型应用框架<span class="sub-count">1</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-langchain-ai-langchain">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">L</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/langchain-ai.png&amp;w=80&amp;h=80&amp;fit=cover&amp;output=png&amp;maxage=7d" data-fallback="https://github.com/langchain-ai.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/langchain-ai/langchain" target="_blank" rel="noopener">langchain-ai/langchain</a>
                  <span class="repo-stars">★ 150.4k</span>
                </div>
                <p class="repo-desc">连接模型与工具的 Python 应用框架</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 25.2k</span><span class="meta-item">MIT</span><span class="meta-item">难度 · 中</span></div>
                <ul class="repo-topics"><li>LLM 应用</li><li>Agent 项目</li></ul>
                <details class="repo-detail">
                  <summary><span class="detail-label">详细看看</span><span class="detail-hint">它是什么 · 怎么上手 · 要注意什么</span><span class="detail-caret" aria-hidden="true">▾</span></summary>
                  <div class="detail-body">
                    <p class="dp-meta">链接：<a href="https://github.com/langchain-ai/langchain" target="_blank" rel="noopener">https://github.com/langchain-ai/langchain</a> · README 来源：<a href="https://github.com/langchain-ai/langchain/blob/master/README.md" target="_blank" rel="noopener">官方 master 分支</a> · 读取日期：2026-12-05；README blob：<code>aeea8c38765f4a33c777e8755ac2f439132ffbb0</code> · Star 参考：约 150.4k（本次对话前序 GitHub API 核对值 150,404） · 近期维护证据：<a href="https://github.com/langchain-ai/langchain/releases/tag/langchain%3D%3D1.5.3.dev1" target="_blank" rel="noopener">langchain 1.5.3.dev1</a>，2026-12-04 UTC 发布；名称含 dev，属于开发版本，不能因 GitHub 的 prerelease 字段未标记就当作稳定版。</p>
                    <h4 class="dp-h">它是什么</h4>
                    <p>构建 Agent 和大模型应用的框架，通过统一接口连接模型、工具、检索器、向量存储等组件，减少切换提供方和拼接应用时的重复工作。这个仓库对应 Python 生态；JavaScript / TypeScript 版本是独立的 LangChain.js 仓库。</p>
                    <h4 class="dp-h">适合做什么</h4>
                    <ul><li>把模型与课程资料检索、外部工具或业务数据连接起来。</li><li>对比不同模型提供方，在统一接口上尝试应用原型。</li><li>随着需求增加，接入工作流编排、调试和评估工具。</li></ul>
                    <h4 class="dp-h">先分清生态组件</h4>
                    <table class="dp-table"><thead><tr><th>名称</th><th>README 中的定位</th></tr></thead><tbody><tr><td>LangChain</td><td>模型、工具与其他组件的应用框架</td></tr><tr><td>Deep Agents</td><td>基于 LangChain 的更高层 Agent 包，提供规划、文件系统等常用能力</td></tr><tr><td>LangGraph</td><td>更底层、可控的 Agent 工作流编排框架</td></tr><tr><td>LangSmith</td><td>评估、观测、调试及部署相关产品；不是安装 LangChain 就自动获得的免费模型服务</td></tr></tbody></table>
                    <h4 class="dp-h">快速上手</h4>
                    <p>在 Python 项目中安装核心包：</p>
                    <pre class="dp-pre"><code class="language-bash">uv add langchain</code></pre>
                    <p>README 用 <code>init_chat_model(...)</code> 初始化模型，再用 <code>invoke(...)</code> 调用。实际运行还要根据所选模型提供方安装对应集成包、配置凭据或本地服务；只安装核心包并不会得到免费的模型访问权限。请跟随 <a href="https://docs.langchain.com/oss/python/langchain/overview" target="_blank" rel="noopener">官方入门文档</a> 选择当前支持的具体配置，避免直接复制旧教程里的接口。</p>
                    <h4 class="dp-h">为什么适合学生</h4>
                    <p>适合已经会 Python、理解 API 调用，并准备做资料问答或工具型助手的同学。建议先做一个模型加一个工具的小项目，再引入检索或复杂编排。对于只需要一次简单模型调用的作业，可以先判断是否需要这个框架。</p>
                    <h4 class="dp-h">许可证与资料完整度</h4>
                    <p>README 标明 MIT 许可证；模型提供方和 LangSmith 等外部服务各有独立的使用条件。已完整读取官方 README；没有执行 API 调用、安装测试，也未逐个核查生态组件文档。</p>
                    <p>## 暂未收录</p>
                    <ul><li><strong>Stirling-Tools/Stirling-PDF</strong>：只在榜单的"提及"里见到，没拿到它的 README，想收录的话需要先补读。</li><li><strong>原始候选清单尚待补读的项目</strong>：Uptime Kuma、Coolify、RustDesk、Apache Airflow。它们没有计入本文 15 个已编写的条目；yt-dlp、Zed、LangChain 已补入第 13—15 节。</li><li><strong>Trendshift 榜单里的渗透测试类、游戏主机移植类、声称无限免费调用顶级模型的插件类仓库</strong>：涉及安全合规、版权或来源不明，不建议放进学生手册。</li></ul>
                    <p>## 收录前检查清单</p>
                    <ol><li>打开仓库首页，确认 Star 总数和最近一次提交或 Release 的日期。</li><li>查看 LICENSE，尤其是 Univer 这类有开源和商业之分的项目。</li><li>对照最新 README 检查安装命令，这类 AI 工具项目的命令变得很快。</li><li>涉及 API Key、Docker、服务器部署的项目，加上安全提示。</li></ol>
                  </div>
                </details>
              </div>
            </li>
          </ul>
        </section>
      </section>

      <section class="cat" data-cat="build">
        <h2 class="cat-head"><span class="cat-num">Ⅲ</span>动手做东西</h2>
        <p class="cat-note">看完就能上手做点东西出来：做网站、做表格、或者从零训练一个小模型。</p>

        <section class="sub" data-sub="front">
          <h3 class="sub-head">前端与图形<span class="sub-count">2</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-mrdoob-three.js">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">M</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/mrdoob.png&amp;w=80&amp;h=80&amp;fit=cover&amp;output=png&amp;maxage=7d" data-fallback="https://github.com/mrdoob.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/mrdoob/three.js" target="_blank" rel="noopener">mrdoob/three.js</a>
                  <span class="repo-stars">★ 120.3k</span>
                </div>
                <p class="repo-desc">网页 3D 库</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#f1e05a"></i>JavaScript</span><span class="meta-item">⑂ 37.2k</span><span class="meta-item">MIT</span><span class="meta-item">难度 · 中</span></div>
                <ul class="repo-topics"><li>前端</li><li>图形学入门</li></ul>
                <details class="repo-detail">
                  <summary><span class="detail-label">详细看看</span><span class="detail-hint">它是什么 · 怎么上手 · 要注意什么</span><span class="detail-caret" aria-hidden="true">▾</span></summary>
                  <div class="detail-body">
                    <p class="dp-meta">链接：<a href="https://github.com/mrdoob/three.js" target="_blank" rel="noopener">https://github.com/mrdoob/three.js</a> · 快照 Star：约 119.6k（2026-11-28 的页面存档）</p>
                    <h4 class="dp-h">它是什么</h4>
                    <p>一个 JavaScript 3D 库，目标是做一个好上手、体积小、跨浏览器、通用的 3D 库。README 说明当前的构建主要包含 WebGL 和 WebGPU 渲染器，SVG 和 CSS3D 渲染器作为附加组件提供。官网有大量示例、文档和手册。</p>
                    <h4 class="dp-h">最小用法</h4>
                    <p>README 里的示例大致是：创建场景和透视相机，做一个立方体（几何体加材质），把它加进场景，创建 WebGL 渲染器并挂到页面上，再在动画循环里让立方体不断旋转并渲染。通过 npm 安装 <code>three</code> 包后就能照着写。</p>
                    <h4 class="dp-h">使用时的注意点</h4>
                    <ul><li>仓库完整历史很大，README 提醒完整克隆约 2 GB，只想看代码的话用 <code>git clone --depth=1</code>。</li><li>默认分支是 <code>dev</code>。</li><li>官网的 Examples 目录是最好的学习材料，文档、手册、迁移指南都在上面。</li><li>MIT 许可证。</li></ul>
                    <h4 class="dp-h">为什么适合你们</h4>
                    <ul><li>做个人网站、课程展示，想要一点酷炫的 3D 效果，用它最省事。</li><li>学图形学基础（相机、光照、材质、渲染循环）时，它是很好的上手工具，数学课里学的向量和矩阵也能在这里用上。</li></ul>
                    <p class="dp-note"><strong>资料完整度</strong>：读到了 README 的主要内容，不长，信息比较全。</p>
                  </div>
                </details>
              </div>
            </li>
            <li class="repo-item" id="r-dream-num-univer">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">D</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/dream-num.png&amp;w=80&amp;h=80&amp;fit=cover&amp;output=png&amp;maxage=7d" data-fallback="https://github.com/dream-num.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/dream-num/univer" target="_blank" rel="noopener">dream-num/univer</a>
                  <span class="repo-stars">★ 32.5k</span>
                </div>
                <p class="repo-desc">可嵌入网页的表格、文档 Office SDK</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 2.9k</span><span class="meta-item">Apache-2.0</span><span class="meta-item">难度 · 中</span></div>
                <ul class="repo-topics"><li>前端</li><li>工程化</li></ul>
                <details class="repo-detail">
                  <summary><span class="detail-label">详细看看</span><span class="detail-hint">它是什么 · 怎么上手 · 要注意什么</span><span class="detail-caret" aria-hidden="true">▾</span></summary>
                  <div class="detail-body">
                    <p class="dp-meta">链接：<a href="https://github.com/dream-num/univer" target="_blank" rel="noopener">https://github.com/dream-num/univer</a></p>
                    <h4 class="dp-h">它是什么</h4>
                    <p>一个 Office SDK，用来在你自己的产品里嵌入表格、文档、幻灯片等办公功能。README 的新定位是"给 AI Agent 用的 Office 底座"：既服务人，也服务已有的 Agent，所有操作用你自己的数据和权限来跑。</p>
                    <p>产品线覆盖表格、文档、演示文稿、关系型数据表、画布和 PDF，不过 PDF 部分标注为"即将推出"，开源仓库主要提供的是表格和文档。</p>
                    <h4 class="dp-h">整体结构</h4>
                    <p>README 把 Univer Office SDK 分成三部分：</p>
                    <ul><li><strong>Web SDK</strong>：基础层，包含内容模型、编辑、渲染、公式计算，以及面向应用的 Facade API。可以组合插件做成嵌入式编辑器，也可以不带界面做无头处理。</li><li><strong>Server SDK</strong>：后端服务，负责实时协作、编辑历史、Office 文件导入导出。</li><li><strong>AI SDK</strong>：把 Office 能力接到现有 Agent 和工作流上，提供内容工具、执行和审阅集成。</li></ul>
                    <p><strong>这个仓库提供的是 Web SDK 的核心架构和开源的表格、文档部分。</strong> 更完整的功能和商业能力请看官方的功能对比页面。</p>
                    <h4 class="dp-h">技术特点</h4>
                    <ul><li>插件化架构，渲染基于 Canvas，有自己的公式引擎。</li><li>同一套 Facade API 在浏览器和 Node.js 里都能用。</li><li>包拆得很细，例如 <code>core</code>、<code>engine-render</code>、<code>sheets</code>、<code>sheets-formula</code>、<code>docs</code>、<code>design</code>（基于 React 的组件库）、<code>rpc</code>、<code>network</code> 等。</li><li>文档里提供"预设模式"（presets）和"插件模式"两种接入方式，前者适合快速上手，后者适合需要精细控制依赖的项目。</li></ul>
                    <h4 class="dp-h">周边项目</h4>
                    <p>README 列了几个基于它做的开源项目，比如 Univer Workspace（人和 AI 共同编辑的办公空间，可以自托管）、Univer CLI（给 Agent 用的本地命令行工作区），以及面向 DeepSeek Harness、WorkBuddy、OpenClaw 的插件。每个项目有各自的安装说明和 SDK 授权要求。</p>
                    <h4 class="dp-h">值得注意</h4>
                    <ul><li><strong>有开源和商业之分</strong>。不是所有功能都免费，README 明确说演示里包含商业功能，需要看 Scope and licensing 一节再决定能不能用在你的项目里。</li><li>各个 <code>@univerjs/*</code> 包要保持同一个发布版本，混用版本容易出问题。</li></ul>
                    <h4 class="dp-h">为什么适合你们</h4>
                    <ul><li>想深入学前端工程，可以拿它当"大型 TypeScript 项目"的样本，看插件系统、依赖注入、命令与撤销机制怎么设计。</li><li>做课程项目或个人网站时，想嵌一个在线表格，这个比自己写省事得多。</li></ul>
                    <p class="dp-note"><strong>资料完整度</strong>：读到了 README 的简介、结构说明和部分包列表，信息比较够用。</p>
                  </div>
                </details>
              </div>
            </li>
          </ul>
        </section>
        <section class="sub" data-sub="train">
          <h3 class="sub-head">从零训练模型<span class="sub-count">1</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-jingyaogong-minimind">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">J</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/jingyaogong.png&amp;w=80&amp;h=80&amp;fit=cover&amp;output=png&amp;maxage=7d" data-fallback="https://github.com/jingyaogong.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/jingyaogong/minimind" target="_blank" rel="noopener">jingyaogong/minimind</a>
                  <span class="repo-stars">★ 75.6k</span>
                </div>
                <p class="repo-desc">从零训练 6400 万参数的小语言模型</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 10.1k</span><span class="meta-item">Apache-2.0</span><span class="meta-item">难度 · 中</span></div>
                <ul class="repo-topics"><li>机器学习</li><li>大模型原理</li></ul>
                <details class="repo-detail">
                  <summary><span class="detail-label">详细看看</span><span class="detail-hint">它是什么 · 怎么上手 · 要注意什么</span><span class="detail-caret" aria-hidden="true">▾</span></summary>
                  <div class="detail-body">
                    <p class="dp-meta">链接：<a href="https://github.com/jingyaogong/minimind" target="_blank" rel="noopener">https://github.com/jingyaogong/minimind</a></p>
                    <h4 class="dp-h">它是什么</h4>
                    <p>一个教学向的开源项目，目标是用很低的成本，从零训练出约 6400 万参数的超小语言模型。README 的说法是：大约 3 元人民币的 GPU 租金、2 小时训练时间。这里的"2 小时"指的是在单张 NVIDIA 3090 上跑 SFT 阶段 1 个 epoch 的实测时间，不是整个项目都只要 2 小时。</p>
                    <p>作者的出发点是：<code>transformers</code>、<code>trl</code>、<code>peft</code> 这类框架几行代码就能完成训练，但也把底层细节藏起来了。所以 MiniMind 的核心算法都用原生 PyTorch 自己实现。</p>
                    <h4 class="dp-h">覆盖的内容</h4>
                    <ul><li>模型结构：Decoder-Only Transformer，含 Dense 和 MoE 两种版本，设计上对齐 Qwen3 生态，方便转成 <code>transformers</code>、<code>llama.cpp</code>、<code>ollama</code>、<code>vllm</code> 格式。</li><li>训练流程：预训练、SFT、LoRA、DPO（RLHF）、PPO / GRPO / CISPO（RLAIF）、工具调用、Agentic RL、自适应思考、模型蒸馏。</li><li>数据：各阶段的数据集都已开源，不需要自己清洗大规模数据。</li><li>工程：支持单机单卡和多卡（DDP、DeepSpeed）、断点续训、SwanLab / wandb 可视化、YaRN 长上下文外推。</li><li>应用：自带兼容 OpenAI 接口的服务脚本，以及 Streamlit 聊天网页。</li><li>扩展：视觉版 MiniMind-V、多模态版 MiniMind-O，还有扩散语言模型和线性注意力的实验分支。</li></ul>
                    <h4 class="dp-h">当前主力模型</h4>
                    <table class="dp-table"><thead><tr><th>模型</th><th>参数量</th><th>发布日期</th></tr></thead><tbody><tr><td>minimind-3</td><td>64M</td><td>2026.04.01</td></tr><tr><td>minimind-3-moe</td><td>198M（激活约 64M）</td><td>2026.04.01</td></tr></tbody></table>
                    <p>minimind-3 的结构是 8 层、隐藏维度 768、词表 6400。</p>
                    <h4 class="dp-h">快速上手</h4>
                    <pre class="dp-pre"><code class="language-bash">git clone --depth 1 https://github.com/jingyaogong/minimind
                    cd minimind &amp;&amp; pip install -r requirements.txt</code></pre>
                    <p>只想先玩一下，可以下载已训练好的模型直接对话：</p>
                    <pre class="dp-pre"><code class="language-bash">git clone https://huggingface.co/jingyaogong/minimind-3
                    python eval_llm.py --load_from ./minimind-3</code></pre>
                    <p>想自己训练，最低配置的数据组合是 <code>pretrain_t2t_mini.jsonl</code> 加 <code>sft_t2t_mini.jsonl</code>，依次运行：</p>
                    <pre class="dp-pre"><code class="language-bash">cd trainer
                    python train_pretrain.py
                    python train_full_sft.py</code></pre>
                    <p>README 估算：在单张 3090 上，minimind-3 用 mini 数据跑完这两步约 2.3 小时，费用约 3 元。</p>
                    <h4 class="dp-h">值得注意</h4>
                    <ul><li>训练需要 NVIDIA GPU，README 的参考环境是 8 张 3090，但 mini 数据单卡就能跑。没有显卡的话，可以先只做推理，或者租云 GPU。</li><li>6400 万参数的模型能力很有限。README 自己的对比里就有明显的事实错误和胡编乱造，把它当"学习原理的玩具"，别当聊天助手。</li><li>工具调用和显式思考同时开启时，模型通常不能稳定输出思考过程，README 里也明确提到了这一点。</li><li>README 的赞助区有商业推广链接，不影响使用，知道一下就行。</li></ul>
                    <h4 class="dp-h">为什么适合你们</h4>
                    <ul><li>有中文 README，数学公式和训练流程讲得很细，适合配合机器学习课程一起看。</li><li>你想弄懂"大模型到底是怎么训练出来的"，这个项目比直接调 API 更能讲清楚。</li><li>可以顺着 DPO、PPO、GRPO 的公式推导，把强化学习在大模型里的用法学一遍。</li></ul>
                    <p class="dp-note"><strong>资料完整度</strong>：读到了英文 README 的大部分内容，信息比较完整。</p>
                  </div>
                </details>
              </div>
            </li>
          </ul>
        </section>
      </section>

      <section class="cat" data-cat="ship">
        <h2 class="cat-head"><span class="cat-num">Ⅳ</span>团队与交付</h2>
        <p class="cat-note">门槛最高的一组，适合做过小组项目、开始关心“怎么把东西交付出去”的同学。</p>

        <section class="sub" data-sub="delivery">
          <h3 class="sub-head">自托管交付流程<span class="sub-count">1</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-tencent-loopforge">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">T</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/Tencent.png&amp;w=80&amp;h=80&amp;fit=cover&amp;output=png&amp;maxage=7d" data-fallback="https://github.com/Tencent.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/Tencent/LoopForge" target="_blank" rel="noopener">Tencent/LoopForge</a>
                  <span class="repo-stars">★ 6.4k</span>
                </div>
                <p class="repo-desc">自托管的 AI 软件交付工作流</p>
                <div class="repo-meta"><span class="meta-item">⑂ 898</span><span class="meta-item">MIT</span><span class="meta-item">难度 · 高</span></div>
                <ul class="repo-topics"><li>团队协作</li><li>DevOps</li></ul>
                <details class="repo-detail">
                  <summary><span class="detail-label">详细看看</span><span class="detail-hint">它是什么 · 怎么上手 · 要注意什么</span><span class="detail-caret" aria-hidden="true">▾</span></summary>
                  <div class="detail-body">
                    <p class="dp-meta">链接：<a href="https://github.com/Tencent/LoopForge" target="_blank" rel="noopener">https://github.com/Tencent/LoopForge</a></p>
                    <h4 class="dp-h">它是什么</h4>
                    <p>腾讯开源、MIT 许可的自托管平台，用来把编程 Agent 组织成可重复的软件交付流程。它不取代 Claude Code、Codex 这些工具，而是在它们外面加一层：聊天入口、Docker 沙箱、固定流程（SOP）、脚本校验和人工审批。</p>
                    <h4 class="dp-h">两种工作方式</h4>
                    <table class="dp-table"><thead><tr><th></th><th>聊天模式</th><th>SOP 模式</th></tr></thead><tbody><tr><td>适合</td><td>探索、快速修复、和 Agent 来回迭代</td><td>有固定阶段和签字环节的重复交付</td></tr><tr><td>运行方式</td><td>Main Bot 按需开一个带仓库的 Docker 沙箱，并调用项目角色作为子 Agent</td><td>引擎按顺序运行 Agent、脚本、人工审批和子流程节点</td></tr></tbody></table>
                    <h4 class="dp-h">主要特点</h4>
                    <ul><li>支持十种编程 Agent 命令行作为执行器，包括 CodeBuddy、Codex、Claude Code、OpenCode、Cursor CLI、Antigravity、Kimi Code、Pi 等。</li><li>内置四种 SOP：后端交付、前端交付、产品方案、缺陷修复。</li><li>运行过程可以暂停、重试失败步骤、从任意节点重跑，或者从聊天里接管。</li><li>每个变更都能追溯到最初的需求，并统计 Token 和成本。</li><li>有 OpenAPI 描述的 HTTP 接口和 MCP 接口。</li><li>自带一个只含脚本和人工审批的演示 SOP，不需要任何 API Key 就能体验；真正让 Agent 干活则需要所选执行器的凭据。</li></ul>
                    <h4 class="dp-h">怎么部署</h4>
                    <p>需要 Git、curl、Python 3 以及带 Compose 的 Docker：</p>
                    <pre class="dp-pre"><code class="language-bash">git clone https://github.com/Tencent/LoopForge.git
                    cd LoopForge
                    ./start.sh</code></pre>
                    <p>脚本会拉取 <code>compose.yaml</code> 里固定版本的镜像，GitHub Release 里记录了镜像摘要，可以用来校验。网络慢的话，README 提到可以设置镜像仓库地址来加速。</p>
                    <h4 class="dp-h">值得注意（安全）</h4>
                    <ul><li>新安装的实例默认监听所有网络接口、开放注册，登录用户可以读取实例里的项目数据。README 明确说明新安装面向可信团队，<strong>暴露到公网前一定要先读账号与访问模型的说明</strong>。</li><li>它依赖 Docker 和较多系统权限，不建议在没有隔离的个人电脑上随便试。</li><li>版本更新较快（我搜到的最新 Release 是 v0.4.1），升级前要先读 CHANGELOG。</li></ul>
                    <h4 class="dp-h">为什么适合你们</h4>
                    <ul><li>做软件工程课的小组项目时，可以参考它怎么把"需求、开发、测试、审批、交付"串成流程。</li><li>对 DevOps、Docker、CI 流程感兴趣的同学，可以拿它当一个完整的实战案例来读。</li><li>门槛偏高，建议放在"进阶 / 兴趣"分类，不要放主推。</li></ul>
                    <p class="dp-note"><strong>资料完整度</strong>：读到了 README 的简介、对比表和部署部分，加上第三方介绍文章，比较完整。</p>
                  </div>
                </details>
              </div>
            </li>
          </ul>
        </section>
      </section>

    </main>
  </div>
</div>

## 数据说明

整理日期：2026-12-05。卡片上的星数、许可证、语言为 2026-12-05 统一抓取的一次快照，不是实时值；正文里各条自带的 Star 快照写于写作当时。

- 内容来自各仓库 README 及其镜像页面，用转述的方式写，没有大段照搬。
- 候选仓库来自 Trendshift 周榜（带 “New 2026” 标记的新项目）和长期活跃的热门项目。
- 所有仓库收录前，都请到仓库首页看一眼 Releases 和提交记录。
- 部分 README 只读到了片段（见各条末尾的“资料完整度”），引用前建议对照原文。
- 已对照[优质 GitHub 仓库](repositories.md)按完整仓库地址去重，本页 15 条均未重复收录。

## 暂未收录

- **Stirling-Tools/Stirling-PDF**：只在榜单的"提及"里见到，没拿到它的 README，想收录的话需要先补读。
- **原始候选清单尚待补读的项目**：Uptime Kuma、Coolify、RustDesk、Apache Airflow。它们没有计入本文 15 个已编写的条目；yt-dlp、Zed、LangChain 已补入第 13—15 节。
- **Trendshift 榜单里的渗透测试类、游戏主机移植类、声称无限免费调用顶级模型的插件类仓库**：涉及安全合规、版权或来源不明，不建议放进学生手册。

## 收录前检查清单

1. 打开仓库首页，确认 Star 总数和最近一次提交或 Release 的日期。
2. 查看 LICENSE，尤其是 Univer 这类有开源和商业之分的项目。
3. 对照最新 README 检查安装命令，这类 AI 工具项目的命令变得很快。
4. 涉及 API Key、Docker、服务器部署的项目，加上安全提示。
