# 优质 GitHub 仓库介绍

> GitHub 上的仓库太多了，这些是我们挑过的：对实际问题有帮助，作者还在维护。不合用的也正常，觉得哪里不对可以提，我们会跟着改。

<p class="repo-guide">不知道怎么挑？按 Ⅰ 装好工具 → Ⅱ 打好基础 → Ⅲ 用上 AI → Ⅳ 做点作品 的顺序走一遍，够用一整个学期；Ⅴ 留给做完作品之后的部署与进阶。想看最近才冒出来的项目，走这边：<a href="repositories-fresh.md">新鲜 GitHub 仓库</a>。</p>

<div class="repos-page">
  <div class="repos-search">
    <div class="search-box" id="searchBox">
            <span class="search-icon" aria-hidden="true">⌕</span>
            <input id="searchInput" type="search" placeholder="搜索仓库…" autocomplete="off" spellcheck="false" aria-label="搜索仓库">
            <span class="search-count" id="searchCount"></span>
            <button type="button" id="searchClear" aria-label="清空搜索">✕</button>
          </div>
  </div>
<div class="app">

    <aside class="region region-sidebar">


      <nav class="side-nav" id="sideNav" aria-label="仓库分类">
        <!-- 顶层 1：最近收录 -->
        <div class="side-block" id="recentBlock">
          <button type="button" class="side-head" id="recentToggle" aria-expanded="true" aria-controls="recentBody">
            <span class="head-title">最近收录</span>
            <span class="caret">▾</span>
          </button>
          <div class="block-body" id="recentBody">
            <ul class="recent-list">
              <li><a class="recent-item" href="#r-k-dense-ai-scientific-agent-skills" data-jump>K-Dense-AI/scientific-agent-skills</a></li>
              <li><a class="recent-item" href="#r-thu-maic-openmaic" data-jump>THU-MAIC/OpenMAIC</a></li>
              <li><a class="recent-item" href="#r-ccch1mneyyy-dsh-go" data-jump>ccch1mneyyy/dsh-Go</a></li>
              <li><a class="recent-item" href="#r-paperclipai-paperclip" data-jump>paperclipai/paperclip</a></li>
              <li><a class="recent-item" href="#r-vectorize-io-hindsight" data-jump>vectorize-io/hindsight</a></li>
            </ul>
          </div>
        </div>

        <!-- 顶层 2：全部（罗马数字分类是它的子目录） -->
        <div class="side-block" id="allBlock">
          <button type="button" class="side-head" id="allToggle" aria-expanded="true" aria-controls="allBody">
            <span class="head-title">全部</span>
            <span class="reset-count" id="resetCount">110 个仓库</span>
            <span class="caret">▾</span>
          </button>
          <div class="block-body all-body" id="allBody">
        <!-- Ⅰ 装好工具 -->
        <div class="side-group" data-cat="tools">
          <button type="button" class="cat-toggle" data-cat="tools" aria-expanded="true">
            <span class="cat-num">Ⅰ</span>
            <span class="cat-name">装好工具</span>
            <span class="caret">▾</span>
          </button>
          <ul class="sub-list">
            <li><button type="button" class="sub-item" data-sub="editor">编辑器与命令行<span class="sub-n">2</span></button></li>
            <li><button type="button" class="sub-item" data-sub="devkit">装机必备工具<span class="sub-n">5</span></button></li>
            <li><button type="button" class="sub-item" data-sub="desktop">Windows 更好用<span class="sub-n">4</span></button></li>
          </ul>
        </div>

        <!-- Ⅱ 打好基础 -->
        <div class="side-group" data-cat="foundation">
          <button type="button" class="cat-toggle" data-cat="foundation" aria-expanded="true">
            <span class="cat-num">Ⅱ</span>
            <span class="cat-name">打好基础</span>
            <span class="caret">▾</span>
          </button>
          <ul class="sub-list">
            <li><button type="button" class="sub-item" data-sub="algo">刷题与算法<span class="sub-n">4</span></button></li>
            <li><button type="button" class="sub-item" data-sub="system">计算机系统<span class="sub-n">3</span></button></li>
            <li><button type="button" class="sub-item" data-sub="lang">吃透一门语言<span class="sub-n">6</span></button></li>
          </ul>
        </div>

        <!-- Ⅲ 用上 AI -->
        <div class="side-group" data-cat="ai">
          <button type="button" class="cat-toggle" data-cat="ai" aria-expanded="true">
            <span class="cat-num">Ⅲ</span>
            <span class="cat-name">用上 AI</span>
            <span class="caret">▾</span>
          </button>
          <ul class="sub-list">
            <li><button type="button" class="sub-item" data-sub="infer">本地跑模型<span class="sub-n">10</span></button></li>
            <li><button type="button" class="sub-item" data-sub="agent">AI 助手与 Agent<span class="sub-n">22</span></button></li>
            <li><button type="button" class="sub-item" data-sub="skills">给 AI 装技能<span class="sub-n">11</span></button></li>
            <li><button type="button" class="sub-item" data-sub="media">画图、配音与视频<span class="sub-n">11</span></button></li>
            <li><button type="button" class="sub-item" data-sub="rag">让 AI 读懂你的资料<span class="sub-n">7</span></button></li>
          </ul>
        </div>

        <!-- Ⅳ 做点作品 -->
        <div class="side-group" data-cat="build">
          <button type="button" class="cat-toggle" data-cat="build" aria-expanded="true">
            <span class="cat-num">Ⅳ</span>
            <span class="cat-name">做点作品</span>
            <span class="caret">▾</span>
          </button>
          <ul class="sub-list">
            <li><button type="button" class="sub-item" data-sub="web">做网站<span class="sub-n">9</span></button></li>
            <li><button type="button" class="sub-item" data-sub="data">数据库与后端<span class="sub-n">2</span></button></li>
            <li><button type="button" class="sub-item" data-sub="wheels">照着重写一个<span class="sub-n">1</span></button></li>
          </ul>
        </div>

        <!-- Ⅴ 上线与进阶 -->
        <div class="side-group" data-cat="ship">
          <button type="button" class="cat-toggle" data-cat="ship" aria-expanded="true">
            <span class="cat-num">Ⅴ</span>
            <span class="cat-name">上线与进阶</span>
            <span class="caret">▾</span>
          </button>
          <ul class="sub-list">
            <li><button type="button" class="sub-item" data-sub="ops">部署上线<span class="sub-n">1</span></button></li>
            <li><button type="button" class="sub-item" data-sub="selfhost">自己搭服务<span class="sub-n">5</span></button></li>
            <li><button type="button" class="sub-item" data-sub="interview">面试准备<span class="sub-n">2</span></button></li>
            <li><button type="button" class="sub-item" data-sub="roadmap">继续自学<span class="sub-n">3</span></button></li>
          </ul>
        </div>
          </div>
        </div>
              <div class="side-group" data-cat="life">
          <button type="button" class="cat-toggle" data-cat="life" aria-expanded="true">
            <span class="cat-num">Ⅵ</span>
            <span class="cat-name">生活小妙招</span>
            <span class="caret">▾</span>
          </button>
          <ul class="sub-list">
            <li><button type="button" class="sub-item" data-sub="life">生活与常识<span class="sub-n">2</span></button></li>
          </ul>
        </div>
</nav>
    </aside>

    <main class="region region-main" id="repos-main">
      <div class="no-result" id="noResult" hidden>没有匹配的仓库，换个关键词试试。</div>

      <!-- ========== Ⅰ 装好工具 ========== -->
      <section class="cat" data-cat="tools">
        <h2 class="cat-head"><span class="cat-num">Ⅰ</span>装好工具</h2>
        <p class="cat-note">刚到手的电脑先别急着写代码：把编辑器和命令行装顺手，后面每一步都省事。</p>

