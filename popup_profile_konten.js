(function () {
                const popup = document.getElementById("reel-popup");
                const popupBody = document.getElementById("reel-popup-body");
                const popupTitle = document.getElementById("reel-popup-title");
                const externalLink = document.getElementById("reel-external-link");
                const closeBtn = document.getElementById("close-reel-popup");
                const cards = document.querySelectorAll(".reel-thumb-card");

                if (!popup || !popupBody || !closeBtn) return;

                function renderReelEmbed(permalink) {
                    popupBody.innerHTML = `
                        <blockquote class="instagram-media" data-instgrm-permalink="${permalink}" data-instgrm-version="14">
                            <a href="${permalink}" target="_blank" rel="noopener noreferrer">Memuat video Instagram...</a>
                        </blockquote>
                    `;
                    if (window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === "function") {
                        window.instgrm.Embeds.process();
                    }
                }

                cards.forEach((card) => {
                    card.addEventListener("click", () => {
                        const permalink = card.getAttribute("data-permalink");
                        const title = card.getAttribute("data-title") || "Konten BRISE";
                        if (!permalink) return;

                        popupTitle.textContent = title;
                        externalLink.href = permalink;
                        renderReelEmbed(permalink);

                        if (typeof popup.showModal === "function") {
                            popup.showModal();
                        } else {
                            popup.setAttribute("open", "");
                        }
                    });
                });

                function closePopup() {
                    popupBody.innerHTML = "";
                    if (typeof popup.close === "function") {
                        popup.close();
                    } else {
                        popup.removeAttribute("open");
                    }
                }

                closeBtn.addEventListener("click", closePopup);

                popup.addEventListener("click", (event) => {
                    if (event.target === popup) {
                        closePopup();
                    }
                });

                popup.addEventListener("cancel", () => {
                    popupBody.innerHTML = "";
                });
            })();