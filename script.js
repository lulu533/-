(function() {
      const pad = n => String(n).padStart(2, '0');
      const fmtTime = sec => {
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return m + ':' + pad(s);
      };

      // ===== 电量判定逻辑 =====
      const batteryLevel = 30; // 修改此处可改变电量百分比

      const percentageEl = document.getElementById('percentage');
      const progressFill = document.getElementById('progressFill');
      const statusText = document.getElementById('statusText');
      const statusEl = document.getElementById('status');
      const bolt = document.getElementById('bolt');
      const avatarGlow = document.getElementById('avatarGlow');
      const avatar = document.getElementById('avatar');

      // 颜色配置
      let statusLabel, mainColor, glowColor, borderColor, shadowColor;
      if (batteryLevel <= 10) {
        statusLabel = '极低电量';
        mainColor = '#ff4444';
        glowColor = 'rgba(255, 68, 68, 0.35)';
        borderColor = 'rgba(255, 100, 100, 0.5)';
        shadowColor = 'rgba(255, 68, 68, 0.45)';
      } else if (batteryLevel <= 20) {
        statusLabel = '低电量';
        mainColor = '#ff9933';
        glowColor = 'rgba(255, 153, 51, 0.35)';
        borderColor = 'rgba(255, 170, 80, 0.5)';
        shadowColor = 'rgba(255, 153, 51, 0.45)';
      } else {
        statusLabel = '足电量';
        mainColor = '#44dd88';
        glowColor = 'rgba(68, 221, 136, 0.35)';
        borderColor = 'rgba(80, 220, 140, 0.5)';
        shadowColor = 'rgba(68, 221, 136, 0.45)';
      }

      // 应用颜色
      percentageEl.textContent = batteryLevel + '%';
      percentageEl.style.color = mainColor;
      percentageEl.style.textShadow = '0 0 20px ' + shadowColor + ', 0 0 45px ' + shadowColor.replace('0.45', '0.15');
      progressFill.style.width = batteryLevel + '%';
      progressFill.style.background = 'linear-gradient(90deg, ' + mainColor + ', ' + mainColor.replace('ff', 'cc').replace('44', '88') + ', ' + mainColor + ')';
      progressFill.style.boxShadow = '0 0 12px ' + shadowColor + ', 0 0 24px ' + shadowColor.replace('0.45', '0.15');
      statusText.textContent = statusLabel;
      statusEl.style.color = mainColor;
      statusEl.style.textShadow = '0 0 8px ' + shadowColor.replace('0.45', '0.25');
      bolt.style.color = mainColor;
      bolt.style.textShadow = '0 0 8px ' + shadowColor.replace('0.45', '0.6');
      avatarGlow.style.setProperty('--glow-color', glowColor);
      avatar.style.setProperty('--border-color', borderColor);
      avatar.style.borderColor = borderColor;

      // 1. 文件保存时间
      const lastMod = new Date(document.lastModified);
      document.getElementById('updateTime').textContent =
        '最后更新: ' + lastMod.getFullYear() + '-' + pad(lastMod.getMonth()+1) + '-' + pad(lastMod.getDate()) +
        ' ' + pad(lastMod.getHours()) + ':' + pad(lastMod.getMinutes()) + ':' + pad(lastMod.getSeconds());

      // 2. 星云
      const nebula = document.getElementById('nebula');
      const nebColors = ['rgba(30,40,80,0.3)', 'rgba(40,30,70,0.25)', 'rgba(20,50,60,0.2)', 'rgba(50,40,70,0.2)'];
      for (let i = 0; i < 6; i++) {
        const n = document.createElement('div');
        n.className = 'neb';
        const w = 150 + Math.random() * 300;
        n.style.width = w + 'px'; n.style.height = w + 'px';
        n.style.left = (Math.random() * 100) + '%';
        n.style.top = (Math.random() * 70) + '%';
        n.style.background = nebColors[i % nebColors.length];
        n.style.animationDelay = (Math.random() * 10) + 's';
        n.style.animationDuration = (15 + Math.random() * 15) + 's';
        nebula.appendChild(n);
      }

      // 3. 星星
      const stars = document.getElementById('stars');
      for (let i = 0; i < 100; i++) {
        const s = document.createElement('div');
        const r = Math.random();
        s.className = 'star' + (r > 0.88 ? ' warm' : r < 0.15 ? ' cool' : ' white');
        const size = 1.2 + Math.random() * 3.5;
        s.style.width = size + 'px'; s.style.height = size + 'px';
        s.style.left = Math.random() * 100 + '%';
        s.style.top = Math.random() * 100 + '%';
        s.style.setProperty('--dur', (2 + Math.random() * 6) + 's');
        s.style.animationDelay = (Math.random() * 7) + 's';
        stars.appendChild(s);
      }

      // 4. 流星
      const meteors = document.getElementById('meteors');
      for (let i = 0; i < 3; i++) {
        const m = document.createElement('div');
        m.className = 'meteor';
        m.style.top = (5 + Math.random() * 30) + '%';
        m.style.left = (50 + Math.random() * 45) + '%';
        m.style.setProperty('--dur', (4 + Math.random() * 6) + 's');
        m.style.setProperty('--delay', (i * 3 + Math.random() * 5) + 's');
        meteors.appendChild(m);
      }

      // 5. 萤火虫
      const fireflies = document.getElementById('fireflies');
      for (let i = 0; i < 30; i++) {
        const f = document.createElement('div');
        f.className = 'firefly';
        const size = 2 + Math.random() * 3.5;
        f.style.width = size + 'px'; f.style.height = size + 'px';
        f.style.left = (3 + Math.random() * 94) + '%';
        f.style.top = (40 + Math.random() * 55) + '%';
        f.style.setProperty('--durX', (7 + Math.random() * 12) + 's');
        f.style.setProperty('--durY', (6 + Math.random() * 9) + 's');
        f.style.setProperty('--moveX', (Math.random() > 0.5 ? '' : '-') + (40 + Math.random() * 100) + 'px');
        f.style.setProperty('--moveY', (Math.random() > 0.5 ? '' : '-') + (30 + Math.random() * 80) + 'px');
        f.style.animationDelay = (Math.random() * 6) + 's, ' + (Math.random() * 6) + 's, ' + (Math.random() * 4) + 's';
        fireflies.appendChild(f);
      }

      // 6. 草丛
      const grass = document.getElementById('grass');
      for (let i = 0; i < 60; i++) {
        const b = document.createElement('div');
        b.className = 'blade';
        b.style.height = (8 + Math.random() * 25) + 'px';
        b.style.left = (Math.random() * 100) + '%';
        b.style.setProperty('--dur', (2 + Math.random() * 3) + 's');
        b.style.animationDelay = (Math.random() * 3) + 's';
        grass.appendChild(b);
      }

      // 7. 枯萎玫瑰
      const roses = document.getElementById('roses');
      for (let i = 0; i < 8; i++) {
        const r = document.createElement('div');
        r.className = 'rose';
        r.style.left = (10 + Math.random() * 80) + '%';
        const h = 25 + Math.random() * 20;
        const stem = document.createElement('div');
        stem.className = 'rose-stem';
        stem.style.height = h + 'px';
        const head = document.createElement('div');
        head.className = 'rose-head';
        head.style.top = '-6px';
        r.appendChild(stem);
        r.appendChild(head);
        roses.appendChild(r);
      }

      // ===== 音频播放器 =====
      const audio = document.getElementById('audio');
      const playBtn = document.getElementById('playBtn');
      const prevBtn = document.getElementById('prevBtn');
      const nextBtn = document.getElementById('nextBtn');
      const musicBar = document.getElementById('musicBar');
      const musicBarContainer = document.getElementById('musicBarContainer');
      const currentTimeEl = document.getElementById('currentTime');
      const totalTimeEl = document.getElementById('totalTime');
      const volBar = document.getElementById('volBar');
      const volFill = document.getElementById('volFill');
      const hint = document.getElementById('autoplayHint');

      // 加载完成后显示总时长
      audio.addEventListener('loadedmetadata', () => {
        totalTimeEl.textContent = fmtTime(audio.duration || 0);
      });

      // 播放/暂停
      playBtn.addEventListener('click', () => {
        if (audio.paused) {
          audio.play().catch(() => {});
        } else {
          audio.pause();
        }
      });

      // 按钮状态同步
      audio.addEventListener('play', () => { playBtn.textContent = '⏸'; });
      audio.addEventListener('pause', () => { playBtn.textContent = '▶'; });
      audio.addEventListener('ended', () => { playBtn.textContent = '▶'; });

      // 进度条实时更新
      audio.addEventListener('timeupdate', () => {
        if (audio.duration) {
          const pct = (audio.currentTime / audio.duration) * 100;
          musicBar.style.width = pct + '%';
          currentTimeEl.textContent = fmtTime(audio.currentTime);
        }
      });

      // 点击进度条跳转
      musicBarContainer.addEventListener('click', (e) => {
        if (!audio.duration) return;
        const rect = musicBarContainer.getBoundingClientRect();
        const pct = (e.clientX - rect.left) / rect.width;
        audio.currentTime = pct * audio.duration;
      });

      // 上一首/下一首
      prevBtn.addEventListener('click', () => { audio.currentTime = 0; });
      nextBtn.addEventListener('click', () => { if (audio.duration) audio.currentTime = audio.duration; });

      // 音量调节
      volBar.addEventListener('click', (e) => {
        const rect = volBar.getBoundingClientRect();
        const pct = (e.clientX - rect.left) / rect.width;
        audio.volume = Math.max(0, Math.min(1, pct));
        volFill.style.width = (audio.volume * 100) + '%';
      });

      // ===== 自动播放 =====
      function tryPlay() {
        audio.play().then(() => {
          hint.style.display = 'none';
        }).catch(() => {
          hint.style.display = 'block';
        });
      }

      if (document.readyState === 'complete') {
        tryPlay();
      } else {
        window.addEventListener('load', tryPlay);
      }

      document.addEventListener('click', () => {
        if (audio.paused) {
          audio.play().then(() => {
            hint.style.display = 'none';
          }).catch(() => {});
        }
      }, { once: true });

      hint.addEventListener('click', () => {
        audio.play().then(() => {
          hint.style.display = 'none';
        }).catch(() => {});
      });
    })();