<section class="sub" data-sub="editor">
          <h3 class="sub-head">编辑器与命令行<span class="sub-count">2</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-microsoft-vscode">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">M</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/microsoft.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/microsoft.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/microsoft/vscode" target="_blank" rel="noopener">microsoft/vscode</a>
                  <span class="repo-stars">★ 194.3k</span>
                </div>
                <p class="repo-desc">VS Code 源码仓库（Code - OSS）。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 45.3k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://code.visualstudio.com" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>editor</li><li>electron</li><li>microsoft</li><li>typescript</li><li>visual-studio-code</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-microsoft-terminal">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">M</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/microsoft.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/microsoft.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/microsoft/terminal" target="_blank" rel="noopener">microsoft/terminal</a>
                  <span class="repo-stars">★ 105.2k</span>
                </div>
                <p class="repo-desc">多标签、分屏、GPU 渲染的现代终端。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#f34b7d"></i>C++</span><span class="meta-item">⑂ 9.7k</span><span class="meta-item">MIT License</span></div>
                <ul class="repo-topics"><li>cmd</li><li>command-line</li><li>console</li><li>contributions-welcome</li><li>good-first-issue</li></ul>
              </div>
            </li>
          </ul>
        </section>
        <section class="sub" data-sub="devkit">
          <h3 class="sub-head">装机必备工具<span class="sub-count">5</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-devtoys-app-devtoys">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">D</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/DevToys-app.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/DevToys-app.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/DevToys-app/DevToys" target="_blank" rel="noopener">DevToys-app/DevToys</a>
                  <span class="repo-stars">★ 32.1k</span>
                </div>
                <p class="repo-desc">开发者转换、格式化、正则与哈希工具箱。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#178600"></i>C#</span><span class="meta-item">⑂ 1.8k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://devtoys.app/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>blazor</li><li>cross-platform</li><li>csharp</li><li>desktop</li><li>desktop-app</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-usebruno-bruno">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">U</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/usebruno.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/usebruno.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/usebruno/bruno" target="_blank" rel="noopener">usebruno/bruno</a>
                  <span class="repo-stars">★ 47.8k</span>
                </div>
                <p class="repo-desc">离线、Git 友好的 API 客户端。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#f1e05a"></i>JavaScript</span><span class="meta-item">⑂ 3k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://www.usebruno.com/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>api-client</li><li>api-testing</li><li>automation</li><li>developer-tools</li><li>git</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-n8n-io-n8n">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">N</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/n8n-io.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/n8n-io.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/n8n-io/n8n" target="_blank" rel="noopener">n8n-io/n8n</a>
                  <span class="repo-stars">★ 208.5k</span>
                </div>
                <p class="repo-desc">可视化工作流自动化平台，可写 JS/Python 节点，支持自托管。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 61.2k</span><a class="meta-home" href="https://n8n.io" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai</li><li>apis</li><li>automation</li><li>cli</li><li>data-flow</li></ul>
              </div>
            </li>
                      <li class="repo-item" id="r-liseami-ccbaga">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">L</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/liseami.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/liseami.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/liseami/CCBaga" target="_blank" rel="noopener">liseami/CCBaga</a>
                  <span class="repo-stars">★ 3.8k</span>
                </div>
                <p class="repo-desc">跨平台桌面工具箱（Rust + Tauri）：管理 Claude 身份、隔离浏览器指纹、调系统设置和网络配置。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#dea584"></i>Rust</span><span class="meta-item">⑂ 388</span><span class="meta-item">MIT License</span></div>
                <ul class="repo-topics"><li>tauri</li><li>rust</li><li>toolkit</li><li>desktop</li><li>privacy</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-nationalsecurityagency-ghidra">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">N</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/NationalSecurityAgency.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/NationalSecurityAgency.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/NationalSecurityAgency/ghidra" target="_blank" rel="noopener">NationalSecurityAgency/ghidra</a>
                  <span class="repo-stars">★ 101.2k</span>
                </div>
                <p class="repo-desc">NSA 开源的逆向工程框架：反汇编、反编译、脚本化分析二进制文件，安全研究和恶意样本分析常用。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#b07219"></i>Java</span><span class="meta-item">⑂ 11.5k</span><span class="meta-item">Apache-2.0</span></div>
                <ul class="repo-topics"><li>reverse-engineering</li><li>disassembler</li><li>security</li><li>binary</li><li>java</li></ul>
              </div>
            </li>
</ul>
        </section>
        <section class="sub" data-sub="desktop">
          <h3 class="sub-head">Windows 更好用<span class="sub-count">4</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-microsoft-powertoys">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">M</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/microsoft.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/microsoft.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/microsoft/PowerToys" target="_blank" rel="noopener">microsoft/PowerToys</a>
                  <span class="repo-stars">★ 139.9k</span>
                </div>
                <p class="repo-desc">微软 Windows 效率工具集，含窗口布局、批量重命名等。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#555555"></i>C</span><span class="meta-item">⑂ 8.6k</span><span class="meta-item">MIT License</span></div>
                <ul class="repo-topics"><li>advanced-paste</li><li>color-picker</li><li>command-palette</li><li>desktop</li><li>fancyzones</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-flow-launcher-flow-launcher">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">F</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/Flow-Launcher.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/Flow-Launcher.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/Flow-Launcher/Flow.Launcher" target="_blank" rel="noopener">Flow-Launcher/Flow.Launcher</a>
                  <span class="repo-stars">★ 15.9k</span>
                </div>
                <p class="repo-desc">快速启动与文件搜索工具。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#178600"></i>C#</span><span class="meta-item">⑂ 663</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://flowlauncher.com" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>alfred</li><li>application-launcher</li><li>desktop</li><li>finder</li><li>flow-launcher</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-sharex-sharex">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">S</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/ShareX.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/ShareX.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/ShareX/ShareX" target="_blank" rel="noopener">ShareX/ShareX</a>
                  <span class="repo-stars">★ 40.4k</span>
                </div>
                <p class="repo-desc">截图、录屏、OCR 与上传一体化。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#178600"></i>C#</span><span class="meta-item">⑂ 4k</span><span class="meta-item">GNU General Public License v3.0</span><a class="meta-home" href="https://getsharex.com" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>avalonia</li><li>capture</li><li>color-picker</li><li>csharp</li><li>dropbox</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-keepassxreboot-keepassxc">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">K</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/keepassxreboot.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/keepassxreboot.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/keepassxreboot/keepassxc" target="_blank" rel="noopener">keepassxreboot/keepassxc</a>
                  <span class="repo-stars">★ 29.5k</span>
                </div>
                <p class="repo-desc">离线密码管理器，支持浏览器插件与 TOTP。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#f34b7d"></i>C++</span><span class="meta-item">⑂ 2k</span><a class="meta-home" href="https://keepassxc.org/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>cross-platform</li><li>hacktoberfest</li><li>keepass</li><li>keepassxc</li><li>linux</li></ul>
              </div>
            </li>
          </ul>
        </section>

      
      </section>

      <!-- ========== Ⅱ 打好基础 ========== -->
      <section class="cat" data-cat="foundation">
        <h2 class="cat-head"><span class="cat-num">Ⅱ</span>打好基础</h2>
        <p class="cat-note">课内要考、面试要问的硬功夫：刷题、看懂计算机怎么跑、把一门语言吃透。</p>

<section class="sub" data-sub="algo">
          <h3 class="sub-head">刷题与算法<span class="sub-count">4</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-krahets-hello-algo">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">K</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/krahets.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/krahets.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/krahets/hello-algo" target="_blank" rel="noopener">krahets/hello-algo</a>
                  <span class="repo-stars">★ 131.1k</span>
                </div>
                <p class="repo-desc">动画图解数据结构与算法，多语言代码。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#b07219"></i>Java</span><span class="meta-item">⑂ 15.5k</span><a class="meta-home" href="https://www.hello-algo.com" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>algo</li><li>algorithm</li><li>algorithms</li><li>book</li><li>data-structure</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-labuladong-fucking-algorithm">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">L</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/labuladong.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/labuladong.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/labuladong/fucking-algorithm" target="_blank" rel="noopener">labuladong/fucking-algorithm</a>
                  <span class="repo-stars">★ 136k</span>
                </div>
                <p class="repo-desc">算法套路模板，把刷题框架讲清楚，中文。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#083fa1"></i>Markdown</span><span class="meta-item">⑂ 23.5k</span><a class="meta-home" href="https://labuladong.online/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>algorithms</li><li>computer-science</li><li>data-structures</li><li>dynamic-programming</li><li>interview-questions</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-youngyangyang04-leetcode-master">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">Y</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/youngyangyang04.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/youngyangyang04.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/youngyangyang04/leetcode-master" target="_blank" rel="noopener">youngyangyang04/leetcode-master</a>
                  <span class="repo-stars">★ 62.7k</span>
                </div>
                <p class="repo-desc">代码随想录：题解 + 刷题顺序，常见题型全覆盖。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#89e051"></i>Shell</span><span class="meta-item">⑂ 12.3k</span></div>
                <ul class="repo-topics"><li>algorithm</li><li>cpp</li><li>go</li><li>interview</li><li>java</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-thealgorithms-python">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">T</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/TheAlgorithms.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/TheAlgorithms.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/TheAlgorithms/Python" target="_blank" rel="noopener">TheAlgorithms/Python</a>
                  <span class="repo-stars">★ 225.5k</span>
                </div>
                <p class="repo-desc">用 Python 实现常见算法与数据结构，适合对照源码学习。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 51.2k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://thealgorithms.github.io/Python/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>algorithm</li><li>algorithm-competitions</li><li>algorithms-implemented</li><li>algos</li><li>community-driven</li></ul>
              </div>
            </li>
          </ul>
        </section>
        <section class="sub" data-sub="system">
          <h3 class="sub-head">计算机系统<span class="sub-count">3</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-mit-pdos-xv6-riscv">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">M</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/mit-pdos.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/mit-pdos.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/mit-pdos/xv6-riscv" target="_blank" rel="noopener">mit-pdos/xv6-riscv</a>
                  <span class="repo-stars">★ 10.7k</span>
                </div>
                <p class="repo-desc">MIT 操作系统课内核，动手改系统调用、页表、锁和文件系统。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#555555"></i>C</span><span class="meta-item">⑂ 4.5k</span><a class="meta-home" href="https://pdos.csail.mit.edu/6.1810" target="_blank" rel="noopener">官网</a></div>
              </div>
            </li>
            <li class="repo-item" id="r-cmu-db-bustub">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">C</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/cmu-db.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/cmu-db.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/cmu-db/bustub" target="_blank" rel="noopener">cmu-db/bustub</a>
                  <span class="repo-stars">★ 5.1k</span>
                </div>
                <p class="repo-desc">CMU 数据库内核实验：Buffer Pool、B+ 树、查询执行与并发控制。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#f34b7d"></i>C++</span><span class="meta-item">⑂ 2.1k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://15445.courses.cs.cmu.edu" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>database</li><li>dbms</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-cfenollosa-os-tutorial">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">C</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/cfenollosa.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/cfenollosa.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/cfenollosa/os-tutorial" target="_blank" rel="noopener">cfenollosa/os-tutorial</a>
                  <span class="repo-stars">★ 30.8k</span>
                </div>
                <p class="repo-desc">从 bootloader 写到用户态，一章一个可运行目标。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#555555"></i>C</span><span class="meta-item">⑂ 3.6k</span><span class="meta-item">BSD 3-Clause</span></div>
              </div>
            </li>
          </ul>
        </section>
        <section class="sub" data-sub="lang">
          <h3 class="sub-head">吃透一门语言<span class="sub-count">6</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-rust-lang-rustlings">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">R</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/rust-lang.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/rust-lang.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/rust-lang/rustlings" target="_blank" rel="noopener">rust-lang/rustlings</a>
                  <span class="repo-stars">★ 64.5k</span>
                </div>
                <p class="repo-desc">80+ 道小练习，改到编译通过为止。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#dea584"></i>Rust</span><span class="meta-item">⑂ 11.3k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://rustlings.rust-lang.org" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>beginner-friendly</li><li>exercises</li><li>rust</li><li>rustlings</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-type-challenges-type-challenges">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">T</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/type-challenges.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/type-challenges.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/type-challenges/type-challenges" target="_blank" rel="noopener">type-challenges/type-challenges</a>
                  <span class="repo-stars">★ 48.5k</span>
                </div>
                <p class="repo-desc">TypeScript 类型体操，从 easy 刷到 extreme。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 5.3k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://tsch.js.org/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>challenges</li><li>type</li><li>type-system</li><li>typescript</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-exercism-exercism">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">E</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/exercism.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/exercism.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/exercism/exercism" target="_blank" rel="noopener">exercism/exercism</a>
                  <span class="repo-stars">★ 7.6k</span>
                </div>
                <p class="repo-desc">70+ 语言练习题库 + CLI，做完提交可看社区解法。</p>
                <div class="repo-meta"><span class="meta-item">⑂ 1k</span><a class="meta-home" href="https://exercism.org" target="_blank" rel="noopener">官网</a></div>
              </div>
            </li>
            <li class="repo-item" id="r-rust-lang-book">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">R</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/rust-lang.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/rust-lang.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/rust-lang/book" target="_blank" rel="noopener">rust-lang/book</a>
                  <span class="repo-stars">★ 18.5k</span>
                </div>
                <p class="repo-desc">官方 Rust 教材，从所有权讲到并发，配套在线书站。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#dea584"></i>Rust</span><span class="meta-item">⑂ 4.2k</span><a class="meta-home" href="https://doc.rust-lang.org/book/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>book</li><li>mdbook</li><li>rust</li><li>rust-programming-language</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-jackfrued-python-100-days">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">J</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/jackfrued.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/jackfrued.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/jackfrued/Python-100-Days" target="_blank" rel="noopener">jackfrued/Python-100-Days</a>
                  <span class="repo-stars">★ 187.4k</span>
                </div>
                <p class="repo-desc">100 天 Python 实践计划，爬虫、Django、数据分析都有项目。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#DA5B0B"></i>Jupyter Notebook</span><span class="meta-item">⑂ 55.7k</span></div>
              </div>
            </li>
            <li class="repo-item" id="r-getify-you-dont-know-js">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">G</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/getify.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/getify.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/getify/You-Dont-Know-JS" target="_blank" rel="noopener">getify/You-Dont-Know-JS</a>
                  <span class="repo-stars">★ 184.8k</span>
                </div>
                <p class="repo-desc">JS 作用域、闭包、原型与异步逐本讲透。</p>
                <div class="repo-meta"><span class="meta-item">⑂ 33.3k</span></div>
                <ul class="repo-topics"><li>async</li><li>book</li><li>book-series</li><li>closures</li><li>education</li></ul>
              </div>
            </li>
          </ul>
        </section>

      
      </section>

      <!-- ========== Ⅲ 用上 AI ========== -->
      <section class="cat" data-cat="ai">
        <h2 class="cat-head"><span class="cat-num">Ⅲ</span>用上 AI</h2>
        <p class="cat-note">不用先学会训练模型：把 AI 当工具，帮你看资料、写脚本、搭助手。</p>


