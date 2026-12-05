(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  const previewStyle = document.createElement("style");
  previewStyle.textContent = `
    .preview-button {
      background-color: #08090b;
    }
    .preview-video {
      background-color: #08090b;
      filter: blur(0px) brightness(1);
      transform: scale(1);
      transition: opacity 0.35s ease, filter 0.45s ease, transform 0.45s ease;
      will-change: opacity, filter, transform;
    }
    .preview-button.has-interacted:not(.is-playing) .preview-video {
      filter: blur(5px) brightness(0.84);
      transform: scale(1.04);
    }
    .preview-video.is-fading-from-black {
      opacity: 0 !important;
      transition: none !important;
    }

    .visual-item {
      position: relative;
      overflow: hidden;
    }
    .visual-item img {
      transition: filter 0.4s ease, transform 0.45s ease, opacity 0.3s ease;
      will-change: filter, transform;
    }
    .visual-item:hover img,
    .visual-item:focus-visible img {
      filter: blur(5px) brightness(0.68);
      transform: scale(1.05);
    }
    .visual-item .visual-hover-title {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      text-align: center;
      font-weight: 600;
      font-size: 0.95rem;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #ffffff;
      text-shadow: 0 2px 14px rgba(0, 0, 0, 0.65);
      opacity: 0;
      transform: translateY(6px);
      transition: opacity 0.35s ease, transform 0.35s ease;
      pointer-events: none;
      z-index: 2;
    }
    .visual-item:hover .visual-hover-title,
    .visual-item:focus-visible .visual-hover-title {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(previewStyle);

  function formatList(val) {
    return Array.isArray(val) ? val.join(" · ") : (val || "");
  }

  function youtubeEmbed(value) {
    if (!value) return "";
    const match = String(value).match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?v=|shorts\/))([A-Za-z0-9_-]{6,})/);
    const id = match ? match[1] : String(value).trim();
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1`;
  }

  const showreelData = PORTFOLIO.showreel || {};
  const showreelVideo = $("#showreel-video");
  if (showreelVideo) {
    if (showreelData.poster) {
      showreelVideo.setAttribute("poster", showreelData.poster);
      showreelVideo.dataset.poster = showreelData.poster;
    }
    if (showreelData.videoUrl) {
      showreelVideo.dataset.src = showreelData.videoUrl;
    }
  }
  if ($("#showreel-title") && showreelData.title) $("#showreel-title").textContent = showreelData.title;
  if ($("#showreel-meta") && showreelData.tools) $("#showreel-meta").textContent = formatList(showreelData.tools);
  if ($("#showreel-tag") && showreelData.year) $("#showreel-tag").textContent = `SHOWREEL / ${showreelData.year}`;

  function previewMarkup(p) {
    const isYoutube = p.videoSource === "youtube";
    const hasVideo = Boolean(p.videoUrl);
    const posterAttr = p.poster ? ` poster="${esc(p.poster)}"` : "";
    const video = hasVideo && !isYoutube
      ? `<video class="preview-video" muted playsinline loop preload="metadata"${posterAttr} data-src="${esc(p.videoUrl)}"></video>`
      : "";
    const placeholderText = hasVideo
      ? (isYoutube ? "YOUTUBE PROJECT — OPEN TO WATCH" : "VIDEO PREVIEW")
      : "ADD PROJECT VIDEO";
    const submeta = [p.role, formatList(p.tools)].filter(Boolean).join(" · ");

    return `
      <button class="preview-button" type="button" aria-label="Open ${esc(p.title)} project">
        ${video}
        <div class="video-placeholder"><span class="play-symbol">▶</span><span>${placeholderText}</span></div>
        <span class="media-tag">${esc(p.category || "3D / MOTION")}</span>
        <span class="open-indicator">↗</span>
      </button>
      <div class="project-info">
        <div class="project-info-left"><h3>${esc(p.title)}</h3><p>${esc(p.category || "")}</p></div>
        ${submeta ? `<span class="project-submeta">${esc(submeta)}</span>` : ""}
        <span>↗</span>
      </div>`;
  }

  const projects = [showreelData, ...PORTFOLIO.projects].filter(Boolean);
  const grid = $("#animation-grid");
  grid.innerHTML = PORTFOLIO.projects.map(p => `<article class="project-card" data-project-id="${esc(p.id)}">${previewMarkup(p)}</article>`).join("");

  const visuals = $("#visual-grid");
  visuals.innerHTML = PORTFOLIO.visuals.map(v => {
    const toolsText = formatList(v.tools);
    const submeta = [v.role, toolsText].filter(Boolean).join(" · ");
    return `
    <article class="visual-card">
      <button class="visual-item" type="button" aria-label="View ${esc(v.title)}">
        <img src="${esc(v.image)}" alt="${esc(v.title)}" loading="lazy" onerror="this.style.opacity='.12'">
        <span class="visual-hover-title">${esc(v.title)}</span>
      </button>
      <div class="project-info">
        <div class="project-info-left">
          <h3>${esc(v.title)}</h3>
          ${(v.caption || v.category) ? `<p class="visual-caption">${esc(v.caption || v.category)}</p>` : ""}
        </div>
        ${submeta ? `<span class="project-submeta">${esc(submeta)}</span>` : ""}
        <span>↗</span>
      </div>
    </article>`;
  }).join("");

  $("#experience-list").innerHTML = PORTFOLIO.experience.map(e => `
    <div class="experience-item"><strong>${esc(e.role)}</strong><span>${esc(e.company)} · ${esc(e.period)}</span></div>`).join("");
  $("#skills-list").innerHTML = PORTFOLIO.skills.map(s => `<span>${esc(s)}</span>`).join("");
  $("#contact-email").textContent = `${PORTFOLIO.profile.email} ↗`;
  $("#contact-email").href = `mailto:${PORTFOLIO.profile.email}`;
  $("#linkedin-link").href = PORTFOLIO.profile.linkedin;
  $("#github-link").href = PORTFOLIO.profile.github;
  $("#year").textContent = new Date().getFullYear();

  function generateVideoThumbnail(video, button) {
    if (!video.src && video.dataset.src) {
      video.preload = "auto";
      video.src = video.dataset.src;
    }

    const markReady = () => {
      if (button) button.classList.add("has-frame");
    };

    const seekToPreviewFrame = () => {
      const duration = video.duration;
      if (Number.isFinite(duration) && duration > 0.4) {
        const targetTime = Math.min(Math.max(duration * 0.35, 1.0), Math.max(duration - 0.25, 0.2));
        video.addEventListener("seeked", markReady, { once: true });
        try {
          video.currentTime = targetTime;
          return;
        } catch (_) {}
      }
      markReady();
    };

    if (video.readyState >= 1) {
      seekToPreviewFrame();
    } else {
      video.addEventListener("loadedmetadata", seekToPreviewFrame, { once: true });
    }

    video.addEventListener("loadeddata", markReady, { once: true });
    video.addEventListener("error", () => {
      if (button) button.classList.remove("has-frame", "has-poster");
    }, { once: true });

    video.load();
  }

  function initCardPreview(video, button) {
    const posterUrl = video.getAttribute("poster") || video.dataset.poster;
    if (posterUrl) {
      const img = new Image();
      img.onload = () => {
        if (button) button.classList.add("has-poster", "has-frame");
      };
      img.onerror = () => {
        video.removeAttribute("poster");
        generateVideoThumbnail(video, button);
      };
      img.src = posterUrl;
    } else {
      generateVideoThumbnail(video, button);
    }
  }

  const rampControllers = new WeakMap();

  function cancelSpeedRamp(video) {
    const state = rampControllers.get(video);
    if (!state) return;
    if (state.rafId) cancelAnimationFrame(state.rafId);
    rampControllers.delete(video);
  }

  function speedRampToStop(video, button, rampMs = 300) {
    cancelSpeedRamp(video);
    button.classList.remove("is-playing");

    const state = { rafId: null };
    rampControllers.set(video, state);

    const startRate = Math.max(video.playbackRate || 1, 0.25);
    const startTime = performance.now();

    const step = now => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / rampMs, 1);
      const eased = 1 - Math.pow(1 - t, 2);
      const nextRate = startRate * (1 - eased);

      if (t >= 1 || nextRate <= 0.25) {
        video.pause();
        video.playbackRate = 1;
        rampControllers.delete(video);
        return;
      }

      try {
        video.playbackRate = nextRate;
      } catch (_) {
        video.pause();
        video.playbackRate = 1;
        rampControllers.delete(video);
        return;
      }

      state.rafId = requestAnimationFrame(step);
    };

    state.rafId = requestAnimationFrame(step);
  }

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  document.querySelectorAll(".project-card").forEach(card => {
    const p = projects.find(x => x.id === card.dataset.projectId);
    if (!p) return;
    const button = $(".preview-button", card);
    const video = $(".preview-video", card);

    if (video) {
      initCardPreview(video, button);
      if (finePointer) {
        button.addEventListener("mouseenter", () => {
          cancelSpeedRamp(video);

          if (!video.src && video.dataset.src) {
            video.preload = "auto";
            video.src = video.dataset.src;
          }

          video.muted = true;
          video.playbackRate = 1;

          const startPlayback = (withFadeFromBlack) => {
            if (withFadeFromBlack) {
              video.classList.add("is-fading-from-black");
              try {
                video.currentTime = 0;
              } catch (_) {}
            }

            const beginPlay = () => {
              video.play().then(() => {
                button.classList.add("is-playing", "has-frame", "has-interacted");
                if (withFadeFromBlack) {
                  requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                      video.classList.remove("is-fading-from-black");
                    });
                  });
                }
              }).catch(() => {
                video.classList.remove("is-fading-from-black");
              });
            };

            if (withFadeFromBlack && video.seeking) {
              video.addEventListener("seeked", beginPlay, { once: true });
            } else {
              beginPlay();
            }
          };

          if (!video.dataset.hasHovered) {
            video.dataset.hasHovered = "true";
            if (video.readyState >= 1) {
              startPlayback(true);
            } else {
              video.addEventListener("loadedmetadata", () => startPlayback(true), { once: true });
            }
          } else {
            startPlayback(false);
          }
        });

        button.addEventListener("mouseleave", () => {
          speedRampToStop(video, button, 300);
        });
      }
    }
    button.addEventListener("click", () => openProject(p));
  });

  const modal = $("#project-modal"), media = $("#modal-media");
  function openProject(p) {
    $("#modal-number").textContent = String(projects.indexOf(p) + 1).padStart(2, "0");
    $("#modal-title").textContent = p.title;
    $("#modal-category").textContent = p.category || "3D / MOTION";
    $("#modal-category").hidden = false;
    $("#modal-description").textContent = p.description || "";
    $("#modal-description").hidden = !p.description;
    $("#modal-role").textContent = p.role || "—";
    $("#modal-tools").textContent = formatList(p.tools) || "—";
    $("#modal-year").textContent = p.year || "—";
    media.innerHTML = "";

    if (!p.videoUrl) {
      media.innerHTML = '<div class="modal-placeholder">ADD A VIDEO URL IN content.js</div>';
    } else if (p.videoSource === "youtube") {
      const iframe = document.createElement("iframe");
      iframe.src = youtubeEmbed(p.videoUrl);
      iframe.title = `${p.title} video`;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      media.appendChild(iframe);
    } else {
      const video = document.createElement("video");
      video.src = p.videoUrl;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = "metadata";
      if (p.poster) video.poster = p.poster;
      media.appendChild(video);
      video.play().catch(() => {});
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $(".modal-close").focus();
  }

  function closeProject() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    const v = $("video", media);
    if (v) { v.pause(); v.removeAttribute("src"); }
    const frame = $("iframe", media);
    if (frame) frame.src = "about:blank";
    media.innerHTML = "";
  }

  $(".modal-close").addEventListener("click", closeProject);
  $(".modal-backdrop").addEventListener("click", closeProject);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeProject();
  });

  document.querySelectorAll(".visual-card").forEach((cardEl, i) => {
    const v = PORTFOLIO.visuals[i];
    if (!v) return;
    const openVisual = () => {
      media.innerHTML = "";
      const img = document.createElement("img");
      img.src = v.image;
      img.alt = v.title;
      img.style.cssText = "width:100%;height:100%;object-fit:contain;background:#08090b";
      const descText = v.description || v.caption || "";
      const catText = v.category || (v.description ? (v.caption || "") : "");
      $("#modal-number").textContent = String(i + 1).padStart(2, "0");
      $("#modal-title").textContent = v.title;
      $("#modal-category").textContent = catText;
      $("#modal-category").hidden = !catText;
      $("#modal-description").textContent = descText;
      $("#modal-description").hidden = !descText;
      $("#modal-role").textContent = v.role || "—";
      $("#modal-tools").textContent = formatList(v.tools) || "—";
      $("#modal-year").textContent = v.year || "—";
      media.appendChild(img);
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    };
    $(".visual-item", cardEl)?.addEventListener("click", openVisual);
    $(".project-info", cardEl)?.addEventListener("click", openVisual);
  });

  const toggle = $(".menu-toggle"), nav = $(".main-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));
})();