<section class="sub" data-sub="infer">
          <h3 class="sub-head">本地跑模型<span class="sub-count">10</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-open-webui-open-webui">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">O</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/open-webui.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/open-webui.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/open-webui/open-webui" target="_blank" rel="noopener">open-webui/open-webui</a>
                  <span class="repo-stars">★ 156.7k</span>
                </div>
                <p class="repo-desc">自托管 ChatGPT 式界面，接入 Ollama 或任意 OpenAI 兼容 API。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 22.8k</span><a class="meta-home" href="https://openwebui.com" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai</li><li>llm</li><li>llm-ui</li><li>llm-webui</li><li>llms</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-ollama-ollama">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">O</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/ollama.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/ollama.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/ollama/ollama" target="_blank" rel="noopener">ollama/ollama</a>
                  <span class="repo-stars">★ 184.7k</span>
                </div>
                <p class="repo-desc">一条命令在本地跑开源模型，提供 OpenAI 兼容 API。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#00ADD8"></i>Go</span><span class="meta-item">⑂ 18.6k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://ollama.com" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>deepseek</li><li>gemma</li><li>gemma3</li><li>glm</li><li>go</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-vllm-project-vllm">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">V</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/vllm-project.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/vllm-project.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/vllm-project/vllm" target="_blank" rel="noopener">vllm-project/vllm</a>
                  <span class="repo-stars">★ 95.4k</span>
                </div>
                <p class="repo-desc">高吞吐推理服务，支持 PagedAttention 与连续批处理。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 23.9k</span><span class="meta-item">Apache License 2.0</span><a class="meta-home" href="https://vllm.ai" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>amd</li><li>blackwell</li><li>cuda</li><li>deepseek</li><li>deepseek-v3</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-sgl-project-sglang">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">S</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/sgl-project.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/sgl-project.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/sgl-project/sglang" target="_blank" rel="noopener">sgl-project/sglang</a>
                  <span class="repo-stars">★ 38.1k</span>
                </div>
                <p class="repo-desc">高性能 Serving 框架，适合高并发与结构化生成。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 9.9k</span><span class="meta-item">Apache License 2.0</span><a class="meta-home" href="https://sglang.io" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>attention</li><li>blackwell</li><li>cuda</li><li>deepseek</li><li>diffusion</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-huggingface-transformers">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">H</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/huggingface.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/huggingface.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/huggingface/transformers" target="_blank" rel="noopener">huggingface/transformers</a>
                  <span class="repo-stars">★ 168.1k</span>
                </div>
                <p class="repo-desc">模型定义、推理与训练的标准库。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 35k</span><span class="meta-item">Apache License 2.0</span><a class="meta-home" href="https://huggingface.co/transformers" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>audio</li><li>deep-learning</li><li>deepseek</li><li>gemma</li><li>glm</li></ul>
              </div>
            </li>
                      <li class="repo-item" id="r-ggml-org-llama-cpp">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">G</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/ggml-org.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/ggml-org.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/ggml-org/llama.cpp" target="_blank" rel="noopener">ggml-org/llama.cpp</a>
                  <span class="repo-stars">★ 133.3k</span>
                </div>
                <p class="repo-desc">用 C/C++ 跑 GGUF 模型，笔记本、树莓派都能跑，是很多本地客户端的底层引擎。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#f34b7d"></i>C++</span><span class="meta-item">⑂ 25.1k</span><span class="meta-item">MIT License</span></div>
                <ul class="repo-topics"><li>gguf</li><li>inference</li><li>cpp</li><li>local</li><li>quantization</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-nvidia-tensorrt-llm">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">N</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/NVIDIA.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/NVIDIA.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/NVIDIA/TensorRT-LLM" target="_blank" rel="noopener">NVIDIA/TensorRT-LLM</a>
                  <span class="repo-stars">★ 15.0k</span>
                </div>
                <p class="repo-desc">NVIDIA 官方推理引擎，在自家 GPU 上做极致优化，适合要把吞吐压满的生产场景。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 2.9k</span><span class="meta-item">Apache-2.0</span><a class="meta-home" href="https://nvidia.github.io/TensorRT-LLM/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>inference</li><li>nvidia</li><li>tensorrt</li><li>gpu</li><li>optimization</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-mlc-ai-mlc-llm">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">M</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/mlc-ai.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/mlc-ai.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/mlc-ai/mlc-llm" target="_blank" rel="noopener">mlc-ai/mlc-llm</a>
                  <span class="repo-stars">★ 23.3k</span>
                </div>
                <p class="repo-desc">用编译器把模型编到各种硬件上跑，手机、浏览器、显卡都覆盖。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 2.2k</span><span class="meta-item">Apache-2.0</span><a class="meta-home" href="https://llm.mlc.ai" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>compiler</li><li>inference</li><li>mobile</li><li>webgpu</li><li>llm</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-flashml-org-freetoken">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">F</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/FlashML-org.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/FlashML-org.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/FlashML-org/FreeToken" target="_blank" rel="noopener">FlashML-org/FreeToken</a>
                  <span class="repo-stars">★ 17.7k</span>
                </div>
                <p class="repo-desc">把数据中心级的模型服务搬到桌面：本地跑超大 MoE 模型（DeepSeek、Qwen、GLM），主打速度和显存效率。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 1.8k</span><span class="meta-item">Apache-2.0</span><a class="meta-home" href="https://flashml.ai" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>inference</li><li>moe</li><li>local</li><li>deepseek</li><li>qwen</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-deepseek-ai-deepinfer">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">D</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/deepseek-ai.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/deepseek-ai.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/deepseek-ai/DeepInfer" target="_blank" rel="noopener">deepseek-ai/DeepInfer</a>
                  <span class="repo-stars">★ 26.4k</span>
                </div>
                <p class="repo-desc">DeepSeek 官方的大模型推理框架，针对自家模型优化，主打大规模部署时的吞吐和显存效率。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 3.3k</span><span class="meta-item">Apache-2.0</span></div>
                <ul class="repo-topics"><li>inference</li><li>deepseek</li><li>serving</li><li>llm</li><li>performance</li></ul>
              </div>
            </li>
</ul>
        </section>
        <section class="sub" data-sub="agent">
          <h3 class="sub-head">AI 助手与 Agent<span class="sub-count">22</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-deepseek-ai-deepseek-harness">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">D</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/deepseek-ai.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/deepseek-ai.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/deepseek-ai/deepseek-harness" target="_blank" rel="noopener">deepseek-ai/deepseek-harness</a>
                  <span class="repo-stars">★ 266k</span>
                </div>
                <p class="repo-desc">DeepSeek 开源的 Agent 框架，模型、工具与 Agent Loop 全部插件化，自带编码 Agent 和终端界面。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 32.2k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://deepseek.com/harness" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai-agents</li><li>cordis</li><li>dsh</li><li>dsh-plugin</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-openclaw-openclaw">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">O</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/openclaw.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/openclaw.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/openclaw/openclaw" target="_blank" rel="noopener">openclaw/openclaw</a>
                  <span class="repo-stars">★ 393k</span>
                </div>
                <p class="repo-desc">本地个人 AI 助手，网关接入 20+ 聊天平台，提供多端客户端。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 82.6k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://openclaw.ai" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai</li><li>assistant</li><li>crustacean</li><li>molty</li><li>openclaw</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-nousresearch-hermes-agent">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">N</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/NousResearch.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/NousResearch.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/NousResearch/hermes-agent" target="_blank" rel="noopener">NousResearch/hermes-agent</a>
                  <span class="repo-stars">★ 256.9k</span>
                </div>
                <p class="repo-desc">通用 AI Agent，模型可自由切换，内置定时任务与多种沙盒。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 56.2k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://hermes-agent.nousresearch.com" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai</li><li>ai-agent</li><li>ai-agents</li><li>anthropic</li><li>chatgpt</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-langgenius-dify">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">L</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/langgenius.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/langgenius.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/langgenius/dify" target="_blank" rel="noopener">langgenius/dify</a>
                  <span class="repo-stars">★ 159.5k</span>
                </div>
                <p class="repo-desc">低代码 LLM 应用开发平台，可视化编排工作流、RAG 与 Agent。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 25.2k</span><a class="meta-home" href="https://dify.ai" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>agent</li><li>agentic-ai</li><li>agentic-framework</li><li>agentic-workflow</li><li>ai</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-langchain-ai-langgraph">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">L</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/langchain-ai.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/langchain-ai.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/langchain-ai/langgraph" target="_blank" rel="noopener">langchain-ai/langgraph</a>
                  <span class="repo-stars">★ 43.9k</span>
                </div>
                <p class="repo-desc">图/状态机编排有状态 Agent，适合复杂分支与人工审核。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 7.5k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://docs.langchain.com/oss/python/langgraph/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>agents</li><li>ai</li><li>ai-agents</li><li>chatgpt</li><li>deepagents</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-openai-openai-agents-python">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">O</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/openai.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/openai.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/openai/openai-agents-python" target="_blank" rel="noopener">openai/openai-agents-python</a>
                  <span class="repo-stars">★ 30.3k</span>
                </div>
                <p class="repo-desc">轻量 Agent 框架，内置 handoff、guardrails 与 tracing。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 4.9k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://openai.github.io/openai-agents-python/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>agents</li><li>ai</li><li>framework</li><li>harness</li><li>llm</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-modelcontextprotocol-servers">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">M</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/modelcontextprotocol.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/modelcontextprotocol.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/modelcontextprotocol/servers" target="_blank" rel="noopener">modelcontextprotocol/servers</a>
                  <span class="repo-stars">★ 91.5k</span>
                </div>
                <p class="repo-desc">MCP 官方参考服务器，让模型连接文件、Git、数据库等工具。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 11.9k</span><a class="meta-home" href="https://modelcontextprotocol.io" target="_blank" rel="noopener">官网</a></div>
              </div>
            </li>
            <li class="repo-item" id="r-openai-codex">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">O</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/openai.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/openai.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/openai/codex" target="_blank" rel="noopener">openai/codex</a>
                  <span class="repo-stars">★ 131.7k</span>
                </div>
                <p class="repo-desc">终端里的编码 Agent，Rust 写的，装完就能让它读仓库、改代码、跑测试。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#dea584"></i>Rust</span><span class="meta-item">⑂ 20.8k</span><span class="meta-item">Apache-2.0</span></div>
                <ul class="repo-topics"><li>coding-agent</li><li>cli</li><li>rust</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-google-gemini-cli">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">G</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/google-gemini.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/google-gemini.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/google-gemini/gemini-cli" target="_blank" rel="noopener">google-gemini/gemini-cli</a>
                  <span class="repo-stars">★ 108.6k</span>
                </div>
                <p class="repo-desc">Google 的终端 Agent，接 Gemini，开源可改，支持 MCP 工具。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 14.9k</span><span class="meta-item">Apache-2.0</span><a class="meta-home" href="https://geminicli.com" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai-agents</li><li>cli</li><li>gemini</li><li>mcp</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-farion1231-cc-switch">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">C</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/farion1231.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/farion1231.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/farion1231/cc-switch" target="_blank" rel="noopener">farion1231/cc-switch</a>
                  <span class="repo-stars">★ 150.3k</span>
                </div>
                <p class="repo-desc">桌面小工具：给 Claude Code、Codex、DSH 等切换 API 供应商和配置，不用手改 JSON。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#dea584"></i>Rust</span><span class="meta-item">⑂ 9.9k</span><span class="meta-item">MIT</span><a class="meta-home" href="https://ccswitch.io" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>claude-code</li><li>codex</li><li>deepseek-harness</li><li>provider-management</li></ul>
              </div>
            </li>
                      <li class="repo-item" id="r-tashfeenahmed-freellmapi">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">T</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/tashfeenahmed.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/tashfeenahmed.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/tashfeenahmed/freellmapi" target="_blank" rel="noopener">tashfeenahmed/freellmapi</a>
                  <span class="repo-stars">★ 47.1k</span>
                </div>
                <p class="repo-desc">把 34 家免费 LLM 服务商聚合成一个 OpenAI 兼容接口，自带路由和故障切换，自己部署就能免费用。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 6.4k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://freellmapi.co" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>llm</li><li>openai-compatible</li><li>api-gateway</li><li>failover</li><li>free-api</li></ul>
              </div>
            </li>
                        <li class="repo-item" id="r-pingdotgg-t3code">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">P</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/pingdotgg.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/pingdotgg.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/pingdotgg/t3code" target="_blank" rel="noopener">pingdotgg/t3code</a>
                  <span class="repo-stars">★ 44.7k</span>
                </div>
                <p class="repo-desc">一个“Agent 控制台”：在手机、网页或桌面上操控本机的 Claude Code、Codex、Cursor 等编程 Agent。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 9.3k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://t3.codes" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>agent-harness</li><li>claude-code</li><li>codex</li><li>cursor</li><li>remote-control</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-anomalyco-opencode">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">A</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/anomalyco.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/anomalyco.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/anomalyco/opencode" target="_blank" rel="noopener">anomalyco/opencode</a>
                  <span class="repo-stars">★ 224.4k</span>
                </div>
                <p class="repo-desc">终端里的开源编程 Agent，能读改写代码、跑命令，支持多模型和 MCP。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 30.2k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://opencode.ai" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>coding-agent</li><li>cli</li><li>mcp</li><li>ai</li><li>terminal</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-ag-ui-protocol-ag-ui">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">A</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/ag-ui-protocol.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/ag-ui-protocol.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/ag-ui-protocol/ag-ui" target="_blank" rel="noopener">ag-ui-protocol/ag-ui</a>
                  <span class="repo-stars">★ 21.5k</span>
                </div>
                <p class="repo-desc">让 Agent 和前端应用对话的统一协议，一套 SDK 就能把 Agent 接进网页，不用为每个框架单独适配。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 2.2k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://ag-ui.com" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ag-ui-protocol</li><li>agent-frontend</li><li>agent-ui</li><li>ai-agents</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-alibaba-open-code-review">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">A</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/alibaba.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/alibaba.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/alibaba/open-code-review" target="_blank" rel="noopener">alibaba/open-code-review</a>
                  <span class="repo-stars">★ 55.9k</span>
                </div>
                <p class="repo-desc">阿里开源的代码审查工具：固定规则 + LLM Agent 混合，评论精确到行，内置空指针、线程安全、XSS、SQL 注入等检查。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#00ADD8"></i>Go</span><span class="meta-item">⑂ 4.6k</span><span class="meta-item">Apache-2.0</span><a class="meta-home" href="https://open-codereview.ai" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>code-review</li><li>llm-agent</li><li>static-analysis</li><li>security</li><li>agent</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-chaitin-monkeycode">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">C</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/chaitin.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/chaitin.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/chaitin/MonkeyCode" target="_blank" rel="noopener">chaitin/MonkeyCode</a>
                  <span class="repo-stars">★ 5.4k</span>
                </div>
                <p class="repo-desc">长亭开源的企业级 AI 办公与编码工作台，支持 Claude、Codex、Cursor、OpenCode 等模型与 CLI，可私有化部署。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 813</span><span class="meta-item">AGPL-3.0</span><a class="meta-home" href="https://work.baizhi.cloud/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai-coding</li><li>ai-agent</li><li>vibe-coding</li><li>enterprise</li><li>codex</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-frigadehq-yogurt">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">F</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/FrigadeHQ.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/FrigadeHQ.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/FrigadeHQ/yogurt" target="_blank" rel="noopener">FrigadeHQ/yogurt</a>
                  <span class="repo-stars">★ 3.1k</span>
                </div>
                <p class="repo-desc">私密的 AI 会议记录工具：不用会议机器人，录音转写和总结都在本机跑，是 Granola、Otter 的开源替代。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 272</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://yogurt.so" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>meeting-notes</li><li>local-first</li><li>whisper</li><li>transcription</li><li>privacy</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-storytold-craft-anything">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">S</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/storytold.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/storytold.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/storytold/craft-anything" target="_blank" rel="noopener">storytold/craft-anything</a>
                  <span class="repo-stars">★ 42.5k</span>
                </div>
                <p class="repo-desc">盯住一个网站、应用或游戏，用检查工具研究它怎么工作，再让 AI 照着造一个自己的版本；纯 Rust 写的开源引擎。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#dea584"></i>Rust</span><span class="meta-item">⑂ 8.4k</span><span class="meta-item">Apache-2.0</span><a class="meta-home" href="https://getartcraft.com/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>reverse-engineering</li><li>ai-agent</li><li>rust</li><li>code-generation</li><li>desktop</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-milind-soni-openmausbot">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">M</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/milind-soni.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/milind-soni.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/milind-soni/OpenMausBot" target="_blank" rel="noopener">milind-soni/OpenMausBot</a>
                  <span class="repo-stars">★ 27.4k</span>
                </div>
                <p class="repo-desc">开源版 Grok Bot：给 Bot 一台虚拟机，让它自己开浏览器、点鼠标、跑命令；Docker 部署，也有 Electron 桌面端。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 3.9k</span><span class="meta-item">Apache-2.0</span><a class="meta-home" href="https://www.mausbot.com/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai-agents</li><li>computer-use</li><li>self-hosted</li><li>docker</li><li>electron</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-paperclipai-paperclip">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">P</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/paperclipai.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/paperclipai.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/paperclipai/paperclip" target="_blank" rel="noopener">paperclipai/paperclip</a>
                  <span class="repo-stars">★ 116.6k</span>
                </div>
                <p class="repo-desc">管理“上班的 Agent”的开源工作台：给 Agent 派活、看进度、管多 Agent 协作，把 Claude、Codex、Hermes 等接进一个界面。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 19.4k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://paperclip.ing" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai-agents</li><li>multi-agent</li><li>orchestration</li><li>claude</li><li>mcp</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-ccch1mneyyy-dsh-go">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">C</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/ccch1mneyyy.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/ccch1mneyyy.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/ccch1mneyyy/dsh-Go" target="_blank" rel="noopener">ccch1mneyyy/dsh-Go</a>
                  <span class="repo-stars">★ 31.2k</span>
                </div>
                <p class="repo-desc">把 DeepSeek Harness 装进口袋：手机上直接跑 Agent，也能远程遥控电脑上正在跑的会话。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#00B4AB"></i>Dart</span><span class="meta-item">⑂ 1.5k</span><span class="meta-item">AGPL-3.0</span></div>
                <ul class="repo-topics"><li>deepseek-harness</li><li>flutter</li><li>android</li><li>coding-agent</li><li>dsh</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-thu-maic-openmaic">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">T</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/THU-MAIC.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/THU-MAIC.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/THU-MAIC/OpenMAIC" target="_blank" rel="noopener">THU-MAIC/OpenMAIC</a>
                  <span class="repo-stars">★ 44.4k</span>
                </div>
                <p class="repo-desc">清华 MAIC 开源的多 Agent 互动课堂：一句话生成一整节课，多个 AI 角色分别负责讲、问、评，能当自习搭子。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 6.8k</span><span class="meta-item">MIT License</span></div>
                <ul class="repo-topics"><li>multi-agent</li><li>education</li><li>classroom</li><li>ai-agents</li><li>llm</li></ul>
              </div>
            </li>
</ul>
        </section>
                  <section class="sub" data-sub="skills">
          <h3 class="sub-head">给 AI 装技能<span class="sub-count">11</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-nutlope-hallmark">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">N</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/Nutlope.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/Nutlope.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/Nutlope/hallmark" target="_blank" rel="noopener">Nutlope/hallmark</a>
                  <span class="repo-stars">★ 47.1k</span>
                </div>
                <p class="repo-desc">给 Claude Code、Cursor、Codex 用的设计规范，专治 AI 生成的“模板味”界面。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#563d7c"></i>CSS</span><span class="meta-item">⑂ 2.5k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://www.usehallmark.com/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai-design</li><li>claude-code</li><li>cursor</li><li>codex</li><li>ui-design</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-leonxlnx-taste-skill">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">L</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/Leonxlnx.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/Leonxlnx.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/Leonxlnx/taste-skill" target="_blank" rel="noopener">Leonxlnx/taste-skill</a>
                  <span class="repo-stars">★ 109.6k</span>
                </div>
                <p class="repo-desc">给编程 Agent 装“审美”：先定美术方向、找参考图，再用浏览器检查成品，而不是套模板。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#f1e05a"></i>JavaScript</span><span class="meta-item">⑂ 7.4k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://tasteskill.dev" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>agent-skills</li><li>design-system</li><li>claude-code</li><li>cursor</li><li>anti-slop</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-pbakaus-impeccable">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">P</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/pbakaus.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/pbakaus.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/pbakaus/impeccable" target="_blank" rel="noopener">pbakaus/impeccable</a>
                  <span class="repo-stars">★ 101.7k</span>
                </div>
                <p class="repo-desc">给编程 Agent 的设计词汇表：用 polish、critique、audit 这些指令调界面，在发布前拦住 AI 味。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#dea584"></i>Rust</span><span class="meta-item">⑂ 6.0k</span><span class="meta-item">Apache-2.0</span><a class="meta-home" href="https://impeccable.style" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>agent-skills</li><li>design</li><li>anti-slop</li><li>claude-code</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-anthropics-claude-plugins-official">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">A</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/anthropics.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/anthropics.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/anthropics/claude-plugins-official" target="_blank" rel="noopener">anthropics/claude-plugins-official</a>
                  <span class="repo-stars">★ 46.0k</span>
                </div>
                <p class="repo-desc">Anthropic 官方维护的 Claude Code 插件目录，挑插件不用再到处翻。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 4.8k</span><span class="meta-item">Apache-2.0</span><a class="meta-home" href="https://code.claude.com/docs/en/plugins" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>claude-code</li><li>plugins</li><li>mcp</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-panniantong-agent-reach">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">P</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/Panniantong.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/Panniantong.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/Panniantong/Agent-Reach" target="_blank" rel="noopener">Panniantong/Agent-Reach</a>
                  <span class="repo-stars">★ 108.5k</span>
                </div>
                <p class="repo-desc">给 Agent 一双上网的眼睛：一个命令读推特、Reddit、YouTube、GitHub、B 站、小红书，不用买 API。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 9.7k</span><span class="meta-item">MIT License</span></div>
                <ul class="repo-topics"><li>ai-agent</li><li>mcp</li><li>cli</li><li>web-scraper</li><li>free-api</li></ul>
              </div>
            </li>
                      <li class="repo-item" id="r-mvanhorn-last30days-skill">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">M</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/mvanhorn.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/mvanhorn.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/mvanhorn/last30days-skill" target="_blank" rel="noopener">mvanhorn/last30days-skill</a>
                  <span class="repo-stars">★ 73.8k</span>
                </div>
                <p class="repo-desc">给 Agent 加一个“查最近 30 天”的技能：把 Reddit、X、YouTube、HN 上的讨论抓下来，汇成一份带出处的简报。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 6.5k</span><span class="meta-item">MIT License</span></div>
                <ul class="repo-topics"><li>agent-skills</li><li>research</li><li>dsh-plugin</li><li>osint</li><li>automation</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-kajisho5-ffmpeg-skill">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">K</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/kajisho5.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/kajisho5.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/kajisho5/ffmpeg-skill" target="_blank" rel="noopener">kajisho5/ffmpeg-skill</a>
                  <span class="repo-stars">★ 10.5k</span>
                </div>
                <p class="repo-desc">给编程 Agent 装一套 FFmpeg 工具箱：42 个命令，剪切、字幕、改画幅、响度归一、各平台导出，本地跑不用云服务。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 908</span><span class="meta-item">MIT License</span></div>
                <ul class="repo-topics"><li>ffmpeg</li><li>mcp-server</li><li>video-editing</li><li>captions</li><li>agent-skills</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-google-labs-code-stitch-skills">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">G</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/google-labs-code.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/google-labs-code.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/google-labs-code/stitch-skills" target="_blank" rel="noopener">google-labs-code/stitch-skills</a>
                  <span class="repo-stars">★ 12.5k</span>
                </div>
                <p class="repo-desc">Google Stitch 配套的 Agent Skills 库：配合 Stitch MCP，让 Agent 直接出 UI 稿，Antigravity、Gemini CLI、Claude Code、Cursor 都能用。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 1.5k</span><span class="meta-item">Apache-2.0</span><a class="meta-home" href="https://stitch.withgoogle.com/docs/mcp/setup" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>agent-skills</li><li>mcp</li><li>stitch</li><li>ui-design</li><li>google</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-donchitos-claude-code-game-studios">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">D</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/Donchitos.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/Donchitos.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/Donchitos/Claude-Code-Game-Studios" target="_blank" rel="noopener">Donchitos/Claude-Code-Game-Studios</a>
                  <span class="repo-stars">★ 40.8k</span>
                </div>
                <p class="repo-desc">把 Claude Code 变成一间游戏工作室：49 个 AI 角色（策划、美术、程序、QA）+ 75 个工作流技能，按真实团队层级协作。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#89e051"></i>Shell</span><span class="meta-item">⑂ 5.4k</span><span class="meta-item">MIT License</span></div>
                <ul class="repo-topics"><li>ai-agents</li><li>claude-code</li><li>game-development</li><li>godot</li><li>unity</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-ayghri-i-have-adhd">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">A</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/ayghri.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/ayghri.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/ayghri/i-have-adhd" target="_blank" rel="noopener">ayghri/i-have-adhd</a>
                  <span class="repo-stars">★ 62.1k</span>
                </div>
                <p class="repo-desc">让 Agent 别再“把答案埋起来”：输出改成先给结论、再给步骤的短句格式，对注意力容易跑掉的人更友好。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 3.6k</span><span class="meta-item">MIT License</span></div>
                <ul class="repo-topics"><li>adhd</li><li>claude-code</li><li>skills</li><li>productivity</li><li>developer-tools</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-k-dense-ai-scientific-agent-skills">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">K</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/K-Dense-AI.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/K-Dense-AI.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/K-Dense-AI/scientific-agent-skills" target="_blank" rel="noopener">K-Dense-AI/scientific-agent-skills</a>
                  <span class="repo-stars">★ 58.3k</span>
                </div>
                <p class="repo-desc">把 Agent 变成“AI 科学家”：177 个已验证的科研技能加 100 多个生物、化学、医学数据库接口，覆盖基因、蛋白和药物发现。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 5.1k</span><span class="meta-item">MIT License</span></div>
                <ul class="repo-topics"><li>agent-skills</li><li>ai-scientist</li><li>bioinformatics</li><li>drug-discovery</li><li>science</li></ul>
              </div>
            </li>
</ul>
          </section>
<section class="sub" data-sub="media">
          <h3 class="sub-head">画图、配音与视频<span class="sub-count">11</span></h3>
          <ul class="repo-list">
<li class="repo-item" id="r-comfy-org-comfyui">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">C</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/Comfy-Org.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/Comfy-Org.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/Comfy-Org/ComfyUI" target="_blank" rel="noopener">Comfy-Org/ComfyUI</a>
                  <span class="repo-stars">★ 142.8k</span>
                </div>
                <p class="repo-desc">节点式扩散模型推理界面，本地运行 SD、Flux 等模型。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 16.8k</span><span class="meta-item">GNU General Public License v3.0</span><a class="meta-home" href="https://www.comfy.org/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai</li><li>comfy</li><li>comfyui</li><li>python</li><li>pytorch</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-automatic1111-stable-diffusion-webui">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">A</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/AUTOMATIC1111.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/AUTOMATIC1111.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/AUTOMATIC1111/stable-diffusion-webui" target="_blank" rel="noopener">AUTOMATIC1111/stable-diffusion-webui</a>
                  <span class="repo-stars">★ 165.2k</span>
                </div>
                <p class="repo-desc">本地跑 Stable Diffusion 的经典网页界面：打字出图、图生图、放大修复，插件生态最全。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 32.5k</span><span class="meta-item">AGPL-3.0</span></div>
                <ul class="repo-topics"><li>stable-diffusion</li><li>text2image</li><li>img2img</li><li>web</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-black-forest-labs-flux">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">B</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/black-forest-labs.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/black-forest-labs.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/black-forest-labs/flux" target="_blank" rel="noopener">black-forest-labs/flux</a>
                  <span class="repo-stars">★ 26k</span>
                </div>
                <p class="repo-desc">FLUX.1 系列的官方推理仓库，开源权重出图质量和提示词理解都比早期模型强一截。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 1.9k</span><span class="meta-item">Apache-2.0</span></div>
                <ul class="repo-topics"><li>flux</li><li>text-to-image</li><li>diffusion</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-xinntao-real-esrgan">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">X</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/xinntao.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/xinntao.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/xinntao/Real-ESRGAN" target="_blank" rel="noopener">xinntao/Real-ESRGAN</a>
                  <span class="repo-stars">★ 37.3k</span>
                </div>
                <p class="repo-desc">老照片、动漫截图、糊掉的视频都能放大变清晰，命令行一条命令就能跑。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 4.5k</span><span class="meta-item">BSD-3-Clause</span></div>
                <ul class="repo-topics"><li>super-resolution</li><li>image-restoration</li><li>esrgan</li></ul>
              </div>
            </li>
<li class="repo-item" id="r-rvc-boss-gpt-sovits">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">R</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/RVC-Boss.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/RVC-Boss.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/RVC-Boss/GPT-SoVITS" target="_blank" rel="noopener">RVC-Boss/GPT-SoVITS</a>
                  <span class="repo-stars">★ 64.2k</span>
                </div>
                <p class="repo-desc">录 1 分钟声音就能克隆音色，中文 TTS 与 AI 配音的入门首选。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 6.8k</span><span class="meta-item">MIT License</span></div>
                <ul class="repo-topics"><li>text-to-speech</li><li>tts</li><li>voice-clone</li><li>vits</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-2noise-chattts">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">C</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/2noise.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/2noise.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/2noise/ChatTTS" target="_blank" rel="noopener">2noise/ChatTTS</a>
                  <span class="repo-stars">★ 40k</span>
                </div>
                <p class="repo-desc">面向日常对话的中文语音合成，停顿和语气自然，适合给视频配音。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 4.2k</span><span class="meta-item">AGPL-3.0</span><a class="meta-home" href="https://2noise.com" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>tts</li><li>text-to-speech</li><li>chinese</li></ul>
              </div>
            </li>
<li class="repo-item" id="r-wan-video-wan2-2">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">W</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/Wan-Video.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/Wan-Video.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/Wan-Video/Wan2.2" target="_blank" rel="noopener">Wan-Video/Wan2.2</a>
                  <span class="repo-stars">★ 18.3k</span>
                </div>
                <p class="repo-desc">阿里开源的视频生成模型，文字或图片生成几秒短片，2.2 版画质和镜头运动更强。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 2.4k</span><span class="meta-item">Apache License 2.0</span><a class="meta-home" href="https://wan.video" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>aigc</li><li>video-generation</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-tencent-hunyuan-hunyuanvideo">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">T</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/Tencent-Hunyuan.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/Tencent-Hunyuan.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/Tencent-Hunyuan/HunyuanVideo" target="_blank" rel="noopener">Tencent-Hunyuan/HunyuanVideo</a>
                  <span class="repo-stars">★ 12.7k</span>
                </div>
                <p class="repo-desc">腾讯混元的开源视频生成模型，13B 参数，人物动作和镜头运动比早期方案稳。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 1.4k</span><a class="meta-home" href="https://aivideo.hunyuan.tencent.com" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>video-generation</li><li>diffusion-transformer</li></ul>
              </div>
            </li>
                      <li class="repo-item" id="r-debpalash-voicestudio">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">V</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/debpalash.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/debpalash.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/debpalash/VoiceStudio" target="_blank" rel="noopener">debpalash/VoiceStudio</a>
                  <span class="repo-stars">★ 100.2k</span>
                </div>
                <p class="repo-desc">本地运行的 ElevenLabs 替代：声音克隆、配音、转写和有声书，支持 646 种语言。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 11.1k</span><span class="meta-item">AGPL-3.0</span><a class="meta-home" href="https://voicestudio.sh" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>tts</li><li>voice-cloning</li><li>dubbing</li><li>transcription</li><li>local-first</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-heygen-com-hyperframes">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">H</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/heygen-com.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/heygen-com.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/heygen-com/hyperframes" target="_blank" rel="noopener">heygen-com/hyperframes</a>
                  <span class="repo-stars">★ 78.5k</span>
                </div>
                <p class="repo-desc">用 HTML 写动画，直接渲染成视频；专为 Agent 生成短视频设计。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 7.2k</span><span class="meta-item">Apache-2.0</span><a class="meta-home" href="https://hyperframes.heygen.com" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>html-to-video</li><li>motion-graphics</li><li>mcp</li><li>ffmpeg</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-earthtojake-text-to-cad">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">E</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/earthtojake.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/earthtojake.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/earthtojake/text-to-cad" target="_blank" rel="noopener">earthtojake/text-to-cad</a>
                  <span class="repo-stars">★ 27.3k</span>
                </div>
                <p class="repo-desc">用一句话生成能拿去制造的 CAD 模型：直接输出 STEP/STL，在命令行里改尺寸和结构，适合做实体产品原型。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 2.6k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://www.texttocad.dev" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>text-to-cad</li><li>cad</li><li>3d</li><li>agents</li><li>stl</li></ul>
              </div>
            </li>
</ul>
        </section>

        <section class="sub" data-sub="rag">
          <h3 class="sub-head">让 AI 读懂你的资料<span class="sub-count">7</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-firecrawl-firecrawl">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">F</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/firecrawl.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/firecrawl.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/firecrawl/firecrawl" target="_blank" rel="noopener">firecrawl/firecrawl</a>
                  <span class="repo-stars">★ 195.2k</span>
                </div>
                <p class="repo-desc">把网页和文档抓成 LLM 可用的 Markdown 数据。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 10.3k</span><span class="meta-item">GNU Affero General Public License v3.0</span><a class="meta-home" href="https://firecrawl.dev" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai</li><li>ai-agents</li><li>ai-crawler</li><li>ai-scraping</li><li>ai-search</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-run-llama-llama-index">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">R</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/run-llama.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/run-llama.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/run-llama/llama_index" target="_blank" rel="noopener">run-llama/llama_index</a>
                  <span class="repo-stars">★ 52.7k</span>
                </div>
                <p class="repo-desc">文档解析、索引、RAG 与 Agent 工作流的工具箱。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 8.4k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://developers.llamaindex.ai" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>agents</li><li>application</li><li>data</li><li>fine-tuning</li><li>framework</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-mem0ai-mem0">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">M</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/mem0ai.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/mem0ai.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/mem0ai/mem0" target="_blank" rel="noopener">mem0ai/mem0</a>
                  <span class="repo-stars">★ 67.8k</span>
                </div>
                <p class="repo-desc">可插拔的长期记忆层，适合聊天助手与个人 Agent。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 8k</span><span class="meta-item">Apache License 2.0</span><a class="meta-home" href="https://mem0.ai" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>agentic-memory</li><li>agentic-memory-system</li><li>agents</li><li>ai</li><li>ai-agents</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-langfuse-langfuse">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">L</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/langfuse.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/langfuse.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/langfuse/langfuse" target="_blank" rel="noopener">langfuse/langfuse</a>
                  <span class="repo-stars">★ 36.4k</span>
                </div>
                <p class="repo-desc">Trace、Eval 与 Prompt 管理，可开源自托管。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 4.1k</span><a class="meta-home" href="https://langfuse.com" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>analytics</li><li>autogen</li><li>evaluation</li><li>langchain</li><li>large-language-models</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-promptfoo-promptfoo">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">P</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/promptfoo.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/promptfoo.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/promptfoo/promptfoo" target="_blank" rel="noopener">promptfoo/promptfoo</a>
                  <span class="repo-stars">★ 26.4k</span>
                </div>
                <p class="repo-desc">声明式评测、红队测试与 CI，支持多模型对比。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 2.6k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://promptfoo.dev" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ci</li><li>ci-cd</li><li>cicd</li><li>evaluation</li><li>evaluation-framework</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-berriai-litellm">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">B</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/BerriAI.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/BerriAI.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/BerriAI/litellm" target="_blank" rel="noopener">BerriAI/litellm</a>
                  <span class="repo-stars">★ 62k</span>
                </div>
                <p class="repo-desc">统一 100+ 模型 API，支持成本追踪、fallback 与预算。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 12.7k</span><a class="meta-home" href="https://docs.litellm.ai/docs/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai-gateway</li><li>anthropic</li><li>azure-openai</li><li>bedrock</li><li>gateway</li></ul>
              </div>
            </li>
                      <li class="repo-item" id="r-vectorize-io-hindsight">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">V</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/vectorize-io.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/vectorize-io.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/vectorize-io/hindsight" target="_blank" rel="noopener">vectorize-io/hindsight</a>
                  <span class="repo-stars">★ 63.0k</span>
                </div>
                <p class="repo-desc">给 Agent 的长期记忆层：把对话和操作沉淀下来，下次自动想起该记的事，而且用得越久越准。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 7.4k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://hindsight.vectorize.io/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>agentic-ai</li><li>ai-memory</li><li>memory</li><li>agents</li><li>rag</li></ul>
              </div>
            </li>
</ul>
        </section>

      
      </section>

      <!-- ========== Ⅳ 做点作品 ========== -->
      <section class="cat" data-cat="build">
        <h2 class="cat-head"><span class="cat-num">Ⅳ</span>做点作品</h2>
        <p class="cat-note">光看不算会：做出能跑、能发给同学看的东西，从网页后端到照着造一遍 Redis。</p>

<section class="sub" data-sub="web">
          <h3 class="sub-head">做网站<span class="sub-count">9</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-react-react">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">R</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/react.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/react.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/react/react" target="_blank" rel="noopener">react/react</a>
                  <span class="repo-stars">★ 251.8k</span>
                </div>
                <p class="repo-desc">声明式 UI 库，前端最主流的框架。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#f1e05a"></i>JavaScript</span><span class="meta-item">⑂ 51.6k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://react.dev" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>declarative</li><li>frontend</li><li>javascript</li><li>library</li><li>react</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-vercel-next-js">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">V</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/vercel.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/vercel.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/vercel/next.js" target="_blank" rel="noopener">vercel/next.js</a>
                  <span class="repo-stars">★ 143.2k</span>
                </div>
                <p class="repo-desc">React 全栈框架，支持 App Router、SSR 与 Server Actions。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#f1e05a"></i>JavaScript</span><span class="meta-item">⑂ 34.5k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://nextjs.org" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>blog</li><li>browser</li><li>compiler</li><li>components</li><li>hybrid</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-shadcn-ui-ui">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">S</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/shadcn-ui.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/shadcn-ui.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/shadcn-ui/ui" target="_blank" rel="noopener">shadcn-ui/ui</a>
                  <span class="repo-stars">★ 126.5k</span>
                </div>
                <p class="repo-desc">可直接复制进项目的 Tailwind 组件库。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 13k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://ui.shadcn.com" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai</li><li>base-ui</li><li>components</li><li>gen-ui</li><li>generative-ai</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-supabase-supabase">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">S</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/supabase.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/supabase.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/supabase/supabase" target="_blank" rel="noopener">supabase/supabase</a>
                  <span class="repo-stars">★ 113.9k</span>
                </div>
                <p class="repo-desc">Postgres + Auth + Storage + Realtime + Edge Functions。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 16.7k</span><span class="meta-item">Apache License 2.0</span><a class="meta-home" href="https://supabase.com" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai</li><li>alternative</li><li>auth</li><li>database</li><li>deno</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-pocketbase-pocketbase">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">P</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/pocketbase.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/pocketbase.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/pocketbase/pocketbase" target="_blank" rel="noopener">pocketbase/pocketbase</a>
                  <span class="repo-stars">★ 61.6k</span>
                </div>
                <p class="repo-desc">单文件后端：SQLite + Auth + Realtime + 管理后台。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#00ADD8"></i>Go</span><span class="meta-item">⑂ 3.7k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://pocketbase.io" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>authentication</li><li>backend</li><li>golang</li><li>realtime</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-hexojs-hexo">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">H</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/hexojs.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/hexojs.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/hexojs/hexo" target="_blank" rel="noopener">hexojs/hexo</a>
                  <span class="repo-stars">★ 41.8k</span>
                </div>
                <p class="repo-desc">中文圈最常见的静态博客框架，一条命令建站，配合 GitHub Pages 就能免费托管。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://hexo.io" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>blog</li><li>static-site-generator</li><li>nodejs</li><li>hexo</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-gohugoio-hugo">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">G</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/gohugoio.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/gohugoio.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/gohugoio/hugo" target="_blank" rel="noopener">gohugoio/hugo</a>
                  <span class="repo-stars">★ 90.3k</span>
                </div>
                <p class="repo-desc">构建最快的静态站点生成器，几千篇文章也是秒级，模板多，适合一直写下去。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#00ADD8"></i>Go</span><span class="meta-item">⑂ 8.4k</span><span class="meta-item">Apache-2.0</span><a class="meta-home" href="https://gohugo.io" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>blog-engine</li><li>static-site-generator</li><li>go</li><li>hugo</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-withastro-astro">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">A</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/withastro.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/withastro.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/withastro/astro" target="_blank" rel="noopener">withastro/astro</a>
                  <span class="repo-stars">★ 63.6k</span>
                </div>
                <p class="repo-desc">内容站框架，写 Markdown 就是博客，需要交互时再嵌组件，静态托管即可。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#ff5a03"></i>TypeScript</span><span class="meta-item">⑂ 3.9k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://astro.build" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>blog</li><li>static-site-generator</li><li>islands</li><li>astro</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-halo-dev-halo">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">H</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/halo-dev.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/halo-dev.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/halo-dev/halo" target="_blank" rel="noopener">halo-dev/halo</a>
                  <span class="repo-stars">★ 40.1k</span>
                </div>
                <p class="repo-desc">带后台的开源建站工具，装好就能写文章；需要一台服务器，适合不想碰代码的人。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#6c3fc5"></i>Java</span><span class="meta-item">⑂ 10.3k</span><span class="meta-item">GPL-3.0</span><a class="meta-home" href="https://www.halo.run" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>blog</li><li>cms</li><li>blog-engine</li></ul>
              </div>
            </li>
          </ul>
        </section>
        <section class="sub" data-sub="data">
          <h3 class="sub-head">数据库与后端<span class="sub-count">2</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-duckdb-duckdb">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">D</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/duckdb.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/duckdb.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/duckdb/duckdb" target="_blank" rel="noopener">duckdb/duckdb</a>
                  <span class="repo-stars">★ 42.5k</span>
                </div>
                <p class="repo-desc">嵌入式 OLAP 数据库，一条 SQL 直接查 Parquet/CSV。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#f34b7d"></i>C++</span><span class="meta-item">⑂ 4k</span><span class="meta-item">MIT License</span><a class="meta-home" href="http://www.duckdb.org" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>analytics</li><li>database</li><li>embedded-database</li><li>olap</li><li>sql</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-pola-rs-polars">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">P</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/pola-rs.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/pola-rs.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/pola-rs/polars" target="_blank" rel="noopener">pola-rs/polars</a>
                  <span class="repo-stars">★ 40.2k</span>
                </div>
                <p class="repo-desc">Rust 实现的 DataFrame，惰性执行、多线程。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#dea584"></i>Rust</span><span class="meta-item">⑂ 3.2k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://docs.pola.rs" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>arrow</li><li>dataframe</li><li>dataframe-library</li><li>dataframes</li><li>out-of-core</li></ul>
              </div>
            </li>
          </ul>
        </section>
        <section class="sub" data-sub="wheels">
          <h3 class="sub-head">照着重写一个<span class="sub-count">1</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-codecrafters-io-build-your-own-x">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">C</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/codecrafters-io.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/codecrafters-io.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/codecrafters-io/build-your-own-x" target="_blank" rel="noopener">codecrafters-io/build-your-own-x</a>
                  <span class="repo-stars">★ 556.1k</span>
                </div>
                <p class="repo-desc">用任意语言重造 Redis、Git、Docker 等项目。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#083fa1"></i>Markdown</span><span class="meta-item">⑂ 52.1k</span><a class="meta-home" href="https://codecrafters.io" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>awesome-list</li><li>free</li><li>programming</li><li>tutorial-code</li><li>tutorial-exercises</li></ul>
              </div>
            </li>
          </ul>
        </section>

      
      </section>

      <!-- ========== Ⅴ 上线与进阶 ========== -->
      <section class="cat" data-cat="ship">
        <h2 class="cat-head"><span class="cat-num">Ⅴ</span>上线与进阶</h2>
        <p class="cat-note">作品做完之后：怎么部署给别人访问，以及自建服务、面试和往后自学。</p>

<section class="sub" data-sub="ops">
          <h3 class="sub-head">部署上线<span class="sub-count">1</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-k3s-io-k3s">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">K</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/k3s-io.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/k3s-io.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/k3s-io/k3s" target="_blank" rel="noopener">k3s-io/k3s</a>
                  <span class="repo-stars">★ 34.3k</span>
                </div>
                <p class="repo-desc">单二进制轻量 K8s，一条命令起集群。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#00ADD8"></i>Go</span><span class="meta-item">⑂ 2.8k</span><span class="meta-item">Apache License 2.0</span><a class="meta-home" href="https://k3s.io" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>k8s</li><li>kubernetes</li></ul>
              </div>
            </li>
          </ul>
        </section>
        <section class="sub" data-sub="selfhost">
          <h3 class="sub-head">自己搭服务<span class="sub-count">5</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-immich-app-immich">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">I</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/immich-app.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/immich-app.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/immich-app/immich" target="_blank" rel="noopener">immich-app/immich</a>
                  <span class="repo-stars">★ 117.2k</span>
                </div>
                <p class="repo-desc">自托管 Google Photos 替代，支持手机备份与相册共享。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3178c6"></i>TypeScript</span><span class="meta-item">⑂ 7.3k</span><span class="meta-item">GNU Affero General Public License v3.0</span><a class="meta-home" href="https://immich.app" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>backup-tool</li><li>flutter</li><li>google-photos</li><li>google-photos-alternative</li><li>javascript</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-paperless-ngx-paperless-ngx">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">P</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/paperless-ngx.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/paperless-ngx.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/paperless-ngx/paperless-ngx" target="_blank" rel="noopener">paperless-ngx/paperless-ngx</a>
                  <span class="repo-stars">★ 47.1k</span>
                </div>
                <p class="repo-desc">扫描、OCR、归档与全文搜索文档。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 3.3k</span><span class="meta-item">GNU General Public License v3.0</span><a class="meta-home" href="http://docs.paperless-ngx.com/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai</li><li>angular</li><li>archiving</li><li>django</li><li>dms</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-dani-garcia-vaultwarden">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">D</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/dani-garcia.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/dani-garcia.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/dani-garcia/vaultwarden" target="_blank" rel="noopener">dani-garcia/vaultwarden</a>
                  <span class="repo-stars">★ 69.6k</span>
                </div>
                <p class="repo-desc">轻量 Bitwarden 兼容密码服务器。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#dea584"></i>Rust</span><span class="meta-item">⑂ 3.4k</span><span class="meta-item">GNU Affero General Public License v3.0</span></div>
                <ul class="repo-topics"><li>bitwarden</li><li>bitwarden-rs</li><li>docker</li><li>rocket</li><li>rust</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-jellyfin-jellyfin">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">J</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/jellyfin.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/jellyfin.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/jellyfin/jellyfin" target="_blank" rel="noopener">jellyfin/jellyfin</a>
                  <span class="repo-stars">★ 58.6k</span>
                </div>
                <p class="repo-desc">自托管媒体服务器，管理电影、剧集与音乐。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#178600"></i>C#</span><span class="meta-item">⑂ 5.7k</span><span class="meta-item">GNU General Public License v2.0</span><a class="meta-home" href="https://jellyfin.org" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>csharp</li><li>dotnet</li><li>hacktoberfest</li><li>jellyfin</li></ul>
              </div>
            </li>
                      <li class="repo-item" id="r-we-promise-sure">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">W</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/we-promise.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/we-promise.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/we-promise/sure" target="_blank" rel="noopener">we-promise/sure</a>
                  <span class="repo-stars">★ 17.7k</span>
                </div>
                <p class="repo-desc">开源自托管的记账应用，替代 Mint 那类订阅服务：账户、交易、预算、报表都放在自己服务器上。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#701516"></i>Ruby</span><span class="meta-item">⑂ 1.5k</span><span class="meta-item">AGPL-3.0</span><a class="meta-home" href="https://sure.am" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>personal-finance</li><li>self-hosted</li><li>budgeting</li><li>rails</li><li>finance</li></ul>
              </div>
            </li>
</ul>
        </section>
        <section class="sub" data-sub="interview">
          <h3 class="sub-head">面试准备<span class="sub-count">2</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-snailclimb-javaguide">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">S</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/Snailclimb.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/Snailclimb.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/Snailclimb/JavaGuide" target="_blank" rel="noopener">Snailclimb/JavaGuide</a>
                  <span class="repo-stars">★ 159.2k</span>
                </div>
                <p class="repo-desc">Java 后端面试与学习指南。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#f1e05a"></i>JavaScript</span><span class="meta-item">⑂ 46.1k</span><span class="meta-item">Apache License 2.0</span><a class="meta-home" href="https://javaguide.cn" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>agent</li><li>ai</li><li>context-engineering</li><li>deepseek</li><li>interview</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-donnemartin-system-design-primer">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">D</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/donnemartin.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/donnemartin.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/donnemartin/system-design-primer" target="_blank" rel="noopener">donnemartin/system-design-primer</a>
                  <span class="repo-stars">★ 375.5k</span>
                </div>
                <p class="repo-desc">大规模系统设计入门与面试资料。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 59k</span></div>
                <ul class="repo-topics"><li>design</li><li>design-patterns</li><li>design-system</li><li>development</li><li>interview</li></ul>
              </div>
            </li>
          </ul>
        </section>
        <section class="sub" data-sub="roadmap">
          <h3 class="sub-head">继续自学<span class="sub-count">3</span></h3>
          <ul class="repo-list">
            <li class="repo-item" id="r-f-prompts-chat">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">F</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/f.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/f.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/f/prompts.chat" target="_blank" rel="noopener">f/prompts.chat</a>
                  <span class="repo-stars">★ 174.5k</span>
                </div>
                <p class="repo-desc">开源提示词库，按角色和场景分类。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#e34c26"></i>HTML</span><span class="meta-item">⑂ 22.3k</span><a class="meta-home" href="https://prompts.chat" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>ai</li><li>artificial-intelligence</li><li>awesome-list</li><li>chatgpt</li><li>chatgpt-prompts</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-public-apis-public-apis">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">P</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/public-apis.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/public-apis.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/public-apis/public-apis" target="_blank" rel="noopener">public-apis/public-apis</a>
                  <span class="repo-stars">★ 492k</span>
                </div>
                <p class="repo-desc">免费公开 API 清单，按分类收录。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#3572A5"></i>Python</span><span class="meta-item">⑂ 54.8k</span><span class="meta-item">MIT License</span><a class="meta-home" href="https://APILayer.com/?utm_source=Github&amp;utm_medium=Referral&amp;utm_campaign=Public-apis-repo" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>api</li><li>apis</li><li>dataset</li><li>development</li><li>free</li></ul>
              </div>
            </li>
            <li class="repo-item" id="r-datatalksclub-data-engineering-zoomcamp">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">D</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/DataTalksClub.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/DataTalksClub.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/DataTalksClub/data-engineering-zoomcamp" target="_blank" rel="noopener">DataTalksClub/data-engineering-zoomcamp</a>
                  <span class="repo-stars">★ 46.4k</span>
                </div>
                <p class="repo-desc">免费 9 周数据工程训练营，含作业与项目。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#DA5B0B"></i>Jupyter Notebook</span><span class="meta-item">⑂ 9k</span><a class="meta-home" href="https://courses.datatalks.club/register/de-zoomcamp/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>course</li><li>data-engineering</li><li>dbt</li><li>docker</li><li>free</li></ul>
              </div>
            </li>
                      </ul>
        </section>

      
      </section>

          <section class="cat" data-cat="life">
        <h2 class="cat-head"><span class="cat-num">Ⅵ</span>生活小妙招</h2>
        <p class="cat-note">代码之外的经验：把日子过得省一点、稳一点。</p>

        <section class="sub" data-sub="life">
          <h3 class="sub-head">生活与常识<span class="sub-count">2</span></h3>
          <ul class="repo-list">
<li class="repo-item" id="r-eternity4719-howtolivebetter">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">E</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/eternity4719.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/eternity4719.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/eternity4719/HowToLiveBetter" target="_blank" rel="noopener">eternity4719/HowToLiveBetter</a>
                  <span class="repo-stars">★ 77.4k</span>
                </div>
                <p class="repo-desc">一份“高性价比人生指南”：长寿防病、理财、法律、社保、婚育、创业这些事，每条都标成本、收益、证据等级和原始出处。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#e34c26"></i>HTML</span><span class="meta-item">⑂ 6.8k</span><span class="meta-item">CC-BY-4.0</span><a class="meta-home" href="https://eternity4719.github.io/HowToLiveBetter/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>life-guide</li><li>health</li><li>personal-finance</li><li>evidence-based</li><li>chinese</li></ul>
              </div>
            </li>
                      <li class="repo-item" id="r-geekan-howtolivelonger">
              <span class="repo-avatar" aria-hidden="true"><span class="avatar-letter">G</span><img class="avatar-img" src="https://wsrv.nl/?url=github.com/geekan.png&w=80&h=80&fit=cover&output=png&maxage=7d" data-fallback="https://github.com/geekan.png?size=80" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb){this.remove();}else{this.dataset.fb=1;this.src=this.dataset.fallback;}"></span>
              <div class="repo-body">
                <div class="repo-line">
                  <a class="repo-name" href="https://github.com/geekan/HowToLiveLonger" target="_blank" rel="noopener">geekan/HowToLiveLonger</a>
                  <span class="repo-stars">★ 36.2k</span>
                </div>
                <p class="repo-desc">程序员的健康长寿指南：睡眠、饮食、运动、体检这些事按证据强弱分级，有 8 种语言版本。</p>
                <div class="repo-meta"><span class="meta-item"><i class="lang-dot" style="--c:#e34c26"></i>HTML</span><span class="meta-item">⑂ 2.4k</span><span class="meta-item">Unlicense</span><a class="meta-home" href="https://geekan.github.io/HowToLiveLonger/" target="_blank" rel="noopener">官网</a></div>
                <ul class="repo-topics"><li>longevity</li><li>health</li><li>programmer</li><li>evidence-based</li><li>chinese</li></ul>
              </div>
            </li>
</ul>
        </section>
      </section>
</main>
  </div>
</div>
